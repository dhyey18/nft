/* eslint-disable @typescript-eslint/no-explicit-any */
import { GateMethodRequest, GateRequest, RequestMeta } from "@/types/api";
import { SKEPTIC_TOKEN } from "@/utils/cookies";
// import { secureStorage } from "./secure-storage";
import queryString from "query-string";
import { Configs } from "./configs";

function isEmpty(value: any) {
  const type = typeof value;
  if ((value !== null && type === "object") || type === "function") {
    const properties = Object.keys(value);
    return properties.length === 0;
  } else if (type === "string" && value.trim().length === 0) {
    return true;
  }
  return !value;
}

function objectToFormData(obj: any, fd?: FormData) {
  const formData = fd || new FormData();

  const isUndefined = (value: any) => value === undefined;
  const isObject = (value: any) => value === Object(value);
  const isBlob = (value: any) => {
    return (
      value != null &&
      typeof value.size === "number" &&
      typeof value.type === "string" &&
      typeof value.slice === "function"
    );
  };
  const isFile = (value: any) => {
    return (
      isBlob(value) &&
      typeof value.lastModified === "number" &&
      typeof value.name === "string"
    );
  };
  const isDate = (value: any) => value instanceof Date;

  if (isUndefined(obj) || !isObject(obj)) {
    return formData;
  }

  Object.keys(obj).forEach((key) => {
    const value = obj[key];
    if (value === "SKIP_FIELD") {
      return;
    }
    if (Array.isArray(value)) {
      value.forEach((entry) => {
        formData.append(key, entry);
      });
    } else if (
      isObject(value) &&
      !isEmpty(value) &&
      !isFile(value) &&
      !isDate(value)
    ) {
      objectToFormData(value, formData);
    } else {
      formData.append(key, value);
    }
  });

  return formData;
}

class HttpService {
  private onAuthFailedCb: null | (() => void);
  baseUrl: string;
  //   private refreshTokenPromise: Promise<string> | null;
  constructor(l: string) {
    this.onAuthFailedCb = null;
    this.baseUrl = l;
    // this.refreshTokenPromise = null;
  }
  //   private reGetToken = async (refreshToken: string) => {
  //     return refreshToken;
  // const res = await authApi.refresh({ refreshToken }).fetch();
  // const token = res.result.accessToken || "";
  // secureStorage.accessToken = token;
  // return token;
  //   };

  onAuthFailed = (cb: null | (() => void)) => {
    this.onAuthFailedCb = cb;
  };

  fetcher = async (key: string | any[]): Promise<any> => {
    let url: string = typeof key === "string" ? key : "";
    let op: RequestInit = {};
    if (key instanceof Array) {
      url = key[0];
      if (key.length > 1) {
        op = { ...key[1] };
      }
    }
    const isExternal = url.startsWith("http:") || url.startsWith("https:");
    const token = sessionStorage.getItem(SKEPTIC_TOKEN);
    if (token) {
      if (op.headers instanceof Headers) {
        if (op.headers.get("X-Skeptic-Token"))
          op.headers.set("X-Skeptic-Token", token);
        else op.headers.append("X-Skeptic-Token", token);
      } else if (op.headers instanceof Array) {
        const idx = op.headers.findIndex((f) => f[0] === "X-Skeptic-Token");
        if (idx > -1) {
          op.headers[idx][1] = token;
        } else op.headers.push(["X-Skeptic-Token", token]);
      } else {
        if (!op.headers) op.headers = {};
        op.headers["X-Skeptic-Token"] = token;
      }
    }
    try {
      const res = await fetch(isExternal ? url : this.baseUrl + url, op);
      if (!res.ok) {
        const d = await res.json();
        if (res.status === 500 || res.status === 400) {
          return Promise.reject({
            error: {
              code: res.status,
              message: d,
            },
            api: true,
          });
        } else if (
          res.status === 401 ||
          res.status === 402 ||
          res.status === 403
        ) {
          //TODO Handle Remove Cookies
          //   const refreshToken = await secureStorage.getRefreshToken();
          //   if (refreshToken) {
          //     if (!this.refreshTokenPromise) {
          //       this.refreshTokenPromise = this.reGetToken(refreshToken);
          //     }
          //     try {
          //       const accessToken = await this.refreshTokenPromise;
          //       secureStorage.accessToken = accessToken;
          //       return this.fetcher(key);
          //     } catch (err: any) {
          //       //     if (err.error.code === 403 || err.error.code === 401) {
          //       // deleteCookie(COOKIE_ACCESS_TOKEN_KEY);
          //       //     }
          //       //     return Promise.reject(err.error.details ? err.error.details : err);
          //       //   } finally {
          //       //     refreshTokenPromise = null;
          //       //     callback?.();
          //     }
          //   }
          this.onAuthFailedCb?.();
          return Promise.reject({ ...d, unAuthorized: true });
        }

        return Promise.reject({
          error: {
            code: res.status,
            message: d.message,
          },
        });
      }
      return await res.json();
    } catch (e: any) {
      return Promise.reject({
        request: true,
        error: {
          code: 0,
          message: e?.error?.message || e?.message || e?.error || e.type || e,
          details: "", // error.request.statusText,
        },
      });
    }
  };

  request = <R, D = never, P = never>({
    url,
    params,
    data,
    op = {},
    isFile = false,
    f = this.fetcher,
  }: GateRequest<D, P>): RequestMeta<R> => {
    const { headers, ...restOp } = op;
    const controller = new AbortController();
    const { signal } = controller;
    let body: BodyInit | undefined = undefined;
    if (data) {
      if (isFile) {
        const fd = new FormData();
        objectToFormData(data, fd);
        body = fd;
      } else body = JSON.stringify(data);
    }
    const interalHeaders: Record<string, string> = {
      Accept: "application/json",
    };
    interalHeaders["Content-Type"] = isFile
      ? "multipart/form-data"
      : "application/json";

    const options: RequestInit = {
      body,
      headers: new Headers({
        ...interalHeaders,
        ...headers,
      }),
      signal,
      ...restOp,
    };

    const pStr = params
      ? queryString.stringify(params, {
          skipNull: true,
        })
      : "";
    const urlWithParams = url + (pStr ? "?" + pStr : "");
    // console.log(urlWithParams);
    const key: [string, RequestInit] = [urlWithParams, options];

    return {
      cancel: () => controller.abort(),
      key,
      fetch: () => f(key),
      fetcher: f,
      controller,
    };
  };
  get = <R = never, P = never>(req: GateMethodRequest<never, P>) =>
    this.request<R, never, P>({
      ...req,
      op: { ...req.op, method: "GET" },
    });
  post = <R = never, D = never, P = never>(req: GateMethodRequest<D, P>) =>
    this.request<R, D, P>({
      ...req,
      op: { ...req.op, method: "POST" },
    });
  put = <R = never, D = never, P = never>(req: GateMethodRequest<D, P>) =>
    this.request<R, D, P>({
      ...req,
      op: { ...req.op, method: "PUT" },
    });
  del = <R = never, D = never, P = never>(req: GateMethodRequest<D, P>) =>
    this.request<R, D, P>({
      ...req,
      op: { ...req.op, method: "DELETE" },
    });
  file = <R = never, D = never, P = never>(req: GateMethodRequest<D, P>) =>
    this.request<R, D, P>({
      ...req,
      op: { ...req.op, method: "POST" },
      isFile: true,
    });
}

const http = new HttpService(Configs.get("servicesURL"));
const skepticHttp = new HttpService(Configs.get("skepticServicesURL"));

export { http, skepticHttp };
