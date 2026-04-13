export type CandidateInfoResponse = {
  email_verified?: boolean;
  email?: string;
  desired_nr_drops?: number;
  referral_code?: string;
};
export type SetUserEmailRequest = {
  email: string;
};

export type EmailVerificationRequest = {
  rc_token: string;
  identity: {
    email: string;
    email_verified: boolean;
    project_settings: {
      email_marketing_allowed: "notSet" | "true" | "false";
    };
  };
};
