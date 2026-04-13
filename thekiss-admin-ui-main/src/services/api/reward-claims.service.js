import { useQuery } from 'react-query';
import { useHttp } from './http.service';

export const useRewardClaims = (/* { pagination } */) => {
  const http = useHttp();
  const { data, loading } = useQuery('rewardClaims', () =>
    http.get('/rewards/claims')
  );
  return {
    rewardClaims: data,
    isLoading: loading,
  };
};

/* export const useMutateRewardClaim = () => {
  const http = useHttp();
  const { mutate, isLoading, mutateAsync, isError } = useMutation(
    (data) => http.post(`/rewards/claims/${data.id}`, data)
  );

  return {
    mutateReward: mutate,
    mutateRewardAsync: mutateAsync,
    isLoading,
    isError
  };
};

export const useMutateCreateRewardClaim = () => {
  const http = useHttp();
  const { mutate, isLoading, mutateAsync, isError } = useMutation(
    (data) => http.post('/rewards/claims', data)
  );

  return {
    mutateReward: mutate,
    mutateCreateRewardAsync: mutateAsync,
    isLoading,
    isError
  };
}; */
