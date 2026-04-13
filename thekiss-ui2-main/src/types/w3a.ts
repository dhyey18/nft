import type { PointHex, ShareStore } from "@tkey-mpc/common-types";
import type { TorusAggregateLoginResponse } from "@toruslabs/customauth";
import type BN from "bn.js";
import type { SkepticChain, SkepticNetwork } from "./api/auth";
import type { Chain } from "viem";

export type WalletType = "social" | "external";

export type LoginState =
  | "connected"
  | "unauthorized"
  | "disconnected"
  | "authorizing"
  | "not-ready"
  | "connecting";

export type TickerInfo = {
  displayName: string;
  ticker: string;
  tickerName: string;
};

export type ChainId =
  | "1"
  | "0x1"
  | "0x5"
  | "5"
  | "0xaa36a7"
  | "11155111"
  | "0x4"
  | "4"
  | "0x13881"
  | "80001"
  | "0x89"
  | "137";

export type ChainConfig = {
  network: SkepticNetwork;
  chain: SkepticChain;
  chainId: ChainId;
  isMainnet: boolean;
  rpcTarget: string;
  blockExplorer: string;
  ticker: TickerInfo;
  wagamiChain: Chain;
};
export type W3AConfig = {
  clientId: string;
  network: "sapphire_devnet" | "sapphire_mainnet";
  swPath: string;
  tkeyStorageHostUrl: string;
  verifierId: string;
  subVerfiers: {
    auth0: { clientId: string; domain: string };
    google: { id: string; clientId: string };
    fb: { id: string; clientId: string };
    apple: { id: string };
    password: { id: string };
    passwordless: { id: string };
  };
};
export type LoginParams =
  | { type: "passwordless"; email: string }
  | { type: "password" | "google" | "facebook" | "discord" | "apple" };

export type LoginProps =
  | { params: LoginParams; type: "new" }
  | { type: "regenrate" }
  | { backupShare: string; type: "restore" };

export type LoginResponse = {
  userInfo: TorusAggregateLoginResponse["userInfo"];
  verifier: string;
  verifier_id: string;
  signatures: string[];
  OAuthShare: BN;
};
export type TssShareParams = {
  tssNonce: number;
  tssShare2: BN;
  tssShare2Index: number;
  compressedTSSPubKey: Buffer;
};
export type SigningParams = TssShareParams & {
  signatures: string[];
  nodeDetails: {
    serverEndpoints: string[];
    serverPubKeys: PointHex[];
    serverThreshold: number;
  };
};

export type FactorKeyCloudMetadata = {
  deviceShare: ShareStore;
  tssShare: BN;
  tssIndex: number;
};

export type UserInfo = TorusAggregateLoginResponse["userInfo"][0];
