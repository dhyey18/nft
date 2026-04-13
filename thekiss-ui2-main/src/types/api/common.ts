import type { Fetcher, Key, SWRConfiguration } from "swr";

/* eslint-disable @typescript-eslint/no-explicit-any */
export interface GateRequest<D, P> {
  url: string;
  data?: D;
  params?: P;
  isFile?: boolean;
  op?: RequestInit;
  f?: (key: string | any[], token?: string) => Promise<any>;
}

export type GateMethodRequest<D, P> = Omit<
  GateRequest<D, P>,
  "method" | "isFile"
>;

export interface RequestMeta<T> {
  controller: AbortController;
  cancel: (message?: string | undefined) => void;
  fetch: () => Promise<T>;
  key: [string, RequestInit];
  fetcher: (key: string | any[]) => Promise<any>;
}

export type ErrorMeta = {
  code: number;
  message: string;
};

export type ApiResponse<T = unknown> = {
  results: T;
  ok: boolean;
};
export type ErrorResponse = {
  error: ErrorMeta;
  unAuthorized: boolean;
  api: boolean;
  request?: boolean;
  canceled?: boolean;
};

type Args<R> = RequestMeta<R> | null | undefined | false;
type K<R> = Args<R> | (() => Args<R>);
export type ReqKey<R> = K<R> | [K<R>, ...Key[]] | [];

export type ReqMetaSWRConfig<R> =
  | SWRConfiguration<R, ErrorResponse, Fetcher<R, ReqKey<R>>>
  | undefined;
