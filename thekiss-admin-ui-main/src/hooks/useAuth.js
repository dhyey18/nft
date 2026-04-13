import { useSkeptic } from '@arteq-tech/skeptic-connect';
// import { LicenseInfo } from '@mui/x-data-grid-pro';
import { useSnackbar } from 'notistack';
import { useContext } from 'react';
// import { useGetMuiLicense } from '../services/api/license.service';
//
import { AuthContext } from '../contexts/JWTContext';
// import { AuthContext } from '../contexts/Auth0Context';
// import { AuthContext } from '../contexts/FirebaseContext';
// import { AuthContext } from '../contexts/AwsCognitoContext';

// ----------------------------------------------------------------------

const useAuth = () => {
  const context = useContext(AuthContext);
  const { enqueueSnackbar } = useSnackbar();
  const wallet = useSkeptic({
    onSuccess: (msg) => enqueueSnackbar(msg, { variant: 'success' }),
    onFail: (err) => enqueueSnackbar(err, { variant: 'error' }),
  });

  if (!context) throw new Error('Auth context must be use inside AuthProvider');

  context.wallet = wallet;
  return context;
};

export default useAuth;
