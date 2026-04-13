import Router from "./routes";
import { ManagedUIProvider } from "./services/managed-ui";
import { UserProvider } from "./services/user";
import { SWRConfig } from "swr";
import { serialize } from "./utils/swr";
import { WagmiConfig, configureChains, createConfig } from "wagmi";
import { sepolia } from "wagmi/chains";
import { publicProvider } from "wagmi/providers/public";
import { jsonRpcProvider } from "wagmi/providers/jsonRpc";
import {
  RainbowKitProvider,
  connectorsForWallets,
  darkTheme,
} from "@rainbow-me/rainbowkit";
import {
  coinbaseWallet,
  injectedWallet,
  metaMaskWallet,
  walletConnectWallet,
} from "@rainbow-me/rainbowkit/wallets";

import "@rainbow-me/rainbowkit/styles.css";
import { Configs } from "./services/configs";

const projectId = Configs.get("wcV2ProjectId") || "";
const walletConnectVersion = "2";

// Always use Sepolia — driven by VITE_PUBLIC_NETWORK=sepolia
const targetChain = Configs.get("chain").wagamiChain ?? sepolia;

const { chains, publicClient } = configureChains(
  [targetChain],
  [
    jsonRpcProvider({
      rpc: () => ({ http: import.meta.env.VITE_PUBLIC_RPC_URL || "https://rpc.ankr.com/eth_sepolia" }),
    }),
    publicProvider(),
  ]
);

const connectors = connectorsForWallets([
  {
    groupName: "Recommended",
    wallets: [
      injectedWallet({ chains }),
      metaMaskWallet({ projectId, chains, walletConnectVersion }),
      ...(projectId
        ? [walletConnectWallet({ projectId, chains, version: walletConnectVersion })]
        : []),
    ],
  },
  {
    groupName: "Others",
    wallets: [
      coinbaseWallet({ chains, appName: "Thekiss" }),
    ],
  },
]);

const wagmiConfig = createConfig({
  autoConnect: true,
  connectors,
  publicClient,
});

function App() {
  return (
    <WagmiConfig config={wagmiConfig}>
      <RainbowKitProvider
        chains={chains}
        initialChain={targetChain}
        showRecentTransactions={false}
        theme={darkTheme({
          accentColor: "#D8C432",
          accentColorForeground: "#000",
          borderRadius: "small",
          fontStack: "system",
          overlayBlur: "small",
        })}
      >
        <SWRConfig value={{ use: [serialize] }}>
          <ManagedUIProvider>
            <UserProvider>
              <Router />
            </UserProvider>
          </ManagedUIProvider>
        </SWRConfig>
      </RainbowKitProvider>
    </WagmiConfig>
  );
}

export default App;
