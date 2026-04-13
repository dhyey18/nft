import { useMutation, useQuery } from "react-query";
import { withRecaptcha } from "../recaptcha.hoc";
import { useHttp } from "./http.service";

export const useTokenInfo = (ord, reactQueryConfig) => {
  const http = useHttp();
  const { data, isLoading } = useQuery(
    ["token-details", ord],
    () => http.get(`tokens/info/${ord}`),
    {
      select: (response) => response.results.tokenInfo,
      ...reactQueryConfig,
    }
  );

  return {
    isLoading,
    tokenInfo: data,
  };
};

export const useDedication = (tokenID, reactQueryConfig) => {
  const http = useHttp();
  const { data, isLoading } = useQuery(
    ["dedication-details", tokenID],
    () => http.get(`/tokens/dedication/${tokenID}`),
    {
      retry: 0,
      select: (response) => response.results.dedication,
      ...reactQueryConfig,
    }
  );

  return {
    isLoading,
    dedication: data,
  };
};

export const useDeleteDedication = (tokenID, reactQueryConfig) => {
  const http = useHttp();
  const { mutate, isLoading } = useMutation(
    () => http.delete(`/tokens/dedication/${tokenID}`),
    {
      retry: 0,
      select: (response) => response.results.dedication,
      ...reactQueryConfig,
    }
  );

  return {
    isLoading,
    deleteDedication: mutate,
  };
};

export const useMutateDedication = (tokenID, reactQueryConfig) => {
  const http = useHttp();
  const { mutate, isLoading, isSuccess } = useMutation(
    withRecaptcha("setDedicationAction", (rcToken, data) =>
      http.post(`/tokens/dedication/${tokenID}`, {
        ...data,
        rc_token: rcToken,
      })
    ),
    reactQueryConfig
  );
  return {
    mutateDedication: mutate,
    isSuccess,
    isLoading,
  };
};

export const useDedicationReference = (reference, reactQueryConfig) => {
  const http = useHttp();
  const { data, isLoading, isSuccess } = useQuery(
    ["dedication", reference],
    () => http.get(`/dedications/${reference}`),
    {
      ...reactQueryConfig,
      select: (response) => response.results.dedication,
    }
  );
  return {
    dedication: data,
    isSuccess,
    isLoading,
  };
};
export const useTokenOrdinals = (tokenIds, reactQueryConfig) => {
  const http = useHttp();
  const { data, isLoading } = useQuery(
    ["token-ordinals", tokenIds?.join("-")],
    () => http.get(`/tokens/ordinals/${tokenIds?.join("-")}`),
    {
      ...reactQueryConfig,
      select: (response) => response.results,
    }
  );
  return {
    tokenOrdinals: data,
    isLoading,
  };
};

export const useMyTokens = (walletAddress, reactQueryConfig) => {
  const http = useHttp();
  const { data, isLoading } = useQuery(
    ["my-tokens", walletAddress],
    () =>
      http.post(
        `${window.SKEPTIC_CONNECT_SERVICES_BASE_URL}/identity/balances`,
        {
          identityAddress: {
            address: walletAddress.toLowerCase(),
            chain: window.SKEPTIC_CONNECT_CHAIN,
          },
          nfts: [
            {
              crypto_address: {
                address: window.artDropContract.toLowerCase(),
                chain: window.SKEPTIC_CONNECT_CHAIN,
              },
              network: window.SKEPTIC_CONNECT_NETWORK,
            },
          ],
        }
      ),
    {
      ...reactQueryConfig,
      select: (resp) => resp.nfts[0].tokens,
    }
  );

  return {
    myTokens: data,
    isLoading,
  };
};

export const useMyTokenSettings = (reactQueryConfig) => {
  const http = useHttp();

  const { data, isLoading } = useQuery(
    "my-tokens-settings",
    () => http.get(`/dedications/settings`),
    reactQueryConfig
  );

  return {
    myTokenSettings: data,
    isLoading,
  };
};

export const useMutateMyTokenSettings = (reactQueryConfig) => {
  const http = useHttp();
  const { mutate, isLoading } = useMutation(
    (data) => http.post("/dedications/settings", data),
    reactQueryConfig
  );

  return {
    mutateMyTokenSettings: mutate,
    isLoading,
  };
};
