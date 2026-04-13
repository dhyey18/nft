import type {
  ApiResponse,
  CandidateInfoResponse,
  EmailVerificationRequest,
  SetUserEmailRequest,
} from "@/types/api";
import { http, skepticHttp } from "../http";

export const userApi = {
  getCandidate: () =>
    http.get<ApiResponse<CandidateInfoResponse>>({
      url: "/get-candidate-info",
    }),
  setEmail: (data: SetUserEmailRequest) =>
    http.post<void, SetUserEmailRequest>({
      url: "/set-email",
      data,
    }),
  verifyEmail: (data: EmailVerificationRequest) =>
    skepticHttp.post<void, EmailVerificationRequest>({
      url: "/identity/self",
      data,
    }),
};
