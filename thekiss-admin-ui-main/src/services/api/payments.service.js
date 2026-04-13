import { useQuery, useMutation } from 'react-query';
import { useHttp } from './http.service';
import { filterToQuery } from '../filter-to-query';

export const createGetPaymentsUrl = ({ filters, pagination, sorting }) => {
  const token = window.sessionStorage.getItem('SKEPTIC_TOKEN');
  const queries = filters ? filterToQuery(filters) : '';
  const paginationQuery = pagination ? `page_number=${pagination.page}&page_limit=${pagination.pageSize}` : '';
  const sortQuery = sorting?.length > 0 ? `&sort_field=${sorting[0].field}&sort_type=${sorting[0].sort}` : '';
  return `/payments?skeptic_token=${token}&${queries}&${paginationQuery}&${sortQuery}`;
};

export const createGetPaymentsSummaryUrl = () => {
  const token = window.sessionStorage.getItem('SKEPTIC_TOKEN');
  return `/payments/summary?skeptic_token=${token}`;
};

export const useGetPayments = ({ filters, pagination, sorting, ...reactQueryOptions }) => {
  const http = useHttp();
  const url = createGetPaymentsUrl({ filters, pagination, sorting });
  const { data, isLoading, refetch } = useQuery(url, () => http.get(url), {
    ...reactQueryOptions,
    select: (data) => data.results,
  });

  return {
    payments: data,
    refetchPayments: refetch,
    isLoading,
  };
};

export const useMutateUpdateMintFiatTx = () => {
  const http = useHttp();
  const { mutate, isLoading, mutateAsync, isError } = useMutation(({ orderId, txHash }) =>
    http.post(`/payments/update-mint-tx`, { order_id: orderId, tx_hash: txHash })
  );

  return {
    mutateUpdateMintFiatTx: mutate,
    mutateUpdateMintFiatTxAsync: mutateAsync,
    isLoading,
    isError,
  };
};
