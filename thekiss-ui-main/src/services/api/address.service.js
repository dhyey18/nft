import { useQuery } from "react-query";
import { useSnackbar } from "notistack";
import { useSkeptic } from "@arteq-tech/skeptic-connect";

export const useAddresses = (reactQueryConfig) => {
  const { enqueueSnackbar } = useSnackbar();
  const { readPostalAddresses } = useSkeptic({
    onSuccess: (msg) => enqueueSnackbar(msg, { variant: "success" }),
    onFail: (err) => enqueueSnackbar(err, { variant: "error" }),
  });

  const { data: addresses, isLoading } = useQuery(
    "user-addresses",
    readPostalAddresses,
    reactQueryConfig
  );

  return {
    addresses,
    isLoading,
  };
};

export const useCountries = (reactQueryConfig) => {
  const { data: countries, isLoading } = useQuery(
    "countries",
    async () => {
      const resp = await fetch(
        `${window.SKEPTIC_CONNECT_SERVICES_BASE_URL}/postal/countries`
      );
      const json = await resp.json();
      return json;
    },
    reactQueryConfig
  );

  return {
    countries,
    isLoading,
  };
};

export const useStates = (countryCode, reactQueryConfig) => {
  const { data: states, isLoading } = useQuery(
    ["states", countryCode],
    async () => {
      const resp = await fetch(
        `${window.SKEPTIC_CONNECT_SERVICES_BASE_URL}/postal/states/${countryCode}`
      );
      const json = await resp.json();
      return json;
    },
    {
      ...reactQueryConfig,
      enabled: Boolean(countryCode),
    }
  );

  return {
    states,
    isLoading,
  };
};

export const useCities = (countryCode, state, reactQueryConfig) => {
  const { data: cities, isLoading } = useQuery(
    ["cities", countryCode, state],
    async () => {
      const resp = await fetch(
        `${window.SKEPTIC_CONNECT_SERVICES_BASE_URL}/postal/cities/${countryCode}/${state}`
      );
      const json = await resp.json();
      return json;
    },
    {
      ...reactQueryConfig,
      enabled: Boolean(countryCode) && Boolean(state),
    }
  );

  return {
    cities,
    isLoading,
  };
};
