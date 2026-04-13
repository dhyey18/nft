import axios from 'axios';
import { useSnackbar } from 'notistack';
import { useSkeptic } from '@arteq-tech/skeptic-connect';

export const axiosInstance = axios.create({
  baseURL: `${window.servicesURL}/admin`,
});

axiosInstance.interceptors.request.use((config) => {
  const token = window.sessionStorage.getItem('SKEPTIC_TOKEN');
  if (token) {
    // eslint-disable-next-line no-param-reassign
    config.headers['X-Skeptic-Token'] = token;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      error.response?.config?.onAuthError?.(error);
    }
    return Promise.reject(error);
  }
);

export const useHttp = () => {
  // TODO(kam): remove onSuccess and onFail
  const { enqueueSnackbar } = useSnackbar();
  const { logout } = useSkeptic({
    onSuccess: (msg) => enqueueSnackbar(msg, { variant: 'success' }),
    onFail: (msg) => enqueueSnackbar(msg, { variant: 'error' }),
  });
  const get = (url) =>
    axiosInstance({
      url,
      method: 'get',
      baseURL: `${window.servicesURL}/admin`,
      onAuthError: () => {
        enqueueSnackbar('Please connect your wallet.', { variant: 'error' });
        logout();
      },
    });

  const post = (url, data) =>
    axiosInstance({
      url,
      data,
      method: 'post',
      baseURL: `${window.servicesURL}/admin`,
      onAuthError: () => {
        enqueueSnackbar('Please connect your wallet.', { variant: 'error' });
        logout();
      },
    });

  const del = (url) =>
    axiosInstance({
      url,
      method: 'get',
      baseURL: `${window.servicesURL}/admin`,
      onAuthError: () => {
        enqueueSnackbar('Please connect your wallet.', { variant: 'error' });
        logout();
      },
    });

  return {
    get,
    post,
    delete: del,
  };
};
