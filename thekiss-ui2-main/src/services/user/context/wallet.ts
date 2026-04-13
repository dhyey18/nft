import type { LoginProps, LoginState, WalletType } from "@/types/w3a";
import { type TorusAggregateLoginResponse } from "@toruslabs/customauth";
import { createContext } from "react";
import type Web3 from "web3";

export interface IWalletReducerState {
  account: string | null;
  walletType: WalletType;
  loginState: LoginState;
}

export interface IWalletFunctions {
  login: (params: LoginProps) => Promise<boolean>;
  loginExternal: () => void;
  logout: () => void;
  authorize: (msg: string) => Promise<void>;

  generateRecoveryCodes: () => Promise<unknown>;
  dangerouslyResetAccount: () => Promise<void>;
}
export interface IWalletState {
  userInfo: TorusAggregateLoginResponse["userInfo"][0] | null;
  web3: Web3 | null;
}

export type WalletAction =
  | {
      type: "SET_LOGIN_STATE";
      palyload: LoginState;
    }
  | {
      type: "SET_WALLET_TYPE";
      palyload: WalletType;
    }
  | {
      type: "SET_ACCOUNT";
      palyload: string | null;
    };
export type IWalletContextState = IWalletReducerState & IWalletState;
export type WalletContextType = IWalletContextState & IWalletFunctions;

export const initialReducer: IWalletReducerState = {
  account: null,
  loginState: "not-ready",
  walletType: "social",
};

export const initialState: IWalletState = {
  userInfo: null,
  web3: null,
};

const initialFunctions: IWalletFunctions = {
  login() {
    return Promise.reject(new Error("not implemented"));
  },
  loginExternal() {
    return Promise.reject(new Error("not implemented"));
  },
  logout() {
    return Promise.reject(new Error("not implemented"));
  },
  authorize() {
    return Promise.reject(new Error("not implemented"));
  },
  generateRecoveryCodes() {
    return Promise.reject(new Error("not implemented"));
  },
  dangerouslyResetAccount() {
    return Promise.reject(new Error("not implemented"));
  },
};

export const initialContextState: WalletContextType = {
  ...initialReducer,
  ...initialState,
  ...initialFunctions,
};

const WalletContext = createContext(initialContextState);
WalletContext.displayName = "WalletContext";

export { WalletContext };
