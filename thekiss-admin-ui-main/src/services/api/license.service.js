import { useSkeptic } from '@arteq-tech/skeptic-connect';
import { LicenseInfo } from '@mui/x-data-grid-pro';
import { useSnackbar } from 'notistack';
import { useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import { useHttp } from './http.service';

export const useGetMuiLicense = (reactQueryOptions) => {
  const http = useHttp();
  const [licenseIsSet, setLicenseIsSet] = useState(false);
  const { enqueueSnackbar } = useSnackbar();
  const wallet = useSkeptic({
    onSuccess: (msg) => enqueueSnackbar(msg, { variant: "success"}),
    onFail: err => enqueueSnackbar(err, { variant: "error"})
  });
  const { data: license } = useQuery(
    'mui-license',
    () => http.get('/mui-license'),
    {
      ...reactQueryOptions,
      cacheTime: 60 * 60 * 1e3,
      enabled: wallet.isWalletConnected,
      select: (data) => data.results,
    }
  );


  useEffect(() => {
    if (license && !licenseIsSet) {
      LicenseInfo.setLicenseKey(license);
      setLicenseIsSet(true);
    }
  }, [wallet.isWalletConnected, license]);

  return {
    licenseIsSet,
  };
};