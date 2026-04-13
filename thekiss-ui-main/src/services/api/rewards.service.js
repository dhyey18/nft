import { useQuery, useMutation } from "react-query";
import { withRecaptcha } from "../recaptcha.hoc";
import { useHttp } from "./http.service";

export const useRewards = (reactQueryConfig) => {
  const http = useHttp();
  const { data, isLoading } = useQuery(
    "rewards-list",
    () => http.get("/reward/claimables"),
    {
      ...reactQueryConfig,
      select: (res) => res.results,
    }
  );

  return {
    isLoading,
    rewards: data,
  };
};

export const useMutateRewardClaim = (reactQueryConfig) => {
  const http = useHttp();
  const { mutate, isLoading } = useMutation(
    withRecaptcha("claimRewardAction", (rcToken, data) =>
      http.post("reward/claim", {
        reward_code: data.rewardCode,
        postal_address_id: data.addressId,
        rc_token: rcToken,
      })
    ),
    reactQueryConfig
  );

  return {
    isLoading,
    mutateRewardClaim: mutate,
  };
};
