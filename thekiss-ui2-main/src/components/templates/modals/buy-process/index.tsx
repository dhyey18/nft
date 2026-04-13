import { cn } from "@/utils/cn";
import { useState } from "react";
import ChooseMethod, { type PaymentMethod } from "./choose-method";
import Summary from "./summary";
import { useUser } from "@/services/user";
import { useRequestImmutable } from "@/services/api/use-request";
import { userApi } from "@/services/api/user";
import Spinner from "@/components/ui/spinner";
// import VerifyEmail from "./verify-email";
import LockIcon from "@/assets/svg/lock";
import Checkout from "./checkout";
import { useUI } from "@/services/managed-ui";

interface Props {}

const BuyProcess: React.FC<Props> = () => {
  const {
    wallet: { loginState },
  } = useUser();
  const isConnected = loginState === "connected";
  const [method, setMethod] = useState<PaymentMethod | null>(null);
  const [NoConfirmMethod, setNoConfirmMethod] = useState<PaymentMethod | null>(
    null
  );
  const [consent, setConsent] = useState("");
  const { data, isLoading } = useRequestImmutable(
    isConnected ? userApi.getCandidate() : null
  );
  const { setModalView } = useUI();

  const needVerifyEmail =
    isConnected &&
    !isLoading &&
    // walletType === "external" &&
    !data?.results.email_verified;

  const [nrDrops, setNrDrops] = useState(1);

  const onCheckout = async (m: PaymentMethod) => {
    // consent === "agree"
    // console.log(m);
    setMethod(m);
  };

  if (isLoading)
    return (
      <div
        className={cn(
          "flex h-96 max-h-screen w-full min-w-[20rem] max-w-7xl items-center justify-center  overflow-hidden pb-8 md:min-w-[32rem]"
        )}
      >
        <Spinner variant={"primary"} />
      </div>
    );

  // if (needVerifyEmail && false) {
  //   return (
  //     <VerifyEmail
  //       onDone={async () => {
  //         await mutate();
  //       }}
  //     />
  //   );
  // }

  return (
    <div className={cn("w-full max-w-7xl overflow-hidden  pb-8")}>
      <div className="-mx-4 flex flex-wrap overflow-hidden">
        <Summary
          nrDrops={nrDrops}
          setNrDrops={setNrDrops}
          method={NoConfirmMethod}
        />
        <div className="mt-8 flex w-full flex-col items-center overflow-hidden px-4 md:mb-0  md:mt-0  md:w-1/2 md:items-end">
          <div className=" w-full max-w-md overflow-hidden pl-1 pr-1 md:max-w-[34rem]  md:pl-0 md:pr-10">
            <div className=" flex items-center space-x-2 text-txt">
              <LockIcon className="flex-shrink-0" />
              <p className="">100% secure payment</p>
            </div>
            <h2 className=" mt-4 text-txt">Payment details</h2>

            {method ? (
              <Checkout
                method={method}
                consent={consent === "agree"}
                nr_drops={nrDrops}
                needVerifyEmail={needVerifyEmail}
                onBack={() => setMethod(null)}
                onSuccess={() =>
                  setModalView(
                    "PAYMENT_RESULT",
                    {
                      size: "lg",
                      cancelable: true,
                    },
                    "success"
                  )
                }
              />
            ) : method === "crypto" ? null : (
              <ChooseMethod
                onCheckout={onCheckout}
                consent={consent}
                setConsent={setConsent}
                onChangeMethod={setNoConfirmMethod}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyProcess;
