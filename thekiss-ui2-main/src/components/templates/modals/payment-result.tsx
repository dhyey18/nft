import PaymentFailed from "@/assets/svg/payment-failed";
// import PaymentSuccess from "@/assets/svg/payment-success";
// import PaymentSuccessNft from "@/assets/svg/payment-success-nft";
import { useUI } from "@/services/managed-ui";
import NftCard from "./nftCard";

interface Props {}

type Args = ["success" | "failed"];

const Items = {
  success: {
    title: "Thank You",
    miniTitle: "Your order is processing.",
    desc: "We appreciate your business and will notify you once it's complete.",
    Illu: <NftCard />,
  },
  failed: {
    title: "Order failed",
    miniTitle: "Your order was not successfull.",
    desc: "We regret to inform you that your recent purchase attempt was unsuccessful. Please verify your payment details and try again.",
    Illu: PaymentFailed,
  },
} as const;

const PaymentResult: React.FC<Props> = () => {
  const { modalView } = useUI();
  const args = modalView.args as Args;
  const result = args[0];
  const Item = Items[result];
  if (result)
    return (
      <div className="py-8">
        <div className="flex w-full justify-center py-6">
          {Item.title === "Thank You" ? (
            Item.Illu
          ) : (
            <Item.Illu className="h-auto w-36 md:w-80" />
          )}
        </div>
        <div className=" mt-10  hidden flex-col items-center md:flex">
          <h1 className="max-w-3xl text-center text-txt">{Item.title}</h1>
          <h2 className="mt-4 text-center text-txt">{Item.miniTitle}</h2>
          {/* <p className="mt-12 max-w-5xl text-center text-txt md:p-big">
            {Item.desc}
          </p> */}
        </div>
        <div className="mt-4 flex  flex-col items-center  md:hidden">
          <h3 className="max-w-3xl text-center text-txt">{Item.title}</h3>
          <p className="mt-6 text-center text-txt p-big">{Item.miniTitle}</p>
          {/* <p className="mt-8 max-w-5xl text-center text-txt md:p-big">
            {Item.desc}
          </p> */}
        </div>
      </div>
    );
  else return <div></div>;
};

export default PaymentResult;
