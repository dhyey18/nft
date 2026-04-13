import { useQuery } from "react-query";
import { useHttp } from "./http.service";

export const useTokenSearch = (query, reactQueryConfig) => {
  const http = useHttp();

  const { data, isLoading } = useQuery(
    ["search-tokens", query],
    () => http.get(`/dedications/search/${query}`),
    {
      enabled: Boolean(query),
      select: (res) => res.results,
      ...reactQueryConfig,
    }
  );

  return {
    isLoading,
    tokenSearch: data,
  };
};

export const usePublicDedication = (ordinal, reactQueryConfig) => {
  const http = useHttp();
  const { data, isLoading } = useQuery(
    ["public-dedication", ordinal],
    () => http.get(`/dedications/screen/${ordinal}`),
    {
      enabled: Boolean(ordinal),
      select: (res) => res.results.dedication,
      ...reactQueryConfig,
    }
  );

  return {
    publicDedication: data,
    isLoading,
  };
};

export const useRandomDedication = (reactQueryConfig) => {
  const http = useHttp();
  const { data, isLoading } = useQuery(
    "random-dedication",
    () => http.get(`/dedications/random/1`),
    {
      select: (res) => res.results || [],
      ...reactQueryConfig,
    }
  );

  return {
    randomDedication: data,
    isLoading,
  };
};
