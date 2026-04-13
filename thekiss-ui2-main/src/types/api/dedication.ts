import { TokenURIData } from ".";

export type DedicationResult = {
  to_whom: string;
  message: string;
};
export type DedicationResponse = DedicationResult[];

export type DedicationSettings = {
  profileInfo: {
    title?: string;
    first_name?: string;
    middle_name?: string;
    last_name?: string;
    include_in_searches: boolean;
  };
};

export type DedicationSettingsRequest = {
  title?: string;
  first_name?: string;
  middle_name?: string;
  last_name?: string;
  include_in_searches: boolean;
};

export type DedicationDetailRequest = {
  email: string;
  from: string;
  to: string;
  is_public: boolean;
  message: string;
};

export type DedicationDetailResponse = {
  dedication: {
    from: string;
    to: string;
    message: string;
    email: string;
    reference: string;
    is_public: boolean;
  };
};

export type SetDedicationRequest = {
  email: string;
  from: string;
  to: string;
  is_public: boolean;
  message: string;
  rc_token: string;
};

// export type DedicationRequest = {
//   title: string;
//   firstName: string;
//   lastName: string;
//   middleName: string;
//   message: string;
//   show: boolean;
// };

export type DedicationRequest = {
  email: string;
  from: string;
  to: string;
  is_public: boolean;
  message: string;
  title: string;
  first_name: string;
  last_name: string;
  middle_name: string;
  include_in_searches: boolean;
};

export interface DedicationReferenceResponse {
  dedication: {
    from: string;
    to: string;
    message: string;
    email: string;
    reference: string;
    is_public: boolean;
    tokenInfo: {
      owner: string;
      tokenId: string;
      tokenURI: string;
      tokenURIData: TokenURIData;
    };
  };
}
