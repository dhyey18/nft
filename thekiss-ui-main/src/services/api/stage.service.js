import { useQuery } from "react-query";
import { useHttp } from "./http.service";

export const useStageNumber = (reactQueryConfig) => {
  const http = useHttp();
  const { data, isLoading } = useQuery(
    "stage-number",
    () => http.get("get-stage"),
    {
      ...reactQueryConfig,
      select: (response) => response.results.assetDropStage,
    }
  );

  return {
    stageNumber: data,
    isLoading,
  };
};
