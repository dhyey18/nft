import usePayment from "@/hooks/usePayment";
import { paymentStatus } from "@/utils/shop-constants";
import Button from "../content/button";
import { Link } from "react-router-dom";
import cn from "clsx";

interface PaymentSummaryProps {}

const PaymentSummary: React.FC<PaymentSummaryProps> = () => {
  const { payments } = usePayment();

  return (
    <div className="flex h-max w-full flex-col gap-6 rounded-2xl bg-background-1 px-4 py-6 md:px-6">
      <p className="  flex items-center text-3xl font-bold text-white">
        Payment History
      </p>
      {payments?.results.fiat_payments.length ? (
        <div className=" flex w-full flex-col gap-4">
          <div className="flex w-full justify-between gap-1">
            <p className=" pl-2.5 text-sm font-semibold">Order ID</p>
            <p className=" text-sm font-semibold">Date</p>
            <p className=" pr-2.5 text-sm font-semibold">Status</p>
          </div>
          {payments?.results.fiat_payments.slice(-3).map((item) => (
            <div className="flex w-full justify-between gap-1" key={item.id}>
              <p className=" text-sm font-semibold">{item.id}</p>
              <p className=" text-sm font-semibold">
                {" "}
                {new Date(Number(item.payment_ts) * 1000).toLocaleString()}
              </p>
              <p
                className={cn(
                  " text-sm font-semibold",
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
          ))}
          {payments?.results.crypto_payments.slice(-3).map((item) => (
            <div className="flex w-full justify-between gap-1" key={item.id}>
              <p className=" text-sm font-semibold">{item.id}</p>
              <p className=" text-sm font-semibold">
                {" "}
                {new Date(Number(item.payment_ts) * 1000).toLocaleString()}
              </p>
              <p
                className={cn(
                  " text-sm font-semibold",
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
          ))}
          <Button align={"stretch"} asChild className="">
            <Link to="/payment-history">Show More Result</Link>
          </Button>
        </div>
      ) : (
        <h4 className=" w-full py-10 text-center">There is no result</h4>
      )}
    </div>
    // <div className="flex h-max w-full flex-col gap-6 rounded-2xl bg-background-1 px-4 py-6 md:px-6">
    //   <p className="  flex items-center text-3xl font-bold text-white">
    //     Payment History
    //   </p>
    //   {payments?.results.fiat_payments.length ? (
    //     <div className=" flex w-full flex-col gap-4">
    //       <div className="flex w-full justify-between gap-1">
    //         <p className=" pl-2.5 text-sm font-semibold">
    //           Order ID
    //         </p>
    //         <p className=" hidden text-sm font-semibold sm:inline-flex">
    //           Date
    //         </p>
    //         <p className=" pr-2.5 text-sm font-semibold">Status</p>
    //       </div>
    //       {payments?.results.fiat_payments.slice(-3).map((item) => (
    //         <div
    //           className="flex w-full justify-between gap-1"
    //           key={item.id}
    //         >
    //           <p className=" text-sm font-semibold">{item.id}</p>
    //           {/* <p className=" text-sm font-semibold">{`${item.quote.total_price_in_fiat} ${item.quote.fiat_currency}`}</p> */}
    //           <p className=" hidden text-sm font-semibold sm:inline-flex">
    //             {" "}
    //             {new Date(
    //               Number(item.payment_ts) * 1000
    //             ).toLocaleString()}
    //           </p>
    //           <p
    //             className={cn(
    //               " text-sm font-semibold",
    //               item.status === "2"
    //                 ? " text-success"
    //                 : item.status === "1"
    //                   ? "text-info"
    //                   : " text-danger"
    //             )}
    //           >
    //             {paymentStatus[item.status]}
    //           </p>
    //         </div>
    //       ))}
    //       <Button align={"stretch"} asChild className=" mt-5">
    //         <Link to="/payment-history">Show More Result</Link>
    //       </Button>
    //     </div>
    //   ) : (
    //     <h4 className=" w-full py-10 text-center">
    //       There is no result
    //     </h4>
    //   )}
    // </div>
  );
};

export default PaymentSummary;
