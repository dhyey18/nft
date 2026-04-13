export type SkepticChain = "ethereum" | "polygon";
export type SkepticNetwork =
  | "mainnet"
  | "goerli"
  | "sepolia"
  | "mumbai"
  | "rinkeby";
export type AuthRequest = {
  message: string;
  signature: string;
  crypto_address: {
    address: string;
    chain: SkepticChain;
    type: "account";
  };
  network: SkepticNetwork;
  rc_token: string;
};
export type SendVerificationCodeData = {
  rc_token: string;
};
export type SendVerificationCodeResponse = {
  retry_after_sec?: number;
};
export type VerifyVerificationCodeData = {
  rc_token: string;
  code: string;
  isEmailMarketingAllowed: boolean;
};
