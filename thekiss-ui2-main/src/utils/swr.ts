/* eslint-disable @typescript-eslint/no-explicit-any */
import stringify from "fast-json-stable-stringify";
import { type Middleware } from "swr";

export const serialize: Middleware = (useSWRNext) => {
  return (key, fetcher, config) => {
    if (typeof key == "function") {
      try {
        key = key();
      } catch (err) {
        // dependencies not ready
        key = "";
      }
    }

    // If key is not falsy, or not an empty array, hash it.
    let serializedKey: string = "";
    let k: any = key;
    let f: any = fetcher;
    if (typeof key == "string") {
      serializedKey = key;
    } else if (Array.isArray(key) && key.length) {
      const [req, ...rest] = key;
      if (req.key && req.fetch) {
        k = req.key;
        serializedKey = stringify([k, ...rest]);
        f = req.fetcher;
      } else {
        serializedKey = stringify(key);
      }
    } else if (key) {
      if ((key as any).key && (key as any).fetch) {
        k = (key as any).key;
        serializedKey = stringify(k);
        f = (key as any).fetcher;
      } else {
        serializedKey = stringify(key);
      }
    }

    // Pass the serialized key, and unserialize it in fetcher.
    return useSWRNext(
      serializedKey,
      f && k
        ? async () => {
            return await f(k);
          }
        : f,
      config
    );
  };
};
