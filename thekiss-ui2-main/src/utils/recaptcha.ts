import { Configs } from "@/services/configs";

/* eslint-disable @typescript-eslint/no-explicit-any */
export const withRecaptcha =
  <T>(action: string, cb: (token: string, ...args: any[]) => Promise<T>) =>
  (...args: any[]) =>
    new Promise<T>((resolve, reject) => {
      window.grecaptcha.enterprise.ready(() => {
        window.grecaptcha.enterprise
          .execute(Configs.get("rcSiteKey"), {
            action,
          })
          .then((token: string) => {
            cb(token, ...args)
              .then(resolve)
              .catch(reject);
          })
          .catch((err: any) => {
            reject(err);
          });
      });
    });
