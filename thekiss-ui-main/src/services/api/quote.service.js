import { useQuery } from "react-query";
import { useHttp } from "./http.service";

export const useQuote = (nrDrops, reactQueryConfig) => {
  const http = useHttp();
  const { data, refetch, isFetching, isLoading } = useQuery(
    ["payment-quote", nrDrops],
    () => http.get(`payment/quote?nr_drops=${nrDrops}`),
    {
      ...reactQueryConfig,
      select: (response) => response.results,
    }
  );

  return {
    quote: data,
    refetch,
    isFetching,
    isLoading,
  };
};
