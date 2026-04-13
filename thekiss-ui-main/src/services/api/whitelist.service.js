import { useMutation, useQuery } from "react-query";
import { withRecaptcha } from "../recaptcha.hoc";
import { useHttp } from "./http.service";

export const useWhitelistMutation = ({ onError, onSuccess }) => {
  const http = useHttp();
  const { mutate, isLoading, isSuccess } = useMutation(
    withRecaptcha("updateDesiredNrDropsAction", (rcToken, data) =>
      http.post("/update-desired-nr-drops", {
        ...data,
        rc_token: rcToken,
      })
    ),
    { onError, onSuccess }
  );
  return {
    sendWhitelist: mutate,
    isSuccess,
    isLoading,
  };
};

export const useCandidateInfo = (reactQueryConfig) => {
  const http = useHttp();
  const { data, isLoading, refetch } = useQuery(
    "candidate-info",
    () => http.get("get-candidate-info"),
    {
      retry: 0,
      select: (response) => response.results,
      ...reactQueryConfig,
    }
  );

  return {
    isLoading,
    candidateInfo: data,
    refetchCandidateInfo: refetch,
  };
};
