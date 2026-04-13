import { paymentApi } from "@/services/api/payment";
import { useRequestImmutable } from "@/services/api/use-request";

function usePayment() {
  const {
    data: payments,
    error,
    isLoading: isLoadingPayment,
    mutate,
  } = useRequestImmutable(paymentApi.getHistory(), {
    shouldRetryOnError: false,
  });
  return { payments, error, isLoadingPayment, mutate };
}

export default usePayment;
