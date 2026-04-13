import { RestrictKeys } from "@/types/common";
import type { ChainConfig, W3AConfig } from "@/types/w3a";
import { getChainConfig } from "@/utils/rpc";

export type ConfigType = {
  chain: ChainConfig;
  skepticServicesURL: string;
  servicesURL: string;
  rcSiteKey: string;
  unzerPublicKey: string;
  artDropContract: string;
  paymentAdapterContract: string;
  disableRecaptcha: boolean;
  enableLogging: boolean;
  w3a: W3AConfig;

  wcV2ProjectId: string;
  infuraApiKey: string;
};
export type ConfigKeys = keyof ConfigType;

class ConfigsService {
  private configs: ConfigType | null = null;

  constructor() {}

  initialize = async (onLoaded: () => void) => {
    const _config: Omit<ConfigType, "w3a"> = {
      chain: getChainConfig(
        import.meta.env.VITE_PUBLIC_CHAIN,
        import.meta.env.VITE_PUBLIC_NETWORK,
        import.meta.env.VITE_PUBLIC_INFURA_ID
      ),
      skepticServicesURL: import.meta.env.VITE_PUBLIC_SKEPTIC_API_BASE_URL,
      servicesURL: import.meta.env.VITE_PUBLIC_API_BASE_URL,
      rcSiteKey: import.meta.env.VITE_PUBLIC_RECAPTCHA_SITE_KEY,
      unzerPublicKey: import.meta.env.VITE_PUBLIC_UNZER_PUBLIC_KEY,
      artDropContract: import.meta.env.VITE_PUBLIC_ART_DROP_CONTRACT,
      paymentAdapterContract: import.meta.env
        .VITE_PUBLIC_PAYMENT_ADAPTER_CONTRACT,
      disableRecaptcha:
        import.meta.env.VITE_PUBLIC_DISABLE_RECAPTCHA === "true",
      enableLogging: import.meta.env.VITE_PUBLIC_ENABLE_LOGGING === "true",
      wcV2ProjectId: import.meta.env.VITE_PUBLIC_WC_V2_PROJECT_ID,
      infuraApiKey: import.meta.env.VITE_PUBLIC_INFURA_ID,
    };

    // if (import.meta.env.PROD) {
    try {
      const res = await fetch("/config.json");
      const r = (await res.json()) as Record<string, string>;
      if (r.chain && r.network) {
        _config["chain"] = getChainConfig(
          r.chain,
          r.network,
          import.meta.env.VITE_PUBLIC_INFURA_ID
        );
      }
      if (r.skepticServicesURL)
        _config["skepticServicesURL"] = r.skepticServicesURL;
      if (r.servicesURL) _config["servicesURL"] = r.servicesURL;
      if (r.rcSiteKey) _config["rcSiteKey"] = r.rcSiteKey;
      if (r.unzerPublicKey) _config["unzerPublicKey"] = r.unzerPublicKey;
      if (r.artDropContract) _config["artDropContract"] = r.artDropContract;
      if (r.paymentAdapterContract)
        _config["paymentAdapterContract"] = r.paymentAdapterContract;
      _config["disableRecaptcha"] = false;
    } catch (e) {
      console.error("initialize configs failed.");
    }
    // }
    this.configs = {
      ..._config,
      w3a: {
        clientId: _config.chain.isMainnet
          ? import.meta.env.VITE_PUBLIC_W3A_CLIENT_ID_MAINNET
          : import.meta.env.VITE_PUBLIC_W3A_CLIENT_ID_DEVNET,
        network: _config.chain.isMainnet
          ? "sapphire_mainnet"
          : "sapphire_devnet",
        swPath:
          import.meta.env.VITE_PUBLIC_SERVICE_WORKER_PATH ?? "/serviceworker",
        tkeyStorageHostUrl:
          import.meta.env.VITE_PUBLIC_W3A_TKEY_STORAGE_HOST ??
          "https://sapphire-dev-2-1.authnetwork.dev/metadata",
        verifierId: import.meta.env.VITE_PUBLIC_W3A_VERIFIER_ID ?? "",
        subVerfiers: {
          auth0: {
            clientId: import.meta.env.VITE_PUBLIC_AUTH0_CLIENT_ID ?? "",
            domain: import.meta.env.VITE_PUBLIC_AUTH0_DOMAIN ?? "",
          },
          google: {
            id: import.meta.env.VITE_PUBLIC_W3A_GOOGLE_SUB_VERIFIER_ID ?? "",
            clientId: import.meta.env.VITE_PUBLIC_GOOGLE_CLIENT_ID,
          },
          fb: {
            id: import.meta.env.VITE_PUBLIC_W3A_FACEBOOK_SUB_VERIFIER_ID ?? "",
            clientId: import.meta.env.VITE_PUBLIC_FACEBOOK_CLIENT_ID,
          },
          apple: {
            id: import.meta.env.VITE_PUBLIC_W3A_APPLE_SUB_VERIFIER_ID ?? "",
          },
          password: {
            id: import.meta.env.VITE_PUBLIC_W3A_PASSWORD_SUB_VERIFIER_ID ?? "",
          },
          passwordless: {
            id:
              import.meta.env.VITE_PUBLIC_W3A_PASSWORDLESS_SUB_VERIFIER_ID ??
              "",
          },
        },
      },
    };
    onLoaded();
  };

  has = (key: ConfigKeys) => {
    if (!this.configs) throw new Error("Configs not loaded yet");
    return !!this.configs[key];
  };
  get = <T extends RestrictKeys<ConfigKeys, T>>(key: T): ConfigType[T] => {
    if (!this.configs) throw new Error("Configs not loaded yet");
    return this.configs[key];
  };
}
// const a:RestrictKeys<ConfigKeys,
const Configs = new ConfigsService();
export { Configs };
