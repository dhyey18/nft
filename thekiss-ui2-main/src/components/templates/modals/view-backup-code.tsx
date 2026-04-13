import { useUI } from "@/services/managed-ui";
import { Button } from "@/components/ui/button";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { toast } from "react-toastify";
import CopyIcon from "@/assets/svg/copy";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
// import BuyButton from "@/components/modules/buy-button";

interface Props {}
type Args = string[];

const ViewBackupCode: React.FC<Props> = () => {
  const { closeModal, modalView } = useUI();
  const [isBlur, setIsBlur] = useState(true);
  const [isChecked, setIsChecked] = useState(false);
  const args = modalView.args as Args;
  const text = args[0];
  const words = text.split(" ");

  // const downloadCodes = () => {
  //   const element = document.createElement("a");
  //   element.setAttribute(
  //     "href",
  //     "data:text/plain;charset=utf-8," + encodeURIComponent(text)
  //   );
  //   element.setAttribute("download", "thekiss-recovery-codes.txt");
  //   element.style.display = "none";
  //   document.body.appendChild(element);
  //   element.click();
  //   document.body.removeChild(element);
  // };

  return (
    <div className="mx-auto w-full max-w-xl  overflow-hidden px-1 pb-4 pt-4">
      <h3 className=" text-white">Guard Your Access: Recovery Keys</h3>
      {/* <p className="mt-4 text-txt">
        Congratulations on completing the sign-up process! Your access to your
        wallet is crucial, and we want to ensure you have a failsafe in place.
        Below are your unique recovery words – a key to regain access in case of
        any unforeseen circumstances.
      </p> */}
      <div className=" my-6  overflow-hidden">
        <div className="group relative overflow-hidden rounded-lg  border border-grey-4 px-6">
          {isBlur ? (
            <div className="absolute inset-0 z-20 h-full w-full rounded-lg bg-black/40 backdrop-blur-md"></div>
          ) : null}
          <div className="absolute right-0 top-0 flex justify-end  p-2  ">
            <CopyToClipboard
              text={text}
              // onCopy={copyLink}
              onCopy={() => {
                toast("Recovery codes copied!", {
                  type: "success",
                });
              }}
            >
              <CopyIcon className="h-5 w-5 cursor-pointer text-txt text-opacity-80 transition-colors duration-200 hover:text-opacity-100" />
            </CopyToClipboard>
          </div>
          <pre className="mx-auto mt-4 max-w-lg py-6">
            <code className="overflow flex flex-wrap items-center justify-center space-x-1">
              {words.map((m, idx) => (
                <span
                  key={idx}
                  className="my-1 flex-shrink-0 whitespace-nowrap rounded-md  bg-background-1 px-3 py-1 text-sm  font-light text-primary"
                >
                  {m}
                </span>
              ))}
            </code>
          </pre>
        </div>
      </div>
      <div className="flex w-full justify-end">
        <Button
          onClick={() => {
            setIsBlur(!isBlur);
          }}
          className=" !h-10 !text-base"
          variant={"outline"}
          align={"stretch"}
        >
          {isBlur ? "Show Keys" : "Hide Keys"}
        </Button>
      </div>

      <h6 className="mt-3 text-sm font-bold">
        Save these recovery keys securely:
      </h6>
      <ul className="mt-1 list-disc space-y-1 text-sm text-txt">
        <li className="list-inside  ">
          Your recovery keys are the ultimate backup for your wallet.
        </li>
        <li className="list-inside  ">
          Store them offline in a safe location, like a physical vault or a
          secure digital backup.
        </li>
        <li className="list-inside  ">
          Never share these recovery keys with anyone; they are for your eyes
          only.
        </li>
      </ul>
      <h6 className="mt-3 text-sm font-bold">
        What if you lose your recovery keys?
      </h6>
      <ul className="mt-1 list-disc space-y-1 text-sm text-txt">
        <li className="list-inside  ">
          Losing these words means losing access to your wallet.
        </li>
        <li className="list-inside  ">
          Losing access to your wallet means that you are not able to transfer
          or sell your NFTs
        </li>
        <li className="list-inside  ">
          No one, including our support team, can recover them for you.
        </li>
        <li className="list-inside  ">
          Treat these recovery words like your financial lifeline.
        </li>
      </ul>

      <div className="mt-6 w-full">
        <Checkbox
          label={
            <span className="align-top text-sm leading-none">
              I understand that Belvedere is not storing the recovery key for me
              and if I loose this key Belvedere is not assuming liability
            </span>
          }
          id="agreement"
          checked={isChecked}
          onCheckedChange={() => setIsChecked(!isChecked)}
        />
      </div>

      <div className="mx-auto mt-8  grid w-full grid-cols-1 justify-center gap-4">
        {/* <Button
          onClick={() => {
            closeModal();
          }}
          variant={"outline"}
          align={"stretch"}
        >
          Close
        </Button> */}

        <Button disabled={!isChecked} align={"stretch"} onClick={closeModal}>
          Confirm
        </Button>
      </div>
    </div>
  );
};

export default ViewBackupCode;
