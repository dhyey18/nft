export type CryptoPrice = {
  total_price_in_fiat?: number;
  total_price_in_crypto?: number;
};
export type FiatPrice = {
  total_price_in_fiat?: number;
  total_price_in_crypto?: number;
};
export type GetQuoteResponse = {
  nr_drops_to_pay_for?: number;
  whitelisted_nr_tokens?: number;
  generated_at?: number;
  crypto_currency?: string;
  fiat_currency?: string;
  crypto_price_per_drop?: number;
  fiat_price_per_drop?: number;

  fiat: FiatPrice;
  crypto: CryptoPrice;

  valid_until_secs?: number;
};
export type GetServerNowResponse = {
  now: number;
};
export type PaymentIdRequest = {
  payment_method_id: string;
  method: string;
  first_name: string;
  last_name: string;
  referral_code?: string;
  rr_agreed: "yes" | "no";
  rc_token: string;
  details: {
    card: string;
    brand: string;
  };
};
export type PaymentIdResponse = {
  redirect_url?: string;
};
export type PaymentHashRequest = {
  tx_hash: string;
  referral_code?: string;
  rc_token: string;
};
