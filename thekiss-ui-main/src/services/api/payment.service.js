import { useMutation, useQuery } from "react-query";
import { withRecaptcha } from "../recaptcha.hoc";
import { useHttp } from "./http.service";

export const usePaymentHistory = (reactQueryConfig) => {
  const http = useHttp();
  const { data, refetch, isFetching, isLoading } = useQuery(
    "payment-history",
    () => http.get("payment/history"),
    {
      ...reactQueryConfig,
      select: (response) => response.results,
    }
  );

  return {
    isLoading,
    isFetching,
    paymentHistory: data,
    refetchPaymentHistory: refetch,
  };
};

export const useMutateTxHash = (reactQueryConfig) => {
  const http = useHttp();
  const { mutate, isLoading } = useMutation(
    withRecaptcha("submitCryptoTxHashAction", (rcToken, txDetails) =>
      http.post("payment/submit-crypto-tx", {
        tx_hash: txDetails.txHash,
        referral_code: txDetails.referralCode,
        rc_token: rcToken,
      })
    ),
    reactQueryConfig
  );

  return {
    isLoading,
    mutateTxHash: mutate,
  };
};

export const useMutateFiatPaymentId = (reactQueryConfig) => {
  const http = useHttp();
  const { mutate, isLoading } = useMutation(
    withRecaptcha("payFiatAction", (rcToken, data) =>
      http.post("payment/pay-fiat", { ...data, rc_token: rcToken })
    ),
    reactQueryConfig
  );

  return {
    isLoading,
    mutateFiatPaymentId: mutate,
  };
};
