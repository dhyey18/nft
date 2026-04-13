import PropTypes from 'prop-types';
import { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
// hooks
import { useSkeptic } from '@arteq-tech/skeptic-connect';
import { useSnackbar } from 'notistack';
import useAuth from '../hooks/useAuth';
// pages
import Login from '../pages/auth/Login';
// components
import LoadingScreen from '../components/LoadingScreen';

// ----------------------------------------------------------------------

AuthGuard.propTypes = {
  children: PropTypes.node,
};

export default function AuthGuard({ children }) {
  const { enqueueSnackbar } = useSnackbar();
  const { isWalletConnected } = useSkeptic({
    onSuccess: msg => enqueueSnackbar(msg, { variant: 'success' }),
    onFail: err => enqueueSnackbar(err, { variant: 'error' }),
  });
  const { wallet } = useAuth();

  const { pathname } = useLocation();

  const [requestedLocation, setRequestedLocation] = useState(null);

  if (wallet.isWaitingForLogin) {
    return <LoadingScreen />;
  }

  if (!isWalletConnected) {
    if (pathname !== requestedLocation) {
      setRequestedLocation(pathname);
    }
    return <Login />;
  }

  if (requestedLocation && pathname !== requestedLocation) {
    setRequestedLocation(null);
    return <Navigate to={requestedLocation} />;
  }

  return <>{children}</>;
}
