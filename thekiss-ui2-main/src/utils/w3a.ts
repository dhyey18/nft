import BN from "bn.js";
import type { EIP1193RequestFn, TransportConfig } from "viem";
import { ec as EC } from "elliptic";
import { generatePrivate } from "@toruslabs/eccrypto";
import { Client } from "@toruslabs/tss-client";
import * as tss from "@toruslabs/tss-lib";
import { EthereumSigningProvider } from "@web3auth-mpc/ethereum-provider";
import keccak256 from "keccak256";
import Web3 from "web3";
import type { provider } from "web3-core";
import { getDKLSCoeff, setupSockets } from "@toruslabs/tss-client";
import type {
  ChainConfig,
  LoginParams,
  LoginResponse,
  SigningParams,
} from "@/types/w3a";
import { type SubVerifierDetails } from "@toruslabs/customauth";
import { getPubKeyPoint } from "@tkey-mpc/common-types";
import { Configs } from "@/services/configs";

const parties = 4;
const clientIndex = parties - 1;
const tssImportUrl = `https://sapphire-dev-2-2.authnetwork.dev/tss/v1/clientWasm`;

const DELIMITERS = {
  Delimiter1: "\u001c",
  Delimiter2: "\u0015",
  Delimiter3: "\u0016",
  Delimiter4: "\u0017",
};

export enum WalletStatusCode {
  TKeyNotInitialized = 0,
  InitializationFailed = 1,
  LoginTypeNotSupported = 3,
  AccountNotVerified = 4,
  InvalidEmail = 5,
  LoginFailed = 6,
  NeedBackupShare = 7,
  ResetForNoMetadata = 8,
  InvalidMetadata = 9,
  InitOrReconstFailed = 10,
  InvalidBackup = 11,
  BackupNotFound = 12,
  ThresholdNotMet = 13,
  FetchSocialTssFailed = 14,
  FetchLocalTssFailed = 15,
  FetchDeviceShareFailed = 16,
  FetchTssShareFailed = 17,
  AddLocalMetadataTransitionFailed = 18,
  SyncLocalMetadataTransitionFailed = 19,
  AddShareDescFailed = 20,
  FacorPubsDoNotExist = 21,
  FacorEncsDoNotExist = 22,
  TssShareIndex = 23,
  FetchRssNodeFailed = 24,
  RefreshTssShareFailed = 25,
  GetTssNodeFailed = 26,
  LoginResponseNotFound = 27,
  InvalidLoginPropsType = 28,
  Web3SetupFailed = 29,
  ResetAccountFailed = 30,
  LocalFactorNotFound = 31,
  SerializeKeyFailed = 32,
  MetmaskNotInstalled = 33,
  Web3ServiceNotInitialized = 34,
  SignFailed = 35,
}

const ErrorMessages: Record<WalletStatusCode, string> = {
  [WalletStatusCode.TKeyNotInitialized]: "Service has not initialized yet.",
  [WalletStatusCode.InitializationFailed]: "Service Initialization Failed",
  [WalletStatusCode.LoginTypeNotSupported]: "Login type does not supported.",
  [WalletStatusCode.AccountNotVerified]:
    "Your account has not verified yet. Please verify your email before login.",
  [WalletStatusCode.InvalidEmail]: "Invalid email address",
  [WalletStatusCode.LoginFailed]: "Login failed.",
  [WalletStatusCode.NeedBackupShare]: "Backup share needed.",
  [WalletStatusCode.ResetForNoMetadata]:
    "No metadata for your factor key, reset your account",
  [WalletStatusCode.InvalidMetadata]: "Invalid data from metadata",
  [WalletStatusCode.InitOrReconstFailed]:
    "Failed to initialize or reconstruct the key.",
  [WalletStatusCode.InvalidBackup]: "Invalid backup key.",
  [WalletStatusCode.BackupNotFound]: "Backup share not found",
  [WalletStatusCode.ThresholdNotMet]:
    "Threshold not met. Required Share: {requiredShares}. You should reset your account.",
  [WalletStatusCode.FetchSocialTssFailed]:
    "Failed to fetch social login Tss share.",
  [WalletStatusCode.FetchTssShareFailed]: "Failed to fetch  Tss share.",
  [WalletStatusCode.FetchLocalTssFailed]: "Failed to fetch local Tss share.",
  [WalletStatusCode.FetchDeviceShareFailed]: "Failed to fetch device share.",
  [WalletStatusCode.AddLocalMetadataTransitionFailed]:
    "Failed to add local metadata transitions.",
  [WalletStatusCode.SyncLocalMetadataTransitionFailed]:
    "Failed to Sync local metadata transitions.",
  [WalletStatusCode.AddShareDescFailed]: "Failed to add share description.",
  [WalletStatusCode.FacorPubsDoNotExist]: "Factor Pubs do not exist.",
  [WalletStatusCode.FacorEncsDoNotExist]: "Factor Encs do not exist.",
  [WalletStatusCode.TssShareIndex]: "Tss Index must be 2 or 3",
  [WalletStatusCode.FetchRssNodeFailed]: "Failed to fetch Rss node details.",
  [WalletStatusCode.RefreshTssShareFailed]: "Failed to refresh Tss share.",
  [WalletStatusCode.GetTssNodeFailed]: "Failed to get Tss node details.",
  [WalletStatusCode.LoginResponseNotFound]:
    "Your social login response not found. Please login again.",
  [WalletStatusCode.InvalidLoginPropsType]: "Invalid login props type {props}",
  [WalletStatusCode.Web3SetupFailed]: "Web3 setup failed.",
  [WalletStatusCode.ResetAccountFailed]:
    "Reset account failed. Please try again later.",
  [WalletStatusCode.LocalFactorNotFound]:
    "Local factor not found. Maybe you are not logged in!",
  [WalletStatusCode.SerializeKeyFailed]: "Factor key serialization failed.",
  [WalletStatusCode.MetmaskNotInstalled]: "Cannot detect Metamask extension.",
  [WalletStatusCode.Web3ServiceNotInitialized]:
    "Web3 provider not initialized yer",
  [WalletStatusCode.SignFailed]: "Signing message failed.",
};

export class WalletError extends Error {
  status: WalletStatusCode;
  e: unknown;
  constructor(
    status: WalletStatusCode,
    params: { e?: unknown; transform?: (msg: string) => string } = {}
  ) {
    super(
      params.transform
        ? params.transform(ErrorMessages[status])
        : ErrorMessages[status]
    );
    this.status = status;
    this.e = params.e;
  }
}

export function getEcCrypto(): EC {
  return new EC("secp256k1");
}
const ec = getEcCrypto();

export const generatePublicFactorKeys = () => {
  const factorKey = new BN(generatePrivate());
  const factorKeyPub = getPubKeyPoint(factorKey);
  return { factorKey, factorKeyPub };
};

export const generateTSSEndpoints = (
  tssNodeEndpoints: string[],
  parties: number,
  clientIndex: number
) => {
  const endpoints: (string | null)[] = [];
  const tssWSEndpoints: (string | null)[] = [];
  const partyIndexes: number[] = [];
  for (let i = 0; i < parties; i++) {
    partyIndexes.push(i);
    if (i === clientIndex) {
      endpoints.push(null);
      tssWSEndpoints.push(null);
    } else {
      endpoints.push(tssNodeEndpoints[i]);
      tssWSEndpoints.push(new URL(tssNodeEndpoints[i]).origin);
    }
  }
  return { endpoints, tssWSEndpoints, partyIndexes };
};

export const setupWeb3 = async (
  chainConfig: ChainConfig,
  loginReponse: LoginResponse,
  signingParams: SigningParams
) => {
  try {
    const ethereumSigningProvider = new EthereumSigningProvider({
      config: {
        chainConfig: {
          chainId: chainConfig.chainId,
          rpcTarget: chainConfig.rpcTarget,
          displayName: chainConfig.ticker.displayName,
          blockExplorer: chainConfig.blockExplorer,
          ticker: chainConfig.ticker.ticker,
          tickerName: chainConfig.ticker.tickerName,
        },
      },
    });

    const {
      tssNonce,
      tssShare2,
      tssShare2Index,
      compressedTSSPubKey,
      signatures,
      nodeDetails,
    } = signingParams;

    const { verifier, verifier_id: verifierId } = loginReponse;

    const vid = `${verifier}${DELIMITERS.Delimiter1}${verifierId}`;
    const sessionId = `${vid}${DELIMITERS.Delimiter2}default${DELIMITERS.Delimiter3}${tssNonce}${DELIMITERS.Delimiter4}`;

    /*
    pass user's private key here.
    after calling setupProvider, we can use
    */
    const sign = async (msgHash: Buffer) => {
      const randomSessionNonce = keccak256(
        generatePrivate().toString("hex") + Date.now()
      );

      // session is needed for authentication to the web3auth infrastructure holding the factor 1
      const currentSession = `${sessionId}${randomSessionNonce.toString(
        "hex"
      )}`;

      // 1. setup
      // generate endpoints for servers

      const { endpoints, tssWSEndpoints, partyIndexes } = generateTSSEndpoints(
        nodeDetails.serverEndpoints,
        parties,
        clientIndex
      );

      // setup mock shares, sockets and tss wasm files.
      const [sockets] = await Promise.all([
        setupSockets(
          tssWSEndpoints as string[],
          randomSessionNonce.toString("hex")
        ),
        tss.default(tssImportUrl),
      ]);

      const participatingServerDKGIndexes = [1, 2, 3];
      const dklsCoeff = getDKLSCoeff(
        true,
        participatingServerDKGIndexes,
        tssShare2Index
      );
      const denormalisedShare = dklsCoeff.mul(tssShare2).umod(ec.curve.n);
      const share = Buffer.from(
        denormalisedShare.toString(16, 64),
        "hex"
      ).toString("base64");

      if (!currentSession) {
        throw new Error(`sessionAuth does not exist ${currentSession}`);
      }
      if (!signatures) {
        throw new Error(`Signature does not exist ${signatures}`);
      }

      const client = new Client(
        currentSession,
        clientIndex,
        partyIndexes,
        endpoints,
        sockets,
        share,
        compressedTSSPubKey.toString("base64"),
        true,
        tssImportUrl
      );
      const serverCoeffs: Record<number, string> = {};
      for (let i = 0; i < participatingServerDKGIndexes.length; i++) {
        const serverIndex = participatingServerDKGIndexes[i];
        serverCoeffs[serverIndex] = getDKLSCoeff(
          false,
          participatingServerDKGIndexes,
          tssShare2Index,
          serverIndex
        ).toString("hex");
      }
      client.precompute(tss, { signatures, server_coeffs: serverCoeffs });
      await client.ready();
      const { r, s, recoveryParam } = await client.sign(
        tss,
        Buffer.from(msgHash).toString("base64"),
        true,
        "",
        "keccak256",
        {
          signatures,
        }
      );
      await client.cleanup(tss, { signatures, server_coeffs: serverCoeffs });
      return {
        v: recoveryParam,
        r: r.toArrayLike(Buffer, "be", 32),
        s: s.toArrayLike(Buffer, "be", 32),
      };
    };

    if (!compressedTSSPubKey) {
      throw new Error(
        `compressedTSSPubKey does not exist ${compressedTSSPubKey}`
      );
    }

    const getPublic: () => Promise<Buffer> = async () => {
      return compressedTSSPubKey;
    };

    await ethereumSigningProvider.setupProvider({ sign, getPublic });
    console.log(ethereumSigningProvider.provider);
    const web3 = new Web3(ethereumSigningProvider.provider as provider);
    return web3;
  } catch (e) {
    console.error(e);
    return null;
  }
};

export const gettKeyLocalStore = (loginResponse: LoginResponse) => {
  return JSON.parse(
    localStorage.getItem(
      `tKeyLocalStore\u001c${loginResponse.verifier}\u001c${loginResponse.verifier_id}`
    ) || "{}"
  );
};

export const settKeyLocalStore = (
  loginResponse: LoginResponse,
  localFactorKey: BN
) => {
  localStorage.setItem(
    `tKeyLocalStore\u001c${loginResponse.verifier}\u001c${loginResponse.verifier_id}`,
    JSON.stringify({
      factorKey: localFactorKey.toString("hex"),
      verifier: loginResponse.verifier,
      verifierId: loginResponse.verifier_id,
    })
  );
};
export const deleteTkeyLocalStore = (loginResponse: LoginResponse) => {
  localStorage.removeItem(
    `tKeyLocalStore\u001c${loginResponse.verifier}\u001c${loginResponse.verifier_id}`
  );
};
export const getSubVerifier = (
  params: LoginParams
): SubVerifierDetails[] | null => {
  const w3aConfgis = Configs.get("w3a");
  if (params.type === "google")
    return [
      {
        typeOfLogin: "google",
        verifier: w3aConfgis.subVerfiers.google.id,
        clientId: w3aConfgis.subVerfiers.google.clientId,
      },
    ];
  else if (params.type === "apple")
    return [
      {
        typeOfLogin: "apple",
        verifier: w3aConfgis.subVerfiers.apple.id,
        clientId: w3aConfgis.subVerfiers.auth0.clientId,
        jwtParams: {
          domain: w3aConfgis.subVerfiers.auth0.domain,
          clientId: w3aConfgis.subVerfiers.auth0.clientId,
          verifierIdField: "email",
        },
      },
    ];
  else if (params.type === "facebook")
    return [
      {
        typeOfLogin: "facebook",
        verifier: w3aConfgis.subVerfiers.fb.id,
        clientId: w3aConfgis.subVerfiers.fb.clientId,
      },
    ];
  else if (params.type === "password")
    return [
      {
        typeOfLogin: "email_password",
        verifier: w3aConfgis.subVerfiers.password.id,
        clientId: w3aConfgis.subVerfiers.auth0.clientId,
        jwtParams: {
          domain: w3aConfgis.subVerfiers.auth0.domain,
          clientId: w3aConfgis.subVerfiers.auth0.clientId,
          verifierIdField: "email",
        },
      },
    ];
  else if (params.type === "passwordless")
    return [
      {
        typeOfLogin: "passwordless",
        verifier: w3aConfgis.subVerfiers.passwordless.id,
        clientId: w3aConfgis.subVerfiers.auth0.clientId,
        jwtParams: {
          domain: w3aConfgis.subVerfiers.auth0.domain,
          clientId: w3aConfgis.subVerfiers.auth0.clientId,
          verifierIdField: "email",
          login_hint: params.email,
        },
      },
    ];
  return null;
};

export const getWeb3FromTransport = (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  t: TransportConfig<string, EIP1193RequestFn> & Record<string, any>
) => {
  return new Web3(t as unknown as provider);
};
