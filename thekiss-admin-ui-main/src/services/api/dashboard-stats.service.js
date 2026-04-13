import { useQuery } from 'react-query';
import { useHttp } from './http.service';


export const createGetPaymentsSummaryUrl = () => {
  const token = window.sessionStorage.getItem('SKEPTIC_TOKEN');
  return `/payments/summary?skeptic_token=${token}`;
};

export const useGetDashboardStats = (reactQueryOptions) => {
  const http = useHttp();
  const { data, isLoading } = useQuery(
    'dashboard-stats',
    () => http.get('/dashboard-stats'),
    {
      ...reactQueryOptions,
      select: (data) => data.results,
    }
  );

  return {
    stats: data,
    isLoading,
  };
};
