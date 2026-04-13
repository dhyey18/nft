import type { GetQuoteResponse, TransferTokenRequest } from "@/types/api";
import { createContext } from "react";

export interface IServiceReducerState {}

export interface IServiceFunctions {
  requestBuy: () => void;
  payWithCrypto: (quote: GetQuoteResponse) => Promise<string>;
  getBalance: () => Promise<string>;
  transferToken: (request: TransferTokenRequest) => Promise<string>;
}
export interface IServiceState {}

export type ServiceAction = {
  type: "SET_LOGIN_STATE";
};

export type IServiceContextState = IServiceReducerState & IServiceState;
export type ServiceContextType = IServiceContextState & IServiceFunctions;

export const initialReducer: IServiceReducerState = {};

export const initialState: IServiceState = {};

const initialFunctions: IServiceFunctions = {
  requestBuy() {
    return Promise.reject(new Error("not implemented"));
  },
  payWithCrypto() {
    return Promise.reject(new Error("not implemented"));
  },
  getBalance() {
    return Promise.reject(new Error("not implemented"));
  },
  transferToken() {
    return Promise.reject(new Error("not implemented"));
  },
};

export const initialContextState: ServiceContextType = {
  ...initialReducer,
  ...initialState,
  ...initialFunctions,
};

const ServiceContext = createContext(initialContextState);
ServiceContext.displayName = "ServiceContext";

export { ServiceContext };
