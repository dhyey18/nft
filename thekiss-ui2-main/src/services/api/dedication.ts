import type {
  ApiResponse,
  DedicationDetailResponse,
  DedicationReferenceResponse,
  DedicationResponse,
  DedicationSettings,
  DedicationSettingsRequest,
  SetDedicationRequest,
} from "@/types/api";
import { http } from "../http";

export const dedicationApi = {
  randoms: () =>
    http.get<ApiResponse<DedicationResponse>>({ url: "/dedications/random/1" }),
  getSettings: () =>
    http.get<ApiResponse<DedicationSettings>>({ url: "/dedications/settings" }),
  setSettings: (data: DedicationSettingsRequest) =>
    http.post<ApiResponse<DedicationSettings>, DedicationSettingsRequest>({
      url: "/dedications/settings",
      data,
    }),
  getDetails: (tokenID: string | number) =>
    http.get<ApiResponse<DedicationDetailResponse>>({
      url: `/tokens/dedication/${tokenID}`,
    }),
  setDetails: (tokenID: string | number, data: SetDedicationRequest) =>
    http.post<ApiResponse<DedicationDetailResponse>, SetDedicationRequest>({
      url: `/tokens/dedication/${tokenID}`,
      data,
    }),

  getDedicationByReference: (reference: string) =>
    http.get<ApiResponse<DedicationReferenceResponse>>({
      url: `/dedications/${reference}`,
    }),
};
