import EmptyProfile from "@/assets/svg/empty-profile";
import CopyIcon from "@/assets/svg/copy";
import BuyButton from "@/components/modules/buy-button";
import { useUser } from "@/services/user";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import usePayment from "@/hooks/usePayment";
import PaymentSummary from "./paymentSummary";

interface NoNftProfileProps {}

const NoNftProfile: React.FC<NoNftProfileProps> = () => {
  const [balance, setBalance] = useState(0);
  const { payments } = usePayment();
  const {
    service: { getBalance },
    wallet: { account },
  } = useUser();

  useEffect(() => {
    const getUserBalance = async () => {
      const userBalance = await getBalance();
      setBalance(Number(userBalance || 0) / 10 ** 18);
    };
    getUserBalance();
  }, []);
  return (
    <div className="w-full pt-[2rem] md:pt-[4.5rem]">
      <div className="flex w-full flex-wrap">
        <div className="flex w-full flex-col gap-10 pr-5 lg:w-3/5 ">
          <div className="w-full">
            <h2 className=" text-[33px] text-txt md:text-[56px]">My profile</h2>
            <div className=" mt-10 inline-flex w-full lg:mt-0 lg:hidden">
              <div className="flex h-max w-full max-w-[450px] flex-col gap-4">
                <div className=" flex h-max w-full flex-col gap-2 rounded-2xl bg-background-1 px-4 py-6 md:px-6">
                  <p className="  flex items-center text-3xl font-bold text-white">
                    Your Wallet
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="34"
                      height="34"
                      viewBox="0 0 34 34"
                      fill="none"
                      className="ml-2"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M6.375 10.625C5.20139 10.625 4.25 11.5764 4.25 12.75V25.5C4.25 26.6736 5.20139 27.625 6.375 27.625H27.625C28.7986 27.625 29.75 26.6736 29.75 25.5V12.75C29.75 11.5764 28.7986 10.625 27.625 10.625H6.375ZM2.125 12.75C2.125 10.4028 4.02779 8.5 6.375 8.5H27.625C29.9722 8.5 31.875 10.4028 31.875 12.75V25.5C31.875 27.8472 29.9722 29.75 27.625 29.75H6.375C4.02779 29.75 2.125 27.8472 2.125 25.5V12.75Z"
                        fill="#D8C432"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M23.1868 3.26392C23.817 3.14546 24.4656 3.16671 25.0868 3.32623C25.7115 3.48667 26.2931 3.783 26.79 4.19408C27.287 4.60517 27.6872 5.12087 27.9619 5.7044C28.2366 6.28794 28.3792 6.92491 28.3794 7.56988V9.56241H26.2544V7.57056C26.2544 7.57045 26.2544 7.57033 26.2544 7.57022C26.2542 7.23808 26.1808 6.91006 26.0393 6.60956C25.8978 6.30895 25.6917 6.04329 25.4356 5.83152C25.1796 5.61975 24.88 5.46709 24.5582 5.38444C24.2364 5.3018 23.9003 5.29119 23.5739 5.35339C23.5672 5.35467 23.5605 5.35588 23.5538 5.35703L6.07608 8.3401C5.56325 8.44 5.10084 8.7147 4.76778 9.1175C4.43277 9.52267 4.24964 10.032 4.25 10.5578L4.25 13.8124H2.125V10.5588C2.125 10.5587 2.125 10.5586 2.125 10.5585C2.12448 9.53821 2.47993 8.5497 3.13011 7.76337C3.78044 6.97687 4.68484 6.44196 5.68735 6.25092C5.69405 6.24964 5.70076 6.24843 5.70749 6.24728L23.1868 3.26392Z"
                        fill="#D8C432"
                      />
                      <path
                        d="M24.4375 21.25C24.0172 21.25 23.6064 21.1254 23.2569 20.8919C22.9075 20.6584 22.6351 20.3265 22.4743 19.9382C22.3134 19.5499 22.2713 19.1226 22.3533 18.7104C22.4353 18.2982 22.6377 17.9196 22.9349 17.6224C23.2321 17.3252 23.6107 17.1228 24.0229 17.0408C24.4351 16.9588 24.8624 17.0009 25.2507 17.1618C25.639 17.3226 25.9709 17.595 26.2044 17.9444C26.4379 18.2939 26.5625 18.7047 26.5625 19.125C26.5625 19.6886 26.3386 20.2291 25.9401 20.6276C25.5416 21.0261 25.0011 21.25 24.4375 21.25Z"
                        fill="#D8C432"
                      />
                    </svg>
                  </p>
                  <p className=" text-[30px] font-bold text-white ">{`${balance.toFixed(
                    4
                  )} ETH`}</p>
                  <div
                    className=" mt-2 flex cursor-pointer gap-1 "
                    onClick={() => {
                      navigator.clipboard.writeText(account || "");
                      toast("Address copied!", {
                        type: "success",
                      });
                    }}
                  >
                    <p className="hidden text-base font-normal text-white md:inline-flex">
                      Wallet address:
                    </p>
                    <p className="inline-flex text-base font-normal text-white md:hidden">
                      Wallet:
                    </p>
                    <p className=" w-max overflow-hidden text-ellipsis whitespace-nowrap text-base font-normal text-white">
                      {account?.substring(0, 10) +
                        "..." +
                        account?.substring(account?.length - 5)}
                    </p>
                    <CopyIcon />
                  </div>
                </div>
                <PaymentSummary />
              </div>
            </div>
          </div>

          <div className="w-full">
            <div className="flex w-full justify-center py-6">
              <EmptyProfile className="h-auto w-36 md:w-80" />
            </div>

            <div className=" mt-10  hidden flex-col items-center md:flex">
              <h1 className="max-w-3xl text-center text-txt">
                {payments?.results.fiat_payments.length
                  ? `Thanks for your purchase….wait a bit for it to be minted`
                  : `Looks like your NFT wallet is feeling a little empty.`}
              </h1>
              <h2 className="mt-4 text-center text-txt">
                {payments?.results.fiat_payments.length
                  ? ` Your NFT will take some time to be shown`
                  : `Don't worry, we've got you covered!`}
              </h2>
              <p className="mt-12 max-w-5xl text-center text-txt md:p-big">
                {payments?.results.fiat_payments.length
                  ? `If you have purchased a new NFT it can take up to 14 days untill the NFT is displayed in your profile.`
                  : `Join the hottest trend in the digital world with NFTs! Explore our handpicked collection and buy your first NFT today. Show off your unique and secure NFT in your wallet. Don't wait, start your journey now by clicking below!`}
              </p>
            </div>
            <div className="mt-4 flex  flex-col items-center  md:hidden">
              <h3 className="max-w-3xl text-center text-txt">
                {payments?.results.fiat_payments.length
                  ? `Thanks for your purchase….wait a bit for it to be minted`
                  : `Looks like your NFT wallet is feeling a little empty.`}
              </h3>
              <p className="mt-6 text-center text-txt p-big">
                {payments?.results.fiat_payments.length
                  ? ` Your NFT will take some time to be shown`
                  : `Don't worry, we've got you covered!`}
              </p>
              <p className="mt-8 max-w-5xl text-center text-txt md:p-big">
                {payments?.results.fiat_payments.length
                  ? `If you have purchased a new NFT it can take up to 14 days untill the NFT is displayed in your profile.`
                  : `Join the hottest trend in the digital world with NFTs! Explore our handpicked collection and buy your first NFT today. Show off your unique and secure NFT in your wallet. Don't wait, start your journey now by clicking below!`}
              </p>
            </div>
            {payments?.results.fiat_payments.length ? null : (
              <div className="mt-8 flex w-full justify-center md:mt-12">
                <BuyButton align={"stretch-sm"}>Buy NFT</BuyButton>
              </div>
            )}
          </div>
        </div>
        <div className="mt-14 hidden w-full lg:mt-0 lg:inline-flex lg:w-2/5">
          <div className="flex h-max w-full max-w-[450px] flex-col gap-4">
            <div className=" flex h-max w-full flex-col gap-2 rounded-2xl bg-background-1 px-4 py-6 md:px-6">
              <p className="  flex items-center text-3xl font-bold text-white">
                Your Wallet
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="34"
                  height="34"
                  viewBox="0 0 34 34"
                  fill="none"
                  className="ml-2"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M6.375 10.625C5.20139 10.625 4.25 11.5764 4.25 12.75V25.5C4.25 26.6736 5.20139 27.625 6.375 27.625H27.625C28.7986 27.625 29.75 26.6736 29.75 25.5V12.75C29.75 11.5764 28.7986 10.625 27.625 10.625H6.375ZM2.125 12.75C2.125 10.4028 4.02779 8.5 6.375 8.5H27.625C29.9722 8.5 31.875 10.4028 31.875 12.75V25.5C31.875 27.8472 29.9722 29.75 27.625 29.75H6.375C4.02779 29.75 2.125 27.8472 2.125 25.5V12.75Z"
                    fill="#D8C432"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M23.1868 3.26392C23.817 3.14546 24.4656 3.16671 25.0868 3.32623C25.7115 3.48667 26.2931 3.783 26.79 4.19408C27.287 4.60517 27.6872 5.12087 27.9619 5.7044C28.2366 6.28794 28.3792 6.92491 28.3794 7.56988V9.56241H26.2544V7.57056C26.2544 7.57045 26.2544 7.57033 26.2544 7.57022C26.2542 7.23808 26.1808 6.91006 26.0393 6.60956C25.8978 6.30895 25.6917 6.04329 25.4356 5.83152C25.1796 5.61975 24.88 5.46709 24.5582 5.38444C24.2364 5.3018 23.9003 5.29119 23.5739 5.35339C23.5672 5.35467 23.5605 5.35588 23.5538 5.35703L6.07608 8.3401C5.56325 8.44 5.10084 8.7147 4.76778 9.1175C4.43277 9.52267 4.24964 10.032 4.25 10.5578L4.25 13.8124H2.125V10.5588C2.125 10.5587 2.125 10.5586 2.125 10.5585C2.12448 9.53821 2.47993 8.5497 3.13011 7.76337C3.78044 6.97687 4.68484 6.44196 5.68735 6.25092C5.69405 6.24964 5.70076 6.24843 5.70749 6.24728L23.1868 3.26392Z"
                    fill="#D8C432"
                  />
                  <path
                    d="M24.4375 21.25C24.0172 21.25 23.6064 21.1254 23.2569 20.8919C22.9075 20.6584 22.6351 20.3265 22.4743 19.9382C22.3134 19.5499 22.2713 19.1226 22.3533 18.7104C22.4353 18.2982 22.6377 17.9196 22.9349 17.6224C23.2321 17.3252 23.6107 17.1228 24.0229 17.0408C24.4351 16.9588 24.8624 17.0009 25.2507 17.1618C25.639 17.3226 25.9709 17.595 26.2044 17.9444C26.4379 18.2939 26.5625 18.7047 26.5625 19.125C26.5625 19.6886 26.3386 20.2291 25.9401 20.6276C25.5416 21.0261 25.0011 21.25 24.4375 21.25Z"
                    fill="#D8C432"
                  />
                </svg>
              </p>
              <p className=" text-[30px] font-bold text-white ">{`${balance.toFixed(
                4
              )} ETH`}</p>
              <div
                className=" mt-2 flex cursor-pointer gap-1 "
                onClick={() => {
                  navigator.clipboard.writeText(account || "");
                  toast("Address copied!", {
                    type: "success",
                  });
                }}
              >
                <p className="hidden text-base font-normal text-white md:inline-flex">
                  Wallet address:
                </p>
                <p className="inline-flex text-base font-normal text-white md:hidden">
                  Wallet:
                </p>
                <p className=" w-max overflow-hidden text-ellipsis whitespace-nowrap text-base font-normal text-white ">
                  {account?.substring(0, 10) +
                    "..." +
                    account?.substring(account?.length - 5)}
                </p>
                <CopyIcon />
              </div>
            </div>
            <PaymentSummary />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoNftProfile;
