import { SkepticChain, SkepticNetwork } from "@/types/api";
import { ChainConfig, ChainId, TickerInfo } from "@/types/w3a";
import {
  goerli,
  sepolia,
  polygonMumbai,
  polygon,
  mainnet,
  Chain,
} from "wagmi/chains";

const ankrChainName: Record<ChainId, string> = {
  "0x1": "eth",
  1: "eth",

  "0x5": "eth_goerli",
  5: "eth_goerli",

  "0x4": "eth_rinkeby",
  4: "eth_rinkeby",

  "0xaa36a7": "eth_sepolia",
  11155111: "eth_sepolia",

  "0x13881": "polygon_mumbai",
  80001: "polygon_mumbai",

  "0x89": "polygon",
  137: "polygon",
};
const infuraChainName: Record<ChainId, string> = {
  "0x1": "mainnet",
  1: "mainnet",

  "0x4": "rinkeby",
  4: "rinkeby",

  "0x5": "goerli",
  5: "goerli",

  "0xaa36a7": "sepolia",
  11155111: "sepolia",

  "0x13881": "polygon-mumbai",
  80001: "polygon-mumbai",

  "0x89": "polygon-mainnet",
  137: "polygon-mainnet",
};

const txTargetByChain: Record<ChainId, string> = {
  "0x1": "https://etherscan.io/",
  1: "https://etherscan.io/",

  "0x4": "https://rinkeby.etherscan.io/",
  4: "https://rinkeby.etherscan.io/",

  "0x5": "https://goerli.etherscan.io/",
  5: "https://goerli.etherscan.io/",

  "0xaa36a7": "https://sepolia.etherscan.io/",
  11155111: "https://sepolia.etherscan.io/",

  "0x13881": "https://mumbai.polygonscan.com/",
  80001: "https://mumbai.polygonscan.com/",

  "0x89": "https://polygonscan.com/",
  137: "https://polygonscan.com/",
};

const tickerByChainId: Record<ChainId, TickerInfo> = {
  "0x1": {
    displayName: "Mainnet",
    ticker: "ETH",
    tickerName: "Ethereum",
  },
  1: {
    displayName: "Mainnet",
    ticker: "ETH",
    tickerName: "Ethereum",
  },
  "0x4": {
    displayName: "Rinkeby Testnet",
    ticker: "ETH",
    tickerName: "Ethereum",
  },
  4: {
    displayName: "Rinkeby Testnet",
    ticker: "ETH",
    tickerName: "Ethereum",
  },
  "0x5": {
    displayName: "Goerli Testnet",
    ticker: "ETH",
    tickerName: "Ethereum",
  },
  5: {
    displayName: "Goerli Testnet",
    ticker: "ETH",
    tickerName: "Ethereum",
  },
  "0xaa36a7": {
    displayName: "Sepolia Testnet",
    ticker: "ETH",
    tickerName: "Ethereum",
  },
  11155111: {
    displayName: "Sepolia Testnet",
    ticker: "ETH",
    tickerName: "Ethereum",
  },
  "0x13881": {
    displayName: "Mumbai Testnet",
    ticker: "MATIC",
    tickerName: "Polygon",
  },
  80001: {
    displayName: "Mumbai Testnet",
    ticker: "MATIC",
    tickerName: "Polygon",
  },
  "0x89": {
    displayName: "Polygon Mainnet",
    ticker: "MATIC",
    tickerName: "Polygon",
  },
  137: {
    displayName: "Polygon Mainnet",
    ticker: "MATIC",
    tickerName: "Polygon",
  },
};

const chainIdFromSkeptic: Record<string, Record<string, string>> = {
  ethereum: {
    mainnet: "0x1",
    goerli: "0x5",
    rinkeby: "0x4",
    sepolia: "0xaa36a7",
  },
  polygon: {
    mainnet: "0x89",
    mumbai: "0x13881",
  },
};

const wagamiChains: Record<string, Chain> = {
  "0x1": mainnet,
  1: mainnet,

  "0x5": goerli,
  5: goerli,

  "0xaa36a7": sepolia,
  11155111: sepolia,

  "0x13881": polygonMumbai,
  80001: polygonMumbai,

  "0x89": polygon,
  137: polygon,
};

const getRpcTarget = (chainId: ChainId, infuarApiKey?: string) => {
  if (!infuarApiKey) {
    return `https://rpc.ankr.com/${ankrChainName[chainId]}`;
  }
  return `https://${infuraChainName[chainId]}.infura.io/v3/${infuarApiKey}`;
};
const isMainnet = (chainId: ChainId) =>
  chainId === "0x1" ||
  chainId === "1" ||
  chainId === "0x89" ||
  chainId === "137";

export const getChainConfig = (
  chain: string,
  network: string,
  infuarApiKey?: string
): ChainConfig => {
  let n = network.toLowerCase() as SkepticNetwork;
  let c = chain.toLowerCase() as SkepticChain;
  // let chainId: ChainId = chainIdFromSkeptic[n]?.[c] as ChainId;
  let chainId: ChainId = chainIdFromSkeptic[c]?.[n] as ChainId;

  if (!chainId) {
    n = "goerli";
    c = "ethereum";
    chainId = "0x5";
  }
  return {
    network: n,
    chain: c,
    chainId,
    isMainnet: isMainnet(chainId),
    rpcTarget: getRpcTarget(chainId, infuarApiKey),
    blockExplorer: txTargetByChain[chainId],
    ticker: tickerByChainId[chainId],
    wagamiChain: wagamiChains[chainId],
  };
};
