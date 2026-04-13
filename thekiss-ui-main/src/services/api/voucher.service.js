import { useQuery } from "react-query";
import { useHttp } from "./http.service";

export const useGetTicketVoucher = (reactQueryConfig) => {
  const http = useHttp();

  const { data, isLoading } = useQuery(
    "ticket-voucher",
    () => http.get("/ticket/my-code"),
    reactQueryConfig
  );

  return {
    ticketVoucher: data,
    isLoading,
  };
};
