export interface IPaymentHistoryInput {
  crypto_payments: ICryptoPaymentInput[];
  fiat_payments: IFiatPaymentInput[];
  generated_at: number;
  nr_available_tokens_to_buy: number;
}

export interface IFiatPaymentInput {
  id: string;
  payment_ts: string;
  fiat_payment_id: string;
  fiat_reference: string;
  status: "1" | "2" | "3" | "0";
  status_message: string;
  quote: {
    whitelisted_nr_tokens: number;
    nr_drops_to_pay_for: string;
    generated_at: number;
    fiat_currency: "EUR";
    crypto_currency: "ETH";
    crypto_price_per_drop: string;
    fiat_price_per_drop: number;
    service_fee_in_crypto: number;
    service_fee_in_fiat: number;
    exchange_fee_per_crypto_unit: string;
    crypto_to_fiat_ex_rate: number;
    total_price_in_crypto: number;
    total_price_in_fiat: number;
    valid_until_secs: number;
    fiat: {
      total_price_in_fiat: number;
      total_price_in_crypto: number;
    };
  };
}

export interface ICryptoPaymentInput {
  id: string;
  payment_ts: string;
  tx_hash: string;
  status: 0 | 1 | 2 | 3;
  status_message: string;
  quote: {
    whitelisted_nr_tokens: number;
    nr_drops_to_pay_for: string;
    generated_at: number;
    fiat_currency: "EUR";
    crypto_currency: "ETH";
    crypto_price_per_drop: string;
    fiat_price_per_drop: number;
    fiat: {
      total_price_in_crypto: number;
      total_price_in_fiat: number;
    };
    crypto: {
      service_fee_in_crypto: number;
      service_fee_in_fiat: number;
      exchange_fee_per_crypto_unit: string;
      crypto_to_fiat_ex_rate: number;
      total_price_in_crypto: number;
      total_price_in_fiat: number;
    };
    valid_until_secs: number;
  };
}
