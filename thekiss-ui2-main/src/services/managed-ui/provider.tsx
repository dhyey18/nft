import React, { FC, useCallback, useMemo } from "react";
import {
  type IManagedUIReducerState,
  type ManagedUIAction,
  type MODAL_VIEWS,
  type ModalProps,
  initialReducer,
  ManagedUIContext,
  ManagedUIContextType,
} from "./context";

function uiReducer(
  state: IManagedUIReducerState,
  action: ManagedUIAction
): IManagedUIReducerState {
  switch (action.type) {
    case "OPEN_MODAL": {
      return {
        ...state,
        displayModal: true,
      };
    }
    case "CLOSE_MODAL": {
      state.modalView.onModalClose?.();
      return {
        ...state,
        displayModal: false,
        modalView: { ...state.modalView, onModalClose: undefined },
      };
    }
    case "SET_MODAL_VIEW": {
      return {
        ...state,
        modalView: {
          name: action.view,
          props: action.props,
          args: action.args,
          onModalClose: action.onModalClose,
        },
      };
    }
  }
}

interface Props {
  children: React.ReactNode;
}

export const ManagedUIProvider: FC<Props> = ({ children }) => {
  const [state, dispatch] = React.useReducer(uiReducer, initialReducer);

  const openModal = useCallback(() => dispatch({ type: "OPEN_MODAL" }), []);
  const closeModal = useCallback(() => dispatch({ type: "CLOSE_MODAL" }), []);

  const setModalView = useCallback(
    (
      view: MODAL_VIEWS,
      { onModalClose, ...props }: ModalProps = { cancelable: true },
      ...args: unknown[]
    ) =>
      dispatch({
        type: "SET_MODAL_VIEW",
        view,
        props,
        args,
        onModalClose,
      }),
    []
  );

  const value = useMemo<ManagedUIContextType>(
    () => ({
      ...state,
      openModal,
      closeModal,
      setModalView,
    }),
    [state, openModal, closeModal, setModalView]
  );

  return (
    <ManagedUIContext.Provider value={value}>
      {children}
    </ManagedUIContext.Provider>
  );
};
