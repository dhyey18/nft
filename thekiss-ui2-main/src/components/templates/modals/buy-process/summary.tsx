import PlusIcon from "@/assets/svg/plus";
import { NumberField } from "@/components/ui/number-field";
import Spinner from "@/components/ui/spinner";
import { useQuote } from "@/services/api/buy";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@radix-ui/react-collapsible";
import { type Dispatch, type SetStateAction } from "react";
// import { Link } from "react-router-dom";
import { PaymentMethod } from "./choose-method";
import { Link } from "react-router-dom";

interface Props {
  nrDrops: number;
  setNrDrops: Dispatch<SetStateAction<number>>;
  method: PaymentMethod | null;
}

const Summary: React.FC<Props> = ({ nrDrops, setNrDrops, method }) => {
  const { data, isLoading } = useQuote(nrDrops, true);

  //   const
  return (
    <div className="flex w-full justify-center overflow-hidden  px-4 md:w-1/2 md:justify-start">
      <div className="w-full max-w-md overflow-hidden pl-1 pr-1 md:max-w-[34rem] md:pl-10 md:pr-0">
        <div className="flex h-full w-full flex-col ">
          <div>
            <h2 className="Check your order">Order summary</h2>
            <p className=" mt-6 p-big">Check your order</p>
            <div className="mt-6 w-full overflow-hidden rounded-2xl bg-background-1 p-4 md:mt-[76.3px]">
              <div className="-mx-3 flex flex-wrap overflow-hidden">
                <div className="h-36 w-full px-3 md:flex-1">
                  <div className="flex h-full w-full items-center space-x-6">
                    <div className="flex h-full flex-shrink-0 items-center">
                      <img
                        src="/assets/token0.png"
                        className="w-[110px]"
                        alt="The Kiss NFT"
                      />
                    </div>
                    <div className="flex-1 flex-col justify-center space-y-2 ">
                      <h5 className="text-txt">The Kiss NFT</h5>
                      <p className="text-txt">One random piece</p>
                      {data ? (
                        method !== "crypto" ? (
                          <h5 className="text-txt">
                            {`${data.fiat_price_per_drop} ${
                              data.fiat_currency
                            } ${nrDrops > 1 ? `* ${nrDrops}` : ``}`}
                            {/* <br />
                          <span className="align-bottom text-sm">
                            ({data.crypto_price_per_drop}
                            {data.crypto_currency}) **
                          </span> */}
                          </h5>
                        ) : (
                          <h5 className="text-txt">
                            {`${data.crypto_price_per_drop} ${
                              data.crypto_currency
                            } ${nrDrops > 1 ? `* ${nrDrops}` : ``}`}
                            {/* {data.crypto_price_per_drop}
                            {data.crypto_currency} ** */}
                            <br />
                            <span className="align-bottom text-sm">
                              {`(${data.fiat_price_per_drop} ${
                                data.fiat_currency
                              } ${nrDrops > 1 ? `* ${nrDrops}` : ``})`}
                            </span>
                          </h5>
                        )
                      ) : (
                        <div className="flex w-full justify-center py-1">
                          <Spinner size={"sm"} variant={"primary"} />
                        </div>
                      )}
                      {/* <span className="text-[0.5rem] text-txt">
                        *Fixed Euro-Price excluding gas fees{" "}
                      </span> */}
                    </div>
                  </div>
                </div>
                <div className="w-full overflow-hidden   px-3 md:w-max">
                  <div className="flex  h-full w-full items-center justify-center ">
                    <NumberField
                      value={nrDrops}
                      onChangeValue={(e) =>
                        setNrDrops(parseInt((e ?? 1).toString()))
                      }
                      align="stretch-sm"
                      min={1}
                      disabled={isLoading}
                      max={data?.whitelisted_nr_tokens}
                    />
                  </div>
                </div>
              </div>
            </div>
            <Collapsible className="mt-6 w-full overflow-hidden rounded-2xl bg-background-1 px-4 py-3 md:mt-8">
              <CollapsibleTrigger className="flex w-full items-center justify-between space-x-2">
                <h5 className="text-txt">Risk notice</h5>
                <PlusIcon className="h-6 w-6 text-primary" />
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-1">
                <p className="mb-4 text-txt">
                  A “The Kiss” NFT represents the exclusive right to use a
                  unique fraction of 1/10000 of an ultra-high resolution digital
                  copy of Gustav Klimt’s famous artwork “The Kiss” as indicated
                  in the{" "}
                  <Link to={"/c/tos"} className=" text-txt underline">
                    Terms of Service
                  </Link>
                  . By purchasing a “The Kiss” NFT you do not obtain (partial)
                  ownership in the actual physical artwork. “The Kiss” NFTs were
                  created purely as collectibles, not as an investment or
                  substitutes for cryptocurrency.
                  <br />
                  <br />
                  “The Kiss” NFTs are no financial instruments or grant any
                  profit rights or other monetary claims. We make no promise or
                  guarantee that “The Kiss” NFTs will subsequently retain
                  monetary value in fiat, cash, or cryptocurrency. “The Kiss”
                  NFTs can be traded on public trading platforms and other
                  markets, which makes them subject to price fluctuations at
                  high volatility.
                  <br />
                  <br />
                  Users are solely and entirely responsible for the safety and
                  management of their private wallets in which they hold their
                  “The Kiss NFTs”. Since the “The Kiss” NFT smart contract runs
                  on the Sepolia testnet, there is no possibility to undo,
                  reverse, or restore any transactions involving “The Kiss”
                  NFTs.
                  {/* */}
                </p>
              </CollapsibleContent>
            </Collapsible>
          </div>
          {/* <div className="mt-10 flex w-full md:hidden">
        <Button
          align="stretch"
          disabled={!isValid}
          onClick={onCheckout}
        >
          Proceed to checkout
        </Button>
      </div> */}
          <div className="mt-10 md:mt-16">
            <p className="text-grey-13">
              The gas fee is the cost you can pay for processing an NFT
              transaction on the blockchain network, and it can change based on
              the network activity. So, be prepared for the gas fee to
              fluctuate, which can impact the overall transaction cost.
              <br />
              <br />
              * Fixed Euro-Price inlcuding gas fees (transaction costs)
              <br />
              ** Current Ethereum-Price excluding gas fees.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summary;
