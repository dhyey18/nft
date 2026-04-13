import { Modal, ModalContent } from "@/components/ui/modal";
import { useUI } from "@/services/managed-ui";
import LoginView from "../modals/login-view";
import BackupShare from "../modals/backup-share";
import ViewBackupCode from "../modals/view-backup-code";
import SignMsg from "../modals/sign-msg";
import BuyProcess from "../modals/buy-process";
import PaymentResult from "../modals/payment-result";
import AuthActionView from "../modals/auth-action-view";
import SignUpView from "../modals/signup-view";
import GreetingView from "../modals/greeting-view";
import NotEnoughEth from "../modals/not-enough-eth";
import DedicationView from "../modals/dedication-view";
import TransferNft from "../modals/transfer-nft";
import DownloadNft from "../modals/downloadNft";

interface Props {}

const ModalUI: React.FC<Props> = () => {
  const { displayModal, closeModal, modalView } = useUI();

  return (
    <Modal
      onOpenChange={(open) => {
        if (!open) {
          if (modalView.props.cancelable) closeModal();
        }
      }}
      open={displayModal}
    >
      <ModalContent {...modalView.props}>
        {modalView.name === "LOGIN_VIEW" ? (
          <LoginView />
        ) : modalView.name === "BACKUP_SHARE" ? (
          <BackupShare />
        ) : modalView.name === "VIEW_BACK_CODES" ? (
          <ViewBackupCode />
        ) : modalView.name === "GREETING_VIEW" ? (
          <GreetingView />
        ) : modalView.name === "SIGN_MSG" ? (
          <SignMsg />
        ) : modalView.name === "BUY_PROCESS_VIEW" ? (
          <BuyProcess />
        ) : modalView.name === "PAYMENT_RESULT" ? (
          <PaymentResult />
        ) : modalView.name === "AUTH_ACTION_VIEW" ? (
          <AuthActionView />
        ) : modalView.name === "SIGN_UP_VIEW" ? (
          <SignUpView />
        ) : modalView.name === "DEDICATION_VIEW" ? (
          <DedicationView />
        ) : modalView.name === "NOT_ENOUGH_ETH" ? (
          <NotEnoughEth />
        ) : modalView.name === "TRANSFER_NFT" ? (
          <TransferNft />
        ) : modalView.name === "DOWNLOAD_NFT" ? (
          <DownloadNft />
        ) : (
          <></>
        )}
      </ModalContent>
    </Modal>
  );
};
export default ModalUI;
