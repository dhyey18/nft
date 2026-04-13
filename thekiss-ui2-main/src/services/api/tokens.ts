import type {
  IdentifyBalanceRequest,
  IdentifyBalanceResponse,
  TicketVoucherResponse,
  TokenInfoResponse,
  TokensOrdinalsResponse,
} from "@/types/api";
import { skepticHttp, http } from "../http";

export const tokensApi = {
  identify: (data: IdentifyBalanceRequest) =>
    skepticHttp.post<IdentifyBalanceResponse, IdentifyBalanceRequest>({
      url: "/identity/balances",
      data,
    }),

  ordinals: (tokens: string) =>
    http.get<TokensOrdinalsResponse, never>({
      url: `/tokens/ordinals/${tokens}`,
    }),

  tokenInfo: (token: string | number) =>
    http.get<TokenInfoResponse, never>({
      url: `/tokens/info/${token}`,
    }),

  getRedemption: () =>
    http.get<TicketVoucherResponse, never>({
      url: "/ticket/my-code",
    }),
};
