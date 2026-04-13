import { useUser } from "@/services/user";
import { useEffect } from "react";
import { cn } from "@/utils/cn";
import { useUI } from "@/services/managed-ui";

import DedicationForm from "../profile/dedicationForm";

interface Props {
  fromPage?: boolean;
}
type Args = [number];
const DedicationView: React.FC<Props> = () => {
  const {
    wallet: { loginState },
  } = useUser();
  const { closeModal, modalView } = useUI();
  const args = modalView.args as Args;
  const id = args[0];
  const isConnected = loginState === "connected";

  useEffect(() => {
    if (!isConnected) {
      closeModal();
    }
  }, [isConnected]);

  return (
    <div className={cn("mx-auto w-full max-w-[1045px]  overflow-hidden pb-20")}>
      <DedicationForm tokenID={id} />
    </div>
  );
};

export default DedicationView;
