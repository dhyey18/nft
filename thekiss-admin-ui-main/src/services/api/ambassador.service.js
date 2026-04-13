import { useQuery } from 'react-query';
import { useHttp } from './http.service';

export const useGetAmbassadorStats = ({refCode, ...reactQueryOptions} = {}) => {
  const http = useHttp();
  const { data, isLoading } = useQuery(
    ['ambassador-stats', refCode],
    () => http.get(`/ambassadors-stats${refCode ? `?referral_code=${refCode}` : ""}`),
    {
      ...reactQueryOptions,
      select: (data) => data.results,
    }
  );

  return {
    ambassadorStats: data,
    isLoading,
  };
};

