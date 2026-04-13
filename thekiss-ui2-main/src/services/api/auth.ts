import type {
  AuthRequest,
  SendVerificationCodeData,
  SendVerificationCodeResponse,
  VerifyVerificationCodeData,
} from "@/types/api";
import { skepticHttp } from "../http";

export const authApi = {
  verify: (data: AuthRequest) =>
    skepticHttp.post<string, AuthRequest>({
      url: "/auth/wallet",
      data,
    }),
  sendVerificationCode: (data: SendVerificationCodeData) =>
    skepticHttp.post<SendVerificationCodeResponse, SendVerificationCodeData>({
      url: "/kyc/email/send-verification-code",
      data,
    }),

  verifyVerificationCode: (data: VerifyVerificationCodeData) =>
    skepticHttp.post<void, VerifyVerificationCodeData>({
      url: "/kyc/email/verify-verification-code",
      data,
    }),
};
