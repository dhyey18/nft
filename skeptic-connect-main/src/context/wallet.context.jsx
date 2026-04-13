/* eslint-disable no-console */
import React, {
  useReducer,
  useEffect,
  useState,
  useContext,
  createContext,
  useCallback,
  useMemo,
  useRef
} from 'react'
import { Web3ReactProvider } from '@web3-react/core'
import { ethers } from 'ethers'
import PropTypes from 'prop-types'
import { walletReducer } from './wallet.reducer'
import { WALLET_CONNECTED, ACCOUNT_CHANGED } from './constants'
import { useSession } from '../hooks/session.hook'
import { storage, STORAGE_KEYS } from '../services/storage.service'
import { getNetworkInfo, getChains } from './chains'
import { getConnector as getMetaMaskConnector } from './metamask'
import { getConnector as getWalletConnectV2Connector } from './walletconnect-v2'

const WalletContext = createContext()

export const useSkeptic = (options) => {
  const walletState = useContext(WalletContext)
  if (typeof options?.onSuccess === 'function') {
    walletState.setOnSuccess(options.onSuccess)
  }
  if (typeof options?.onFail === 'function') {
    walletState.setOnFail(options.onFail)
  }
  return walletState
}

const WC_LOGIN_TIMEOUT = 2 * 60 * 1000 // 2 minutes

const loginWallet = async (
  { provider, signMessage, account, login, logout },
  cb
) => {
  const address = account.toLowerCase()
  const msg = signMessage
  const msgBytes = ethers.utils.toUtf8Bytes(msg)
  const msgHex = ethers.utils.hexlify(msgBytes)
  setTimeout(async () => {
    provider.on('disconnect', async () => {
      console.log('wallet disconnected')
      logout()
    })
    provider
      .request({
        method: 'personal_sign',
        params: [address, msgHex],
        id: '1'
      })
      .then(async (result) => {
        await login({
          claimedAddress: address,
          msg: msgHex,
          sig: result
        })
        await cb?.()
      })
      .catch((error) => {
        logout()
        console.error(error)
      })
  }, 1000)
}

const setMethod = (method) => {
  window.sessionStorage.setItem('web3Method', method)
}

const getMethod = () => window.sessionStorage.getItem('web3Method')

const WalletProvider = ({
  servicesBaseURL,
  infuraId,
  chains,
  startingChain,
  startingNetwork,
  allowNetworkChange,
  signMessage: signMessageArg,
  metaMaskConnector,
  walletConnectV2Connector,
  children
}) => {
  const eventCallbackRef = useRef({
    success: (s) => console.log(s),
    fail: (e) => console.error(e)
  })

  const setOnSuccess = (successCB) => {
    eventCallbackRef.current.success = successCB
  }
  const setOnFail = (failCB) => {
    eventCallbackRef.current.fail = failCB
  }

  const {
    useChainId: mmUseChainId,
    useAccounts: mmUseAccounts,
    useIsActive: mmUseIsActive,
    useProvider: mmUseProvider
  } = metaMaskConnector[1]
  const mmChainId = mmUseChainId()
  const mmAccounts = mmUseAccounts()
  const mmIsActive = mmUseIsActive()
  const mmProvider = mmUseProvider()

  const {
    useChainId: wcUseChainId,
    useAccounts: wcUseAccounts,
    useIsActive: wcUseIsActive,
    useProvider: wcUseProvider
  } = walletConnectV2Connector[1]
  const wcChainId = wcUseChainId()
  const wcAccounts = wcUseAccounts()
  const wcIsActive = wcUseIsActive()
  const wcProvider = wcUseProvider()

  const [isWalletConnected, setIsWalletConnected] = useState(
    Boolean(storage.get(STORAGE_KEYS.SKEPTIC_TOKEN))
  )

  const [chain, setChain] = useState(startingChain?.toLowerCase() ?? 'ethereum')
  const [network, setNetwork] = useState(startingNetwork?.toLowerCase())
  const [networkInfo, setNetworkInfo] = useState(
    getNetworkInfo(startingChain ?? 'ethereum', startingNetwork)
  )

  useEffect(() => {
    setNetworkInfo(chain, network)
  }, [chain, network])

  const {
    isWaitingForLogin,
    login: sessionLogin,
    logout: sessionLogout,
    emailVerificationRetryDue,
    token,
    identity,
    refreshIdentity,
    isRefreshingIdentity,
    updateIdentity,
    deleteIdentityFields,
    isUpdatingIdentity,
    readBalances,
    isReadingBalances,
    sendEmailVerificationCode,
    isSendingEmailVerificationCode,
    verifyEmailVerificationCode,
    isVerifyingEmailVerificationCode,
    addPostalAddress,
    isAddingPostalAddress,
    updatePostalAddress,
    isUpdatingPostalAddress,
    deletePostalAddress,
    isDeletingPostalAddress,
    readPostalAddresses,
    readPostalAddressById,
    isReadingPostalAddresses
  } = useSession({
    chain,
    network,
    servicesBaseURL,
    onSuccess: () => setIsWalletConnected(true),
    onFailed: () => setIsWalletConnected(false),
    onLogout: () => setIsWalletConnected(false),
    alertSuccess: eventCallbackRef.current?.success,
    alertFail: eventCallbackRef.current?.fail
  })

  const [wcLoginReqDue, setWCLoginReqDue] = useState(false)

  const [signMessage, setSignMessage] = useState(signMessageArg)
  const [rpcURL, setRpcURL] = useState('')

  const disconnectWallet = async () => {
    try {
      await walletConnectV2Connector[0].deactivate()
      // eslint-disable-next-line no-console
      console.log('[wc] wallet deactivated')
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e)
    }
  }

  const login = async (params) => {
    await sessionLogin(params)
    // setIsWalletConnected(true);
  }
  const logout = () => {
    disconnectWallet()
    sessionLogout()
    setIsWalletConnected(false)
    setMethod('')
    setWCLoginReqDue(0)
  }

  const initialState = {
    provider: null,
    account: '',
    method: ''
  }

  const [state, dispatch] = useReducer(walletReducer, initialState)

  const handleAccountsChanged = useCallback((accounts) => {
    if (getMethod() === 'metamask') {
      if (accounts.length > 0 && accounts[0].toLowerCase() !== state.account) {
        logout()
      }
      dispatch({
        type: ACCOUNT_CHANGED,
        payload: {
          account: accounts.length > 0 ? accounts[0].toLowerCase() : ''
        }
      })
    }
  }, [])
  const handleChainChanged = useCallback((chainId) => {
    if (getMethod() === 'metamask') {
      logout()
      // eslint-disable-next-line no-console
      console.log(`[metamask] chain changed to ${chainId}`)
      if (allowNetworkChange) {
        if (chainId === '0x1') {
          console.log('[metamask] mainnet (ethereum) is chosen')
          setChain('ethereum')
          setNetwork('mainnet')
        } else if (chainId === '0x4') {
          console.log('[metamask] rinkeby (ethereum) is chosen')
          setChain('ethereum')
          setNetwork('rinkeby')
        } else if (chainId === '0x5') {
          console.log('[metamask] goerli (ethereum) is chosen')
          setChain('ethereum')
          setNetwork('goerli')
        } else if (chainId === '0xaa36a7') {
          console.log('[metamask] sepolia (ethereum) is chosen')
          setChain('ethereum')
          setNetwork('sepolia')
        } else if (chainId === '0x89') {
          console.log('[metamask] mainnet (polygon) is chosen')
          setChain('polygon')
          setNetwork('mainnet')
        } else if (chainId === '0x13881') {
          console.log('[metamask] mumbai (polygon) is chosen')
          setChain('polygon')
          setNetwork('mumbai')
        } else if (chainId === '0x28') {
          console.log('[metamask] telos mainnet is chosen')
          setChain('telos')
          setNetwork('mainnet')
        } else if (chainId === '0x29') {
          console.log('[metamask] telos testnet is chosen')
          setChain('telos')
          setNetwork('testnet')
        } else {
          console.warn('[metamask] network is not supported')
        }
      } else if (chainId !== networkInfo.num) {
        console.warn('[metamask] network change is not allowed')
        logout()
        eventCallbackRef.current?.fail(
          `${networkInfo.name} network must be chosen. Wallet is disconnected.`
        )
      }
    }
  }, [])
  const handleDisconnect = useCallback((error) => {
    if (getMethod() === 'metamask') {
      logout()
      // eslint-disable-next-line no-console
      console.log(`[metamask] disconnected: ${error}`)
    }
  }, [])

  const setupListeners = (provider) => {
    provider.removeListener('accountsChanged', handleAccountsChanged)
    provider.removeListener('chainChanged', handleChainChanged)
    provider.removeListener('disconnect', handleDisconnect)
    provider.on('accountsChanged', handleAccountsChanged)
    provider.on('chainChanged', handleChainChanged)
    provider.on('disconnect', handleDisconnect)
  }

  const detectProvider = async () => {
    let detectedProvider
    let detectedAccount
    let detectedMethod
    if (getMethod() === 'walletconnect') {
      if (!wcIsActive) {
        try {
          await walletConnectV2Connector[0].activate()
        } catch (e) {
          logout()
        }
        return
      }
      if (wcIsActive) {
        if (wcChainId !== networkInfo.num) {
          logout()
          eventCallbackRef.current?.fail(
            `${networkInfo.name} network must be chosen!`
          )
          return
        }
        detectedProvider = wcProvider
        detectedAccount = wcAccounts[0].toLowerCase()
        detectedMethod = getMethod()
      } else {
        logout()
        setMethod('')
      }
      await refreshIdentity()
      // eslint-disable-next-line no-console
      console.log('[wc] session is restored')
    } else if (window.sessionStorage.getItem('web3Method') === 'metamask') {
      if (mmChainId !== networkInfo.num) {
        logout()
        eventCallbackRef.current?.fail(
          `${networkInfo.name} network must be chosen!`
        )
        return
      }
      detectedProvider = mmProvider.provider
      detectedAccount = mmAccounts[0].toLowerCase()
      detectedMethod = getMethod()
      await refreshIdentity()
      // eslint-disable-next-line no-console
      console.log('[metamask] session is restored')
    } else {
      return
    }
    dispatch({
      type: WALLET_CONNECTED,
      payload: {
        provider: detectedProvider,
        account: detectedAccount,
        method: detectedMethod
      }
    })
  }

  const initMetamask = async () => {
    const mmProvider0 = mmProvider.provider
    if (!mmProvider0) {
      return
    }
    const chainId = mmChainId
    console.log({ expectedChainId: networkInfo.num, currentChainId: chainId })
    if (chainId !== networkInfo.num) {
      eventCallbackRef.current?.fail(
        `${networkInfo.name} network must be chosen!`
      )
      return
    }
    const accounts = mmAccounts
    if (accounts.length === 0) {
      eventCallbackRef.current?.fail(
        `Please setup your MetaMask wallet properly`
      )
      return
    }
    // let's drop any existing WC connections
    try {
      await walletConnectV2Connector[0].deactivate()
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e)
    }
    setMethod('metamask')
    dispatch({
      type: WALLET_CONNECTED,
      payload: {
        provider: mmProvider0,
        account: accounts[0].toLowerCase(),
        method: getMethod()
      }
    })
    loginWallet({
      provider: mmProvider0,
      signMessage,
      account: accounts[0].toLowerCase(),
      login,
      logout
    })
  }

  const initWalletConnect = async () => {
    try {
      setWCLoginReqDue(WC_LOGIN_TIMEOUT + Date.now())
      setTimeout(async () => {
        const weHaveToken = Boolean(storage.get(STORAGE_KEYS.SKEPTIC_TOKEN))
        console.log(`[wc] have we receievd a token? ${weHaveToken}`)
        if (!weHaveToken) {
          logout()
        }
      }, WC_LOGIN_TIMEOUT)
      if (!wcIsActive) {
        await walletConnectV2Connector[0].activate()
      }
      if (wcChainId !== networkInfo.num) {
        eventCallbackRef.current?.fail(
          `${networkInfo.name} network must be chosen!`
        )
        return
      }
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e)
      setWCLoginReqDue(0)
    }
  }

  useEffect(() => {
    console.log(`[wallet] network changed: ${network} (${chain})`)
    const info = getNetworkInfo(chain, network)
    setNetworkInfo(info)
    setRpcURL(chains[info.num].urls[0])
  }, [chain, network])

  useEffect(() => {
    if (mmIsActive) {
      setupListeners(mmProvider.provider)
      window.mmListenersAreSet = true
    }
    if (wcIsActive) {
      setupListeners(wcProvider.provider)
      window.wcListenersAreSet = true
    }
    detectProvider()
    // eslint-disable-next-line
  }, [mmIsActive, wcIsActive])

  useEffect(() => {
    if (isWalletConnected && getMethod() === '') {
      logout()
    }
  }, [isWalletConnected, state.account])

  useEffect(() => {
    if (wcIsActive) {
      setMethod('walletconnect')
      dispatch({
        type: WALLET_CONNECTED,
        payload: {
          provider: wcProvider.provider,
          account: wcAccounts[0].toLowerCase(),
          method: getMethod()
        }
      })
      if (!isWalletConnected) {
        if (wcChainId !== networkInfo.num) {
          logout()
          eventCallbackRef.current?.fail(
            `${networkInfo.name} network must be chosen!`
          )
          return
        }
        loginWallet(
          {
            provider: wcProvider.provider,
            signMessage,
            account: wcAccounts[0].toLowerCase(),
            login,
            logout
          },
          () => {
            setWCLoginReqDue(0)
          }
        )
      }
    }
    // eslint-disable-next-line
  }, [wcIsActive, wcLoginReqDue])

  const W3ContextState = useMemo(
    () => ({
      logout,
      setOnFail,
      emailVerificationRetryDue,
      setOnSuccess,
      initMetamask,
      wcLoginReqDue,
      isMetaMaskInstalled: mmIsActive,
      disconnectWallet,
      initWalletConnect,
      isWalletConnected,
      isWaitingForLogin,
      method: state.method,
      account: state.account,
      provider: state.provider,
      signMessage,
      setSignMessage,
      network,
      networkInfo,
      setNetwork,
      infuraId,
      rpcURL,
      token,
      identity,
      refreshIdentity,
      isRefreshingIdentity,
      updateIdentity,
      deleteIdentityFields,
      isUpdatingIdentity,
      readBalances,
      isReadingBalances,
      sendEmailVerificationCode,
      isSendingEmailVerificationCode,
      verifyEmailVerificationCode,
      isVerifyingEmailVerificationCode,
      addPostalAddress,
      isAddingPostalAddress,
      updatePostalAddress,
      isUpdatingPostalAddress,
      deletePostalAddress,
      isDeletingPostalAddress,
      readPostalAddresses,
      readPostalAddressById,
      isReadingPostalAddresses
    }),
    [
      state,
      logout,
      emailVerificationRetryDue,
      initMetamask,
      wcLoginReqDue,
      mmIsActive,
      disconnectWallet,
      initWalletConnect,
      isWaitingForLogin,
      isWalletConnected,
      signMessage,
      network,
      rpcURL,
      token,
      identity,
      refreshIdentity,
      isRefreshingIdentity,
      updateIdentity,
      deleteIdentityFields,
      isUpdatingIdentity,
      readBalances,
      isReadingBalances,
      sendEmailVerificationCode,
      isSendingEmailVerificationCode,
      verifyEmailVerificationCode,
      isVerifyingEmailVerificationCode,
      addPostalAddress,
      isAddingPostalAddress,
      updatePostalAddress,
      isUpdatingPostalAddress,
      deletePostalAddress,
      isDeletingPostalAddress,
      readPostalAddresses,
      readPostalAddressById,
      isReadingPostalAddresses
    ]
  )

  return (
    <WalletContext.Provider value={W3ContextState}>
      {children}
    </WalletContext.Provider>
  )
}
export const SkepticProvider = ({
  infuraId,
  walletConnectV2ProjectId,
  servicesBaseURL,
  startingChain,
  startingNetwork,
  allowNetworkChange,
  signMessage,
  children
}) => {
  const chains = getChains(infuraId)

  const metaMaskConnector = getMetaMaskConnector()
  metaMaskConnector[0].connectEagerly().catch((e) => console.error)

  const walletConnectV2Connector = getWalletConnectV2Connector({
    projectId: walletConnectV2ProjectId
  })
  walletConnectV2Connector[0].connectEagerly().catch((e) => console.error)

  return (
    <Web3ReactProvider
      connectors={[metaMaskConnector, walletConnectV2Connector]}
    >
      <WalletProvider
        servicesBaseURL={servicesBaseURL}
        infuraId={infuraId}
        chains={chains}
        startingChain={startingChain}
        startingNetwork={startingNetwork}
        allowNetworkChange={allowNetworkChange}
        signMessage={signMessage}
        metaMaskConnector={metaMaskConnector}
        walletConnectV2Connector={walletConnectV2Connector}
      >
        {children}
      </WalletProvider>
    </Web3ReactProvider>
  )
}

WalletProvider.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ]).isRequired
}
