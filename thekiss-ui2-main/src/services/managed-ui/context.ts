import { ModalContentProps } from "@/components/ui/modal";
import { createContext } from "react";

export type AUTH_MODAL_VIEWS =
  | "LOGIN_VIEW"
  | "AUTH_ACTION_VIEW"
  | "SIGN_UP_VIEW"
  | "BACKUP_SHARE"
  | "VIEW_BACK_CODES"
  | "GREETING_VIEW"
  | "SIGN_MSG"
  | "VERIFY_EMAIL";

export type MODAL_VIEWS =
  | "BUY_PROCESS_VIEW"
  | "PAYMENT_RESULT"
  | "NOT_ENOUGH_ETH"
  | "DEDICATION_VIEW"
  | "TRANSFER_NFT"
  | "DOWNLOAD_NFT"
  | AUTH_MODAL_VIEWS;
export type ModalProps = ModalContentProps & {
  onModalClose?: () => void;
};
export interface IManagedUIReducerState {
  displayModal: boolean;
  modalView: {
    name: MODAL_VIEWS;
    props: ModalProps;
    args: unknown[];
    onModalClose?: () => void;
  };
}
export interface IManagedUIFunctions {
  openModal: () => void;
  closeModal: () => void;

  setModalView: (
    view: MODAL_VIEWS,
    props?: ModalProps,
    ...args: unknown[]
  ) => void;
}
export interface IManagedUIState {}

export type ManagedUIAction =
  | {
      type: "OPEN_MODAL";
    }
  | {
      type: "CLOSE_MODAL";
    }
  | {
      type: "SET_MODAL_VIEW";
      view: MODAL_VIEWS;
      props: ModalContentProps;
      args: unknown[];
      onModalClose?: () => void;
    };

export type IManagedUIContextState = IManagedUIReducerState & IManagedUIState;
export type ManagedUIContextType = IManagedUIContextState & IManagedUIFunctions;

export const initialReducer: IManagedUIReducerState = {
  displayModal: false,
  modalView: {
    props: { cancelable: true },
    name: "LOGIN_VIEW",
    args: [],
  },
};

export const initialState: IManagedUIState = {};

const initialFunctions: IManagedUIFunctions = {
  closeModal() {
    return Promise.reject(new Error("not implemented"));
  },
  openModal() {
    return Promise.reject(new Error("not implemented"));
  },
  setModalView() {
    return Promise.reject(new Error("not implemented"));
  },
};

export const initialContextState: ManagedUIContextType = {
  ...initialReducer,
  ...initialState,
  ...initialFunctions,
};

const ManagedUIContext = createContext(initialContextState);
ManagedUIContext.displayName = "ManagedUIContext";

export { ManagedUIContext };
