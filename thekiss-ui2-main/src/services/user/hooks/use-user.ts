import { useContext, useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { paths } from "@/routes/paths";
import { WalletContext, WalletContextType } from "../context/wallet";
import { ServiceContext, ServiceContextType } from "../context/service";
import { useUI } from "@/services/managed-ui";

export interface UserHookProps {
  redirectTo?: "modal" | "page" | null;
}

export type UseUserHookReturnType = {
  service: ServiceContextType;
  wallet: Omit<WalletContextType, "web3">;
};

export const useUser = ({
  redirectTo = null,
}: UserHookProps = {}): UseUserHookReturnType => {
  const wallet = useContext(WalletContext);
  const service = useContext(ServiceContext);

  const navigate = useNavigate();
  const { setModalView, openModal } = useUI();

  const location = useLocation();

  if (wallet === undefined || service === undefined) {
    throw new Error(`useUser must be used within a UserProvider`);
  }
  const { loginState } = wallet;

  const loading = loginState !== "connected" && loginState !== "disconnected";
  const isConnected = loginState === "connected";

  useEffect(() => {
    // if no redirect needed, just return (example: already on /dashboard)
    // if user data not yet there (fetch in progress, logged in or not) then don't do anything yet
    if (!redirectTo || loading) return;
    if (
      // If redirectTo is set, redirect if the user was not found.
      redirectTo &&
      !isConnected
    ) {
      if (redirectTo === "page")
        navigate(
          paths.main.login + `?next=${encodeURIComponent(location.pathname)}`,
          { replace: true }
        );
      else {
        setModalView("LOGIN_VIEW", { cancelable: false });
        openModal();
      }
      // login();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isConnected, loading, redirectTo]);

  const res = useMemo<UseUserHookReturnType>(() => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { web3: _, ...rest } = wallet;
    return { service, wallet: rest };
  }, [wallet, service]);

  return res;
};
