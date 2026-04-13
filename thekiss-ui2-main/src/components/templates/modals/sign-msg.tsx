import { Button } from "@/components/ui/button";
import { useUI } from "@/services/managed-ui";
import { useUser } from "@/services/user";
import { ReactNode } from "react";

interface Props {
  children?: ReactNode;
}

type Args = [string, () => Promise<void>, () => Promise<void>];

const SignMsg: React.FC<Props> = () => {
  const { modalView } = useUI();
  const {
    wallet: { loginState },
  } = useUser();
  const args = modalView.args as Args;
  const signMessage = args[0];
  // const onCancel = args[1];
  const onSign = args[2];

  return (
    <div className="mx-auto w-full max-w-lg  overflow-hidden px-1 py-14">
      <h2 className="text-center text-txt">Please sign the message:</h2>
      <p className="mt-4 text-center leading-6 tracking-wide">{signMessage}</p>
      <div className="mx-auto mt-8 flex w-full max-w-md justify-center space-x-4">
        {/* <Button variant={"outline"} align={"stretch"} onClick={onCancel}>
          Cancel
        </Button> */}
        <Button
          align={"stretch"}
          loading={loginState === "authorizing"}
          onClick={onSign}
        >
          Sign
        </Button>
      </div>
    </div>
  );
};

export default SignMsg;
