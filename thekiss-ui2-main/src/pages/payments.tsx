// import DedicationForm from "@/components/templates/profile/dedicationForm";
import Spinner from "@/components/ui/spinner";
import usePayment from "@/hooks/usePayment";
import { Configs } from "@/services/configs";
import { useUser } from "@/services/user";
import { paymentStatus } from "@/utils/shop-constants";
import cn from "clsx";

interface Props {}

const PaymentsPage: React.FC<Props> = () => {
  useUser({ redirectTo: "page" });
  const { isLoadingPayment, payments } = usePayment();
  console.log(Configs.get("skepticServicesURL").toLowerCase());
  return (
    <div className="relative pb-24">
      {isLoadingPayment ? (
        <div className="flex h-full min-h-[30rem] w-full items-center justify-center">
          <Spinner variant={"primary"} size={"md"} className="" />
        </div>
      ) : (
        <div className="container overflow-hidden pt-[2rem] md:pt-[4.5rem]">
          <div className="w-full">
            <h2 className=" text-[33px] text-txt md:text-[56px]">
              Payment History
            </h2>
          </div>
          <div className="mt-10 w-full overflow-auto">
            <div className="grid w-[830px] grid-cols-1 gap-10  overflow-auto rounded-2xl bg-background-1 p-6  ">
              <div className="grid grid-cols-4 gap-5 border-b border-solid pb-5">
                <p className="font-semibold  ">Order ID</p>
                <p className="font-semibold ">Price</p>
                <p className="font-semibold ">Date</p>
                <p className="pr-5 text-right font-semibold">Status</p>
              </div>
              {payments?.results?.fiat_payments?.length ? (
                payments?.results.fiat_payments.map((item) => (
                  <div className="grid grid-cols-4 gap-5" key={item.id}>
                    <p className="  font-semibold ">{item.id}</p>
                    <p className="  font-semibold ">{`${
                      item.quote.total_price_in_fiat |
                      item.quote?.fiat?.total_price_in_fiat
                    } ${item.quote.fiat_currency}`}</p>
                    <p className="  font-semibold ">
                      {" "}
                      {new Date(
                        Number(item.payment_ts) * 1000
                      ).toLocaleString()}
                    </p>
                    <p
                      className={cn(
                        "  pr-5 text-right font-semibold",
                        item.status === "2"
                          ? " text-success"
                          : item.status === "1"
                            ? "text-info"
                            : " text-danger"
                      )}
                    >
                      {paymentStatus[item.status]}
                    </p>
                  </div>
                ))
              ) : (
                <h4 className=" w-full py-10 text-center">
                  There are no transactions yet
                </h4>
              )}
            </div>
          </div>

          <div className="mt-10 w-full overflow-auto">
            <div className="grid w-[830px] grid-cols-1 gap-10  overflow-auto rounded-2xl bg-background-1 p-6  ">
              <div className="grid grid-cols-5 gap-4 border-b border-solid pb-5">
                <p className="font-semibold  ">Order ID</p>
                <p className="font-semibold  ">Transaction</p>
                <p className="font-semibold ">Price</p>
                <p className="font-semibold ">Date</p>
                <p className="pr-5 text-right font-semibold">Status</p>
              </div>
              {payments?.results?.crypto_payments?.length ? (
                payments.results.crypto_payments.map((item) => (
                  <div className="grid grid-cols-5 gap-4" key={item.id}>
                    <p className="  font-semibold ">{item.id}</p>
                    <p className="  font-semibold ">
                      {" "}
                      <a
                        target="_blank"
                        rel="noreferrer"
                        href={`https://etherscan.io/tx/${item.tx_hash}`}
                        className=" truncate"
                      >
                        {item.tx_hash}
                      </a>
                    </p>
                    <p className="  font-semibold ">{`${
                      item.quote.crypto.total_price_in_crypto |
                      item.quote?.fiat?.total_price_in_fiat
                    } ${item.quote.crypto_currency}`}</p>
                    <p className="  font-semibold ">
                      {" "}
                      {new Date(
                        Number(item.payment_ts) * 1000
                      ).toLocaleString()}
                    </p>
                    <p
                      className={cn(
                        "  pr-5 text-right font-semibold",
                        item.status === 2
                          ? " text-success"
                          : item.status === 1
                            ? "text-info"
                            : " text-danger"
                      )}
                    >
                      {paymentStatus[item.status]}
                    </p>
                  </div>
                ))
              ) : (
                <h4 className=" w-full py-10 text-center">
                  There are no transactions yet
                </h4>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentsPage;
