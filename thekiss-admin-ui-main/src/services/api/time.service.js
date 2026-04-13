import { useQuery } from 'react-query';
import { useHttp } from './http.service';

export const useServerNow = () => {
  const http = useHttp();
  const { data, isLoading } = useQuery('time-now', () => http.get('now'), {
    select: (d) => d.results.now,
  });

  return {
    serverNow: data,
    isLoading,
  };
};
