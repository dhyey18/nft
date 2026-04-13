import { useUI } from "@/services/managed-ui";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { useUser } from "@/services/user";
import { Link } from "react-router-dom";
// import BuyButton from "@/components/modules/buy-button";

interface Props {}

const GreetingView: React.FC<Props> = () => {
  const { setModalView, openModal } = useUI();
  const [isChecked, setIsChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    wallet: { generateRecoveryCodes },
  } = useUser();
  return (
    <div className="mx-auto w-full max-w-xl  overflow-hidden px-1 pb-4 pt-4">
      <h3 className=" text-white">
        Congratulations on completing the sign-up process!
      </h3>
      <p className="mt-4 text-txt">
        Your wallet is now created and you are ready to buy your NFTs. Since
        your access to your wallet is crucial, and we want to ensure that you
        have a failsafe in place please store the recovery key which is shown to
        you in the next window. This recovery key is your unique key to regain
        access in case of any unforeseen circumstances. For more infos about the
        recovery key look in our <Link to="/c/faq">{`FAQ's`}</Link>.
      </p>
      <div className="mt-6 w-full">
        <Checkbox
          label={
            <span className="align-top text-sm leading-none">
              I have read the FAQ and understand that its crucial to store the
              recovery key
            </span>
          }
          id="agreement"
          checked={isChecked}
          onCheckedChange={() => setIsChecked(!isChecked)}
        />
      </div>

      <div className="mx-auto mt-8  grid w-full grid-cols-1 justify-center gap-4">
        <Button
          loading={isLoading}
          disabled={!isChecked}
          align={"stretch"}
          onClick={async () => {
            setIsLoading(true);
            const keys = await generateRecoveryCodes();
            setModalView("VIEW_BACK_CODES", { cancelable: false }, keys);
            openModal();
            setIsLoading(false);
          }}
        >
          Next
        </Button>
      </div>
    </div>
  );
};

export default GreetingView;
