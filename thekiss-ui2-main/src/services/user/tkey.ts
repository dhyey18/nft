/* eslint-disable @typescript-eslint/no-explicit-any */
import ThresholdKey from "@tkey-mpc/core";
import { TorusServiceProvider } from "@tkey-mpc/service-provider-torus";
import { TorusStorageLayer } from "@tkey-mpc/storage-layer-torus";
import { ShareSerializationModule } from "@tkey-mpc/share-serialization";
import { type TorusAggregateLoginResponse } from "@toruslabs/customauth";
import TorusUtils from "@toruslabs/torus.js";

import type {
  ChainConfig,
  FactorKeyCloudMetadata,
  LoginParams,
  LoginResponse,
  TssShareParams,
  W3AConfig,
} from "@/types/w3a";
import BN from "bn.js";
import { generatePrivate } from "eccrypto";
import { getPubKeyPoint } from "@tkey-mpc/common-types";
import {
  WalletError,
  WalletStatusCode,
  deleteTkeyLocalStore,
  getEcCrypto,
  getSubVerifier,
  gettKeyLocalStore,
} from "@/utils/w3a";
import { getTSSPubKey } from "@toruslabs/tss-client";
import {
  encrypt,
  getPubKeyECC,
  Point,
  randomSelection,
  ShareStore,
} from "@tkey-mpc/common-types";
import { Configs } from "../configs";
export class TkeyService {
  chainConfig: ChainConfig;
  w3aConfig: W3AConfig;
  tKey: ThresholdKey;
  localStore: any;

  constructor() {
    this.chainConfig = Configs.get("chain");
    this.w3aConfig = Configs.get("w3a");

    const enableLogging = Configs.get("enableLogging");

    const torusSp = new TorusServiceProvider({
      useTSS: true,
      customAuthArgs: {
        network: this.w3aConfig.network,
        web3AuthClientId: this.w3aConfig.clientId,
        baseUrl: `${window.location.origin}${this.w3aConfig.swPath}`,
        enableLogging,
      },
      enableLogging,
    });

    const storageLayer = new TorusStorageLayer({
      hostUrl: this.w3aConfig.tkeyStorageHostUrl,
      enableLogging,
    });

    const shareSerializationModule = new ShareSerializationModule();
    this.tKey = new ThresholdKey({
      enableLogging,
      serviceProvider: torusSp,
      storageLayer,
      manualSync: true,
      modules: {
        shareSerialization: shareSerializationModule,
      },
    });
  }
  reinit = async (res?: TorusAggregateLoginResponse | null) => {
    const enableLogging = Configs.get("enableLogging");

    const torusSp = new TorusServiceProvider({
      useTSS: true,
      customAuthArgs: {
        network: this.w3aConfig.network,
        web3AuthClientId: this.w3aConfig.clientId,
        baseUrl: `${window.location.origin}${this.w3aConfig.swPath}`,
        enableLogging,
      },
      postboxKey: res ? TorusUtils.getPostboxKey(res) : undefined,
      enableLogging,
    });
    if (res) {
      torusSp.verifierId = res.userInfo[0].verifierId;
      torusSp.verifierName = res.userInfo[0].aggregateVerifier;
      torusSp.verifierType = "aggregate";
    }
    const storageLayer = new TorusStorageLayer({
      hostUrl: this.w3aConfig.tkeyStorageHostUrl,
      enableLogging,
    });

    const shareSerializationModule = new ShareSerializationModule();
    this.tKey = new ThresholdKey({
      enableLogging,
      serviceProvider: torusSp,
      storageLayer,
      manualSync: true,
      modules: {
        shareSerialization: shareSerializationModule,
      },
    });
    // Initialization of Service Provider

    await this.init();
  };
  init = async () => {
    // Initialization of Service Provider
    try {
      await (this.tKey.serviceProvider as TorusServiceProvider).init({});
    } catch (e) {
      throw new WalletError(WalletStatusCode.InitializationFailed, { e });
    }
  };

  login = async (params: LoginParams) => {
    const subVerifierDetailsArray = getSubVerifier(params);

    if (subVerifierDetailsArray === null)
      throw new WalletError(WalletStatusCode.LoginTypeNotSupported);
    try {
      const loginRes = await (
        this.tKey.serviceProvider as TorusServiceProvider
      ).triggerAggregateLogin({
        aggregateVerifierType: "single_id_verifier",
        verifierIdentifier: Configs.get("w3a").verifierId,
        subVerifierDetailsArray,
      });

      return loginRes;
    } catch (e: any) {
      if (e.message?.includes("email_verified, token false, expected true"))
        throw new WalletError(WalletStatusCode.AccountNotVerified, { e });
      if (e.status === 400)
        throw new WalletError(WalletStatusCode.InvalidEmail, { e });
      throw new WalletError(WalletStatusCode.LoginFailed, { e });
    }
  };

  isMetadataPresent = async (privateKeyBN: BN) => {
    const metadata = await this.tKey.storageLayer.getMetadata({
      privKey: privateKeyBN,
    });
    if (
      metadata &&
      Object.keys(metadata).length > 0 &&
      (metadata as any).message !== "KEY_NOT_FOUND"
    ) {
      return true;
    } else {
      return false;
    }
  };
  getFactorKey = async (loginResponse: LoginResponse, OAuthShare: BN) => {
    const tKeyLocalStore = gettKeyLocalStore(loginResponse);

    let factorKey: BN | null = null;

    const newUser = !(await this.isMetadataPresent(OAuthShare));

    if (newUser) {
      factorKey = new BN(generatePrivate());
    } else {
      if (
        tKeyLocalStore.verifier === loginResponse.verifier &&
        tKeyLocalStore.verifierId === loginResponse.verifier_id
      ) {
        factorKey = new BN(tKeyLocalStore.factorKey, "hex");
      } else {
        throw new WalletError(WalletStatusCode.NeedBackupShare);
      }
    }
    return { newUser, factorKey };
  };

  initNewKey = async (factorKey: BN) => {
    const deviceTSSShare = new BN(generatePrivate());
    const deviceTSSIndex = 2;
    const factorPub = getPubKeyPoint(factorKey);
    try {
      await this.tKey.initialize({
        useTSS: true,
        factorPub,
        deviceTSSShare,
        deviceTSSIndex,
      });
    } catch (e) {
      throw new WalletError(WalletStatusCode.InitOrReconstFailed, { e });
    }
  };
  reconstructKey = async (factorKey: BN, restore?: boolean) => {
    const factorKeyMetadata = await this.tKey.storageLayer.getMetadata<{
      message: string;
    }>({
      privKey: factorKey,
    });
    if (factorKeyMetadata.message === "KEY_NOT_FOUND") {
      throw new WalletError(WalletStatusCode.ResetForNoMetadata);
    }

    const metadataShare = JSON.parse(factorKeyMetadata.message);
    if (!metadataShare.deviceShare || !metadataShare.tssShare)
      throw new WalletError(WalletStatusCode.InvalidMetadata);
    console.log(
      "Metadata Share:",
      metadataShare.deviceShare,
      "Index:",
      metadataShare.tssIndex
    );
    const metadataDeviceShare = metadataShare.deviceShare;
    try {
      await this.tKey.initialize({ neverInitializeNewKey: true });
      await this.tKey.inputShareStoreSafe(metadataDeviceShare, true);
      await this.tKey.reconstructKey();
    } catch (e) {
      if (restore) throw new WalletError(WalletStatusCode.InvalidBackup, { e });
      throw new WalletError(WalletStatusCode.InitOrReconstFailed, { e });
    }
  };
  restoreFactorKeyFromBackup = async (backupShare: string) => {
    try {
      return await (
        this.tKey.modules.shareSerialization as ShareSerializationModule
      ).deserialize(backupShare, "mnemonic");
    } catch (e) {
      throw new WalletError(WalletStatusCode.InvalidBackup, { e });
    }
  };
  checkRequiredShares = async () => {
    const { requiredShares } = this.tKey.getKeyDetails();
    if (requiredShares > 0) {
      throw new WalletError(WalletStatusCode.ThresholdNotMet, {
        transform: (msg) =>
          msg.replace("{requiredShares}", requiredShares.toString()),
      });
    }
    return requiredShares;
  };
  getTssShareInfo = async (factorKey: BN): Promise<TssShareParams> => {
    const tssNonce: number = this.tKey.metadata.tssNonces![this.tKey.tssTag];
    // tssShare1 = TSS Share from the social login/ service provider
    let tssShare1PubKeyDetails;
    try {
      tssShare1PubKeyDetails = await this.tKey.serviceProvider.getTSSPubKey(
        this.tKey.tssTag,
        tssNonce
      );
    } catch (e) {
      throw new WalletError(WalletStatusCode.FetchSocialTssFailed, { e });
    }
    const tssShare1PubKey = {
      x: tssShare1PubKeyDetails.pubKey.x.toString("hex"),
      y: tssShare1PubKeyDetails.pubKey.y.toString("hex"),
    };

    // tssShare2 = TSS Share from the local storage of the device
    let tssShare2Res;
    try {
      tssShare2Res = await this.tKey.getTSSShare(factorKey);
    } catch (e) {
      throw new WalletError(WalletStatusCode.FetchLocalTssFailed, { e });
    }
    const { tssShare: tssShare2, tssIndex: tssShare2Index } = tssShare2Res;

    const ec = getEcCrypto();
    const tssShare2ECPK = ec.curve.g.mul(tssShare2);
    const tssShare2PubKey = {
      x: tssShare2ECPK.getX().toString("hex"),
      y: tssShare2ECPK.getY().toString("hex"),
    };

    // 4. derive tss pub key, tss pubkey is implicitly formed using the dkgPubKey and the userShare (as well as userTSSIndex)
    const tssPubKey = getTSSPubKey(
      tssShare1PubKey,
      tssShare2PubKey,
      tssShare2Index
    );

    const compressedTSSPubKey = Buffer.from(
      `${tssPubKey.getX().toString(16, 64)}${tssPubKey
        .getY()
        .toString(16, 64)}`,
      "hex"
    );
    return { compressedTSSPubKey, tssNonce, tssShare2, tssShare2Index };
  };

  fetchDeviceShare = async () => {
    try {
      const polyId = this.tKey.metadata
        .getLatestPublicPolynomial()
        .getPolynomialID();
      const shares = this.tKey.shares[polyId];
      let deviceShare: ShareStore | null = null;

      for (const shareIndex in shares) {
        if (shareIndex !== "1") {
          deviceShare = shares[shareIndex];
        }
      }
      return deviceShare;
    } catch (e) {
      throw new WalletError(WalletStatusCode.FetchDeviceShareFailed, { e });
    }
  };

  addFactorKeyMetadata = async (
    factorKey: BN,
    tssShare: BN,
    tssIndex: number,
    factorKeyDescription: string
  ) => {
    await this.checkRequiredShares();

    const metadataDeviceShare = await this.fetchDeviceShare();

    const factorIndex = getPubKeyECC(factorKey).toString("hex");
    const metadataToSet: FactorKeyCloudMetadata = {
      deviceShare: metadataDeviceShare as ShareStore,
      tssShare,
      tssIndex,
    };

    // Set metadata for factor key backup
    try {
      await this.tKey.addLocalMetadataTransitions({
        input: [{ message: JSON.stringify(metadataToSet) }],
        privKey: [factorKey],
      });
    } catch (e) {
      throw new WalletError(WalletStatusCode.AddLocalMetadataTransitionFailed, {
        e,
      });
    }

    // also set a description on tkey
    try {
      const params = {
        module: factorKeyDescription,
        dateAdded: Date.now(),
        tssShareIndex: tssIndex,
      };
      await this.tKey.addShareDescription(
        factorIndex,
        JSON.stringify(params),
        true
      );
    } catch (e) {
      throw new WalletError(WalletStatusCode.AddShareDescFailed, { e });
    }
  };

  copyExistingTSSShareForNewFactor = async (
    newFactorPub: Point,
    factorKeyForExistingTSSShare: BN
  ) => {
    if (
      !this.tKey.metadata.factorPubs ||
      !Array.isArray(this.tKey.metadata.factorPubs[this.tKey.tssTag])
    ) {
      throw new WalletError(WalletStatusCode.FacorPubsDoNotExist);
    }
    if (
      !this.tKey.metadata.factorEncs ||
      typeof this.tKey.metadata.factorEncs[this.tKey.tssTag] !== "object"
    ) {
      throw new WalletError(WalletStatusCode.FacorEncsDoNotExist);
    }

    const existingFactorPubs =
      this.tKey.metadata.factorPubs[this.tKey.tssTag].slice();
    const updatedFactorPubs = existingFactorPubs.concat([newFactorPub]);

    let tssShareInfo;
    try {
      tssShareInfo = await this.tKey.getTSSShare(factorKeyForExistingTSSShare);
    } catch (e) {
      throw new WalletError(WalletStatusCode.FetchTssShareFailed, { e });
    }
    const { tssShare, tssIndex } = tssShareInfo;

    const factorEncs = JSON.parse(
      JSON.stringify(this.tKey.metadata.factorEncs[this.tKey.tssTag])
    );
    const factorPubID = newFactorPub.x.toString(16, 64);
    factorEncs[factorPubID] = {
      tssIndex,
      type: "direct",
      userEnc: await encrypt(
        Buffer.concat([
          Buffer.from("04", "hex"),
          Buffer.from(newFactorPub.x.toString(16, 64), "hex"),
          Buffer.from(newFactorPub.y.toString(16, 64), "hex"),
        ]),
        Buffer.from(tssShare.toString(16, 64), "hex")
      ),
      serverEncs: [],
    };
    this.tKey.metadata.addTSSData({
      tssTag: this.tKey.tssTag,
      factorPubs: updatedFactorPubs,
      factorEncs,
    });
  };

  addNewTSSShareAndFactor = async (
    newFactorPub: Point,
    newFactorTSSIndex: number,
    factorKeyForExistingTSSShare: BN,
    signatures: string[]
  ) => {
    if (!(newFactorTSSIndex === 2 || newFactorTSSIndex === 3)) {
      throw new WalletError(WalletStatusCode.TssShareIndex);
    }
    if (
      !this.tKey.metadata.factorPubs ||
      !Array.isArray(this.tKey.metadata.factorPubs[this.tKey.tssTag])
    ) {
      throw new WalletError(WalletStatusCode.FacorPubsDoNotExist);
    }

    const existingFactorPubs =
      this.tKey.metadata.factorPubs[this.tKey.tssTag].slice();
    const updatedFactorPubs = existingFactorPubs.concat([newFactorPub]);
    const existingTSSIndexes = existingFactorPubs.map(
      (fb: Point) => this.tKey.getFactorEncs(fb).tssIndex
    );
    const updatedTSSIndexes = existingTSSIndexes.concat([newFactorTSSIndex]);

    let tssShareInfo;
    try {
      tssShareInfo = await this.tKey.getTSSShare(factorKeyForExistingTSSShare);
    } catch (e) {
      throw new WalletError(WalletStatusCode.FetchTssShareFailed, { e });
    }
    const { tssShare, tssIndex } = tssShareInfo;

    this.tKey.metadata.addTSSData({
      tssTag: this.tKey.tssTag,
      factorPubs: updatedFactorPubs,
    });

    let rssNodeDetails;
    try {
      rssNodeDetails = await this.tKey._getRssNodeDetails();
    } catch (e) {
      throw new WalletError(WalletStatusCode.FetchRssNodeFailed, { e });
    }

    const { serverEndpoints, serverPubKeys, serverThreshold } = rssNodeDetails;
    const randomSelectedServers = randomSelection(
      new Array(rssNodeDetails.serverEndpoints.length)
        .fill(null)
        .map((_, i) => i + 1),
      Math.ceil(rssNodeDetails.serverEndpoints.length / 2)
    );

    const verifierNameVerifierId =
      this.tKey.serviceProvider.getVerifierNameVerifierId();
    try {
      await this.tKey._refreshTSSShares(
        true,
        tssShare,
        tssIndex,
        updatedFactorPubs,
        updatedTSSIndexes,
        verifierNameVerifierId,
        {
          selectedServers: randomSelectedServers,
          serverEndpoints,
          serverPubKeys,
          serverThreshold,
          authSignatures: signatures,
        }
      );
    } catch (e) {
      throw new WalletError(WalletStatusCode.RefreshTssShareFailed, { e });
    }
  };
  saveFactorAndMeta = async (
    addFactorMeta: boolean,
    factorKey: BN,
    tssInfo: Pick<TssShareParams, "tssShare2" | "tssShare2Index">,
    description: string
  ) => {
    if (addFactorMeta) {
      await this.addFactorKeyMetadata(
        factorKey,
        tssInfo.tssShare2,
        tssInfo.tssShare2Index,
        description
      );
    }
    try {
      await this.tKey.syncLocalMetadataTransitions();
    } catch (e) {
      throw new WalletError(
        WalletStatusCode.SyncLocalMetadataTransitionFailed,
        {
          e,
        }
      );
    }
  };
  getTssShareForKey = async (factorKey: BN) => {
    try {
      return await this.tKey.getTSSShare(factorKey);
    } catch (e) {
      throw new WalletError(WalletStatusCode.FetchTssShareFailed, { e });
    }
  };
  serializeFactorKey = async (factorKey: BN) => {
    try {
      return await (
        this.tKey.modules.shareSerialization as ShareSerializationModule
      ).serialize(factorKey, "mnemonic");
    } catch (e) {
      throw new WalletError(WalletStatusCode.SerializeKeyFailed, { e });
    }
  };
  getTssNodeDetails = async () => {
    try {
      return await this.tKey.serviceProvider.getTSSNodeDetails();
    } catch (e) {
      throw new WalletError(
        WalletStatusCode.SyncLocalMetadataTransitionFailed,
        {
          e,
        }
      );
    }
  };

  resetAccount = async (loginResponse: LoginResponse) => {
    deleteTkeyLocalStore(loginResponse);
    try {
      await this.tKey.storageLayer.setMetadata({
        privKey: loginResponse.OAuthShare,
        input: { message: "KEY_NOT_FOUND" },
      });
    } catch (e) {
      throw new WalletError(WalletStatusCode.ResetAccountFailed, { e });
    }
  };
}
