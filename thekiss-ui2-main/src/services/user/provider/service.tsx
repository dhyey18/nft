/* eslint-disable @typescript-eslint/no-explicit-any */
import { ReactNode, useContext, useEffect, useMemo, useReducer } from "react";
import {
  IServiceReducerState,
  ServiceAction,
  ServiceContext,
  ServiceContextType,
  initialReducer,
} from "../context/service";
import useLatestCallback from "@/hooks/useLatestCallback";
import { WalletContext } from "../context/wallet";
import { useUI } from "@/services/managed-ui";
import { useSWRConfig } from "swr";
import { WalletError, WalletStatusCode } from "@/utils/w3a";
import { Configs } from "@/services/configs";
import { GetQuoteResponse, TransferTokenRequest } from "@/types/api";
import { toJson } from "@/utils/abi";
import paymentAdapterAbiJson from "@/constants/payment-adapter-abi";
import { Link } from "react-router-dom";

// After a purchase tx is submitted, poll for the receipt and prompt MetaMask
// to add each minted NFT automatically via wallet_watchAsset.
async function watchAndAddNFTToWallet(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  web3: any,
  txHash: string,
  contractAddress: string,
  userAddress: string
) {
  try {
    // Poll up to 5 min (60 × 5 s) for the receipt
    let receipt = null;
    for (let i = 0; i < 60; i++) {
      receipt = await web3.eth.getTransactionReceipt(txHash);
      if (receipt) break;
      await new Promise((r) => setTimeout(r, 5000));
    }
    if (!receipt) return;

    const TRANSFER_TOPIC = web3.utils.keccak256(
      "Transfer(address,address,uint256)"
    );
    const userLower = userAddress.toLowerCase();

    const tokenIds: string[] = receipt.logs
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .filter(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (log: any) =>
          log.address.toLowerCase() === contractAddress.toLowerCase() &&
          log.topics[0] === TRANSFER_TOPIC &&
          log.topics[2] &&
          `0x${log.topics[2].slice(26)}`.toLowerCase() === userLower
      )
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .map((log: any) => BigInt(log.topics[3]).toString());

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const eth = (window as any).ethereum;
    if (!eth) return;

    for (const tokenId of tokenIds) {
      await eth.request({
        method: "wallet_watchAsset",
        params: {
          type: "ERC721",
          options: {
            address: contractAddress,
            tokenId,
          },
        },
      });
    }
  } catch (e) {
    console.error("Failed to auto-add NFT to wallet:", e);
  }
}

const message2sign = (
  <span>
    You need to sign this message in order to use Belvedere services. By signing
    this message, you agree with the{" "}
    <Link to="/s/tos" target="_blank">
      Terms of Service
    </Link>
    . <br />
    Enjoy the NFT world!
  </span>
);

const message2signOnlyString =
  "Welcome to The Kiss NFT presented by Belvedere Museum Vienna.\nYou need to sign this message in order to use Belvedere services. By signing this message, you agree with the Terms of Service.\nhttps://thekiss.art/s/TOS";
// "\nWelcome to The Kiss NFT ArtDrop presented by Belvedere + arteQ!\n\nYou need to sign this message in order to use Belvedere + arteQ services. By signing this message, you agree with the privacy policy and the terms of service. They can be found at\nhttps://thekiss.art/s/tos .\n\nEnjoy the NFT world!";

interface Props {
  children: ReactNode;
}

function sReducer(
  state: IServiceReducerState,
  action: ServiceAction
): IServiceReducerState {
  switch (action.type) {
    default:
      return state;
  }
}

const ServiceProvider: React.FC<Props> = ({ children }) => {
  const [state] = useReducer(sReducer, initialReducer);

  const { logout, authorize, walletType, loginState, web3, account } =
    useContext(WalletContext);
  const { cache, mutate } = useSWRConfig();
  const { closeModal, openModal, setModalView, displayModal, modalView } =
    useUI();
  // console.log({ account });

  const isConnected = loginState === "connected";

  const needAuthorization =
    (loginState === "unauthorized" || loginState === "authorizing") &&
    (!displayModal ||
      modalView.name === "SIGN_MSG" ||
      modalView.name === "LOGIN_VIEW");

  const requestBuy = useLatestCallback(() => {
    if (!isConnected) {
      setModalView("SIGN_UP_VIEW", { size: "lg", cancelable: true });
    } else
      setModalView("BUY_PROCESS_VIEW", {
        size: "lg",
        // className: "md:p-10",
        cancelable: true,
      });

    openModal();
  });
  const getBalance = useLatestCallback(() => {
    if (!web3 || !account)
      throw new WalletError(WalletStatusCode.Web3ServiceNotInitialized);
    return web3.eth.getBalance(account);
  });
  const payWithCrypto = useLatestCallback(async (quote: GetQuoteResponse) => {
    if (!web3)
      throw new WalletError(WalletStatusCode.Web3ServiceNotInitialized);

    return new Promise<string>((resolve, reject) => {
      const contractObj = new web3.eth.Contract(
        paymentAdapterAbiJson as unknown as object,
        Configs.get("paymentAdapterContract")
      );
      const txOptions = {
        from: account,
        value: (() => {
          const priceEth = quote.crypto.total_price_in_crypto ?? 0;
          // Add 3% buffer; toFixed(8) returns a string — pass directly to toWei
          // to avoid parseFloat re-introducing floating point noise.
          const withBuffer = ((priceEth * 103) / 100).toFixed(8);
          return web3.utils.toWei(withBuffer, "ether");
        })(),
      };
      const args = [
        "0x0000000000000000000000000000000000000000",
        Number(quote.nr_drops_to_pay_for),
        [],
      ];
      // Use a fixed gas limit to avoid estimateGas failures on public Sepolia RPCs
      const GAS_LIMIT = 300000;
      const promise = contractObj.methods.reserveTokens(...args).send({
        gasLimit: GAS_LIMIT,
        ...txOptions,
      });
      promise
        .on("transactionHash", (transactionHash: string) => {
          resolve(transactionHash);
          // Fire-and-forget: auto-add minted NFT(s) to MetaMask
          watchAndAddNFTToWallet(
            web3,
            transactionHash,
            Configs.get("artDropContract"),
            account ?? ""
          );
        })
        // eslint-disable-next-line
        .on("error", (err: any) => {
          if (err?.message?.startsWith("execution reverted")) {
            reject(new Error(err.message.split("\n")[0]));
          } else {
            reject(new Error(err?.message ?? err));
          }
        });
    });
  });

  const transferToken = useLatestCallback(
    async (request: TransferTokenRequest) => {
      if (!web3)
        throw new WalletError(WalletStatusCode.Web3ServiceNotInitialized);

      return new Promise<string>((resolve, reject) => {
        const contractObj = new web3.eth.Contract(
          toJson(
            "function safeTransferFrom(from:address, to:address, tokenId: uint256):() nonpayable"
          ),
          Configs.get("artDropContract")
        );
        const txOptions = {
          from: account,
        };
        const args = [account, request.to_address, request.token_id];
        contractObj.methods
          .safeTransferFrom(...args)
          .estimateGas(txOptions)
          .then((gasAmount: bigint) => {
            const promise = contractObj.methods.safeTransferFrom(...args).send({
              gasLimit: gasAmount,
              ...txOptions,
            });
            promise
              .on("transactionHash", (transactionHash: string) => {
                resolve(transactionHash);
              })
              .on("error", (err: string) => {
                reject(new Error(err));
              });
          })
          // eslint-disable-next-line
          .catch((err: any) => {
            if (err.message.startsWith("execution reverted")) {
              reject(new Error(err.message.split("\n")[0]));
            } else {
              reject(new Error(err));
            }
          });
      });
    }
  );

  useEffect(() => {
    if (needAuthorization) {
      if (walletType === "external") authorize(message2signOnlyString);
      else {
        setModalView(
          "SIGN_MSG",
          { cancelable: false },
          message2sign,
          () => {
            logout();
            closeModal();
          },
          async () => {
            try {
              await authorize(message2sign as any);
              closeModal();
              setTimeout(() => {
                requestBuy();
              }, 200);
            } catch (e) {
              console.log({ e });
            }
          }
        );
        openModal();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [needAuthorization]);

  useEffect(() => {
    if (cache instanceof Map) {
      const keys: string[] = Array.from(cache.keys());
      cache.clear();
      keys.map((key) => mutate(key));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isConnected]);

  const value = useMemo<ServiceContextType>(
    () => ({
      ...state,
      requestBuy,
      payWithCrypto,
      getBalance,
      transferToken,
    }),
    [state, requestBuy, getBalance, payWithCrypto, transferToken]
  );

  return (
    <ServiceContext.Provider value={value}>{children}</ServiceContext.Provider>
  );
};

export { ServiceProvider };
