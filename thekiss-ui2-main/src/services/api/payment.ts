import type { ApiResponse } from "@/types/api";
import { http } from "../http";
import { IPaymentHistoryInput } from "@/types/api/payment";

export const paymentApi = {
  getHistory: () =>
    http.get<ApiResponse<IPaymentHistoryInput>>({
      url: "/payment/history",
    }),
};
