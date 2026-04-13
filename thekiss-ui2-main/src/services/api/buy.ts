import {
  GetQuoteResponse,
  GetServerNowResponse,
  PaymentHashRequest,
  PaymentIdRequest,
  PaymentIdResponse,
} from "@/types/api/buy";
import { http } from "../http";
import { useRequestImmutable } from "./use-request";
import { ApiResponse } from "@/types/api";
import { useMemo } from "react";

export const buyApi = {
  quote: (nr_drops: number) =>
    http.get<ApiResponse<GetQuoteResponse>, { nr_drops: number }>({
      url: "/payment/quote",
      params: { nr_drops },
    }),
  now: () =>
    http.get<ApiResponse<GetServerNowResponse>>({
      url: "/now",
    }),
  setPaymentId: (data: PaymentIdRequest) =>
    http.post<ApiResponse<PaymentIdResponse>, PaymentIdRequest>({
      url: "/payment/pay-fiat",
      data,
    }),
  setPaymentTxHash: (data: PaymentHashRequest) =>
    http.post<ApiResponse<void>, PaymentHashRequest>({
      url: "/payment/submit-crypto-tx",
      data,
    }),
};

export const useQuote = (
  nr_drops: number,
  keepPreviousData: boolean = false
) => {
  const { data, isValidating, isLoading, mutate } = useRequestImmutable(
    nr_drops ? buyApi.quote(nr_drops) : null,
    {
      revalidateOnMount: true,
      keepPreviousData,
    }
  );
  const q = !isValidating ? data ?? null : null;
  // const { data: dNow } = useRequestImmutable(
  //   q ? buyApi.now() : null,
  //   {
  //     revalidateOnMount: true,
  //     keepPreviousData:
  //   }
  // );

  // const serverNow = dNow?.results.now;
  const now = useMemo(() => (q ? new Date().getTime() / 1000.0 : null), [q]);

  return {
    now,
    isValidating,
    data: data?.results,
    mutate,
    isLoading,
  };
};
