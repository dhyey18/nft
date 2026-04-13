import type {
  LoginProps,
  LoginResponse,
  SigningParams,
  UserInfo,
} from "@/types/w3a";
import React, {
  type ReactNode,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";
import {
  type WalletAction,
  type IWalletReducerState,
  type WalletContextType,
  WalletContext,
  initialReducer,
} from "../context/wallet";
import { type TorusAggregateLoginResponse } from "@toruslabs/customauth";

import TorusUtils from "@toruslabs/torus.js";
import { TkeyService } from "../tkey";
import useLatestCallback from "@/hooks/useLatestCallback";
import BN from "bn.js";
import {
  WalletError,
  WalletStatusCode,
  generatePublicFactorKeys,
  getWeb3FromTransport,
  settKeyLocalStore,
  setupWeb3,
} from "@/utils/w3a";
import { toast } from "react-toastify";
import {
  LOGIN_RESPONSE_KEY,
  SKEPTIC_ACCOUNT,
  SKEPTIC_TOKEN,
} from "@/utils/cookies";
import Web3 from "web3";
import { useDisconnect, useWalletClient } from "wagmi";
import { useConnectModal } from "@rainbow-me/rainbowkit";
import { authApi } from "@/services/api/auth";
import { withRecaptcha } from "@/utils/recaptcha";
import { http } from "@/services/http";
import { Configs } from "@/services/configs";

interface Props {
  children: ReactNode;
}

function wReducer(
  state: IWalletReducerState,
  action: WalletAction
): IWalletReducerState {
  switch (action.type) {
    case "SET_LOGIN_STATE": {
      return {
        ...state,
        loginState: action.palyload,
      };
    }
    case "SET_WALLET_TYPE": {
      return {
        ...state,
        walletType: action.palyload,
      };
    }
    case "SET_ACCOUNT": {
      return {
        ...state,
        account: action.palyload ? action.palyload.toLowerCase() : null,
      };
    }
    default:
      return state;
  }
}

const WalletProvider: React.FC<Props> = ({ children }) => {
  const [state, dispatch] = useReducer(wReducer, initialReducer);
  const web3auth = useMemo(() => new TkeyService(), []);
  const [tryExternal, setTryExternal] = useState<boolean | null>(null);

  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [loginResponse, setLoginResponse] = useState<LoginResponse | null>(
    null
  );
  const [web3, setWeb3] = useState<Web3 | null>(null);
  const [, setMetadataKey] = useState<string | null>(null);
  const [localFactorKey, setLocalFactorKey] = useState<BN | null>(null);
  const [, setSigningParams] = useState<SigningParams | null>(null);
  const { isLoading: isLoadingWallet, data: walletClient = null } =
    useWalletClient();
  const { disconnect } = useDisconnect();
  const { openConnectModal } = useConnectModal();

  // const closedExternalWalletModal =
  //   ((connectModalOpen && state.walletType === "external") ||
  //     (!isLoadingWallet && !walletClient)) &&
  //   state.loginState === "connecting";

  const tryRestoreSocial =
    state.loginState === "disconnected" &&
    !isLoadingWallet &&
    tryExternal === null;

  const isWalletConnected =
    state.loginState === "disconnected" &&
    !isLoadingWallet &&
    walletClient &&
    tryExternal === false &&
    !tryRestoreSocial;
  const restoreExternal =
    (tryExternal && !isLoadingWallet) || isWalletConnected;

  const login = useLatestCallback(async (props: LoginProps) => {
    let factorKey: BN | null = null;
    let newKey: boolean = false;
    let _loginResponse: LoginResponse;

    if (state.walletType === "external") {
      console.log("1");
      await logout();
    }
    dispatch({ type: "SET_LOGIN_STATE", palyload: "connecting" });
    dispatch({ type: "SET_WALLET_TYPE", palyload: "social" });

    if (props.type === "new" || props.type === "regenrate") {
      let res: TorusAggregateLoginResponse;

      if (props.type === "new") {
        res = await web3auth.login(props.params);
        // console.log(res.)
        const str = JSON.stringify(res);
        sessionStorage.setItem(LOGIN_RESPONSE_KEY, str);
      } else {
        // const res11 = await (
        //   web3auth.tKey.serviceProvider as TorusServiceProvider
        // ).customAuthInstance.

        // res = await web3auth.login({ type: "google" });
        const str = sessionStorage.getItem(LOGIN_RESPONSE_KEY);
        res = str ? JSON.parse(str) || null : null;
        if (!res || !res.userInfo.length)
          throw new WalletError(WalletStatusCode.LoginResponseNotFound);
        await web3auth.reinit(res);
        // const res11 = await (
        //   web3auth.tKey.serviceProvider as TorusServiceProvider
        // ).
        // console.log({ res11 });

        // res = await web3auth.login({ type: "google" });
      }
      const os = new BN(TorusUtils.getPostboxKey(res), "hex");
      const sig = res.sessionData.sessionTokenData
        .filter((i) => Boolean(i))
        .map((session) =>
          JSON.stringify({ data: session.token, sig: session.signature })
        );

      _loginResponse = {
        userInfo: res.userInfo,
        verifier: res.userInfo[0].aggregateVerifier ?? res.userInfo[0].verifier,
        verifier_id: res.userInfo[0].verifierId,
        signatures: sig,
        OAuthShare: os,
      };

      setLoginResponse(_loginResponse);
      const fk = await web3auth.getFactorKey(
        _loginResponse,
        _loginResponse.OAuthShare
      );
      if (fk.newUser && props.type === "regenrate")
        throw new WalletError(WalletStatusCode.LoginResponseNotFound);

      factorKey = fk.factorKey;
      newKey = fk.newUser;
    } else if (props.type === "restore") {
      if (!loginResponse) {
        throw new WalletError(WalletStatusCode.LoginResponseNotFound);
      }
      _loginResponse = { ...loginResponse };
      factorKey = await web3auth.restoreFactorKeyFromBackup(props.backupShare);
    } else {
      throw new WalletError(WalletStatusCode.InvalidLoginPropsType, {
        transform: (msg) => msg.replace("{props}", `${props}`),
      });
    }
    if (!factorKey) {
      throw new WalletError(WalletStatusCode.BackupNotFound);
    }

    if (newKey) await web3auth.initNewKey(factorKey);
    else {
      await web3auth.reconstructKey(factorKey, props.type === "restore");
    }

    await web3auth.checkRequiredShares();
    // 2. Reconstruct the Metadata Key
    const metadataKey = await web3auth.tKey.reconstructKey();
    setMetadataKey(metadataKey?.privKey.toString("hex"));

    // 3. derive tss share info
    const tssInfo = await web3auth.getTssShareInfo(factorKey);
    // 4. save factor key and other metadata
    await web3auth.saveFactorAndMeta(
      newKey || props.type === "restore",
      factorKey,
      tssInfo,
      "local storage share"
    );
    setLocalFactorKey(factorKey);
    settKeyLocalStore(_loginResponse, factorKey);

    const nodeDetails = await web3auth.getTssNodeDetails();
    const sp = {
      ...tssInfo,
      signatures: _loginResponse.signatures,
      nodeDetails,
    };
    setSigningParams(sp);
    // if (newKey) {
    //   const keys = await generateRecoveryCodes();
    //   setModalView("VIEW_BACK_CODES", { cancelable: false }, keys, () => {});
    //   openModal();
    // }
    let acc: string | null = null;
    try {
      const web3Local = await setupWeb3(
        web3auth.chainConfig,
        _loginResponse,
        sp
      );
      if (!web3Local) throw new Error("cannot setup web3.");
      acc = (await web3Local.eth.getAccounts())[0];
      dispatch({
        type: "SET_ACCOUNT",
        palyload: acc,
      });
      setWeb3(web3Local);
    } catch (e) {
      throw new WalletError(WalletStatusCode.Web3SetupFailed, { e });
    }

    setUserInfo(_loginResponse.userInfo[0] ?? null);
    if (isAuthorizationNeeded(acc))
      dispatch({ type: "SET_LOGIN_STATE", palyload: "unauthorized" });
    else dispatch({ type: "SET_LOGIN_STATE", palyload: "connected" });

    return newKey;
  });

  const dangerouslyResetAccount = useLatestCallback(async () => {
    if (!loginResponse)
      throw new WalletError(WalletStatusCode.LoginResponseNotFound);

    await web3auth.resetAccount(loginResponse);
  });
  const generateRecoveryCodes = useLatestCallback(async () => {
    if (!localFactorKey) {
      throw new WalletError(WalletStatusCode.LocalFactorNotFound);
    }
    const { factorKey: backupFactorKey, factorKeyPub: backupFactorPub } =
      generatePublicFactorKeys();

    await web3auth.copyExistingTSSShareForNewFactor(
      backupFactorPub,
      localFactorKey
    );

    const { tssIndex: tssIndex2, tssShare: tssShare2 } =
      await web3auth.getTssShareForKey(localFactorKey);
    await web3auth.saveFactorAndMeta(
      true,
      backupFactorKey,
      { tssShare2Index: tssIndex2, tssShare2 },
      "manual share"
    );
    await web3auth.addFactorKeyMetadata(
      backupFactorKey,
      tssShare2,
      tssIndex2,
      "manual share"
    );

    return await web3auth.serializeFactorKey(backupFactorKey);
  });
  const logout = useLatestCallback(() => {
    console.log("inlogout");
    sessionStorage.removeItem(LOGIN_RESPONSE_KEY);
    sessionStorage.removeItem(SKEPTIC_TOKEN);
    sessionStorage.removeItem(SKEPTIC_ACCOUNT);
    try {
      disconnect();
      // logoutExternal();
    } catch (e) {
      console.error("logout external", { e });
    }
    setUserInfo(null);
    setLoginResponse(null);
    setLocalFactorKey(null);
    setMetadataKey(null);
    setSigningParams(null);
    setWeb3(null);
    dispatch({ type: "SET_LOGIN_STATE", palyload: "disconnected" });
    dispatch({
      type: "SET_ACCOUNT",
      palyload: null,
    });
    web3auth.reinit(null);
  });
  const loginExternal = useLatestCallback(() => {
    dispatch({ type: "SET_WALLET_TYPE", palyload: "external" });
    openConnectModal?.();
  });

  const signMessage = useLatestCallback(
    async (rc_token: string, msg: string) => {
      try {
        if (!web3)
          throw new WalletError(WalletStatusCode.Web3ServiceNotInitialized);
        dispatch({ type: "SET_LOGIN_STATE", palyload: "authorizing" });
        const accounts = await web3.eth.getAccounts();

        // sessionStorage.removeItem(SKEPTIC_TOKEN);
        if (accounts?.length) {
          const account = accounts[0];

          sessionStorage.removeItem(SKEPTIC_TOKEN);
          sessionStorage.removeItem(SKEPTIC_ACCOUNT);
          try {
            const msgHex = web3.utils.utf8ToHex(msg);
            const signedMessage = await web3.eth.personal.sign(
              msgHex,
              account,
              ""
            );
            const res = await authApi
              .verify({
                message: msgHex,
                signature: signedMessage,
                crypto_address: {
                  address: account,
                  chain: Configs.get("chain").chain,
                  type: "account",
                },
                network: Configs.get("chain").network,
                rc_token,
              })
              .fetch();
            sessionStorage.setItem(SKEPTIC_TOKEN, res);
            sessionStorage.setItem(SKEPTIC_ACCOUNT, account.toLowerCase());
          } catch (e) {
            throw new WalletError(WalletStatusCode.SignFailed, {
              e,
            });
          }

          dispatch({ type: "SET_LOGIN_STATE", palyload: "connected" });
        } else
          throw new WalletError(WalletStatusCode.SignFailed, {
            e: new Error("Account not found"),
          });
      } catch (e) {
        console.log("2");
        logout();
        const err = e as WalletError;
        toast(
          err.message +
            ((err.e as Error)?.message ? "\n" + (err.e as Error).message : ""),
          { type: "error" }
        );
      }
    }
  );

  const authorize = useLatestCallback(async (msg: string) => {
    await withRecaptcha("authenticateWalletAction", signMessage)(msg);
  });
  const isAuthorizationNeeded = useLatestCallback((acc: string | null) => {
    return (
      !acc ||
      !sessionStorage.getItem(SKEPTIC_TOKEN) ||
      sessionStorage.getItem(SKEPTIC_ACCOUNT) !== acc.toLowerCase()
    );
  });

  // useEffect(() => {
  //   if (closedExternalWalletModal) {
  //     console.log("3");
  //     logout();
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [closedExternalWalletModal]);

  useEffect(() => {
    const init = async () => {
      try {
        dispatch({ type: "SET_LOGIN_STATE", palyload: "not-ready" });
        await web3auth.init();
        setTimeout(() => {
          dispatch({ type: "SET_LOGIN_STATE", palyload: "disconnected" });
        }, 500);
      } catch (e) {
        const err = e as WalletError;
        toast(err.message, {
          type: "error",
        });
        console.error({ err });
      }
    };
    init();
    http.onAuthFailed(logout);
    return () => http.onAuthFailed(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [web3auth]);

  useEffect(() => {
    if (tryRestoreSocial) {
      const restoreLogin = async () => {
        try {
          await login({ type: "regenrate" });
          setTryExternal(false);
          try {
            if (walletClient) {
              disconnect();
              // await disconnectAsync();
            }
          } catch (e) {
            console.error("disconnect wallet", { e });
          }
        } catch (e) {
          if (!walletClient) {
            {
              dispatch({ type: "SET_LOGIN_STATE", palyload: "disconnected" });
              setTryExternal(false);
            }
          } else {
            dispatch({ type: "SET_WALLET_TYPE", palyload: "external" });
            setTryExternal(true);
          }
          console.error({ e });
        }
      };

      restoreLogin();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tryRestoreSocial]);

  useEffect(() => {
    if (restoreExternal) {
      const restoreExternalWallet = async () => {
        if (walletClient) {
          try {
            const w3 = getWeb3FromTransport(walletClient.transport);
            const acc = (await w3.eth.getAccounts())[0];
            dispatch({
              type: "SET_ACCOUNT",
              palyload: acc,
            });
            if (isAuthorizationNeeded(acc))
              dispatch({ type: "SET_LOGIN_STATE", palyload: "unauthorized" });
            else dispatch({ type: "SET_LOGIN_STATE", palyload: "connected" });
            setWeb3(w3);
          } catch (e) {
            console.log("4");
            logout();
            console.error({ e });
          }
        } else {
          console.log("5");
          logout();
        }
      };
      restoreExternalWallet();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletClient, restoreExternal]);

  const value = useMemo<WalletContextType>(
    () => ({
      ...state,
      userInfo,
      web3,
      login,
      logout,
      loginExternal,
      authorize,
      generateRecoveryCodes,
      dangerouslyResetAccount,
    }),
    [
      state,
      userInfo,
      web3,
      login,
      loginExternal,
      authorize,
      logout,
      generateRecoveryCodes,
      dangerouslyResetAccount,
    ]
  );

  return (
    <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
  );
};

export { WalletProvider };
