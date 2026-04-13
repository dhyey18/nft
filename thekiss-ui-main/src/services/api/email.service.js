import { useMutation } from "react-query";
import { useHttp } from "./http.service";

export const useEmailMutation = (reactQueryOptions) => {
  const http = useHttp();
  const { mutate, isLoading, isSuccess } = useMutation(
    (data) => http.post("/set-email", data),
    reactQueryOptions
  );
  return {
    mutate,
    isSuccess,
    isLoading,
  };
};
