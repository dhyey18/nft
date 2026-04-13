import { ErrorResponse, ReqKey, ReqMetaSWRConfig } from "@/types/api";

import useSWR from "swr";
import useSWRImmutable from "swr/immutable";

export function useRequest<R = unknown>(
  meta: ReqKey<R>,
  config?: ReqMetaSWRConfig<R>
) {
  const res = useSWR<R, ErrorResponse>(meta, config);
  return res;
}

export function useRequestImmutable<R = unknown>(
  meta: ReqKey<R>,
  config?: ReqMetaSWRConfig<R>
) {
  return useSWRImmutable<R, ErrorResponse>(meta, config);
}
