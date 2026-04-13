import { useQuery, useMutation } from 'react-query';
import { useHttp } from './http.service';

export const useRewardDefs = () => {
  const http = useHttp();
  const { data, loading } = useQuery('rewardDefs', () =>
    http.get('/rewards/defs')
  );

  return {
    rewardDefs: data,
    isLoading: loading,
  };
};

export const useMutateRewardDef = () => {
  const http = useHttp();
  const { mutate, isLoading, mutateAsync, isError } = useMutation(
    (data) => http.post(`/rewards/defs/${data.id}`, data)
  );

  return {
    mutateRewardDef: mutate,
    mutateRewardDefAsync: mutateAsync,
    isLoading,
    isError
  };
};

export const useMutateCreateRewardDef = () => {
  const http = useHttp();
  const { mutate, isLoading, mutateAsync, isError } = useMutation(
    (data) => http.post('/rewards/defs', data)
  );

  return {
    mutateRewardDef: mutate,
    mutateCreateRewardDefAsync: mutateAsync,
    isLoading,
    isError
  };
};
