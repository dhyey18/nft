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
import { useWeb3React, Web3ReactProvider } from '@web3-react/core'
import { WalletConnectConnector } from '@web3-react/walletconnect-connector'
import { ethers } from 'ethers'
import PropTypes from 'prop-types'
import { walletReducer } from './wallet.reducer'
import { WALLET_CONNECTED, ACCOUNT_CHANGED } from './constants'
import { useSession } from '../hooks/session.hook'
import { storage, STORAGE_KEYS } from '../services/storage.service'

const WalletContext = createContext()

function getLibrary(provider) {
  console.log('instantiating the ethers web3 provider ...')
  const library = new ethers.providers.Web3Provider(provider)
  library.pollingInterval = 12000
  return library
}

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

const getNetworkInfo = (networkArg) => {
  const network = networkArg?.toLowerCase()
  if (
    network === 'eth' ||
    network === 'ethereum' ||
    network === 'mainnet' ||
    network === 'main'
  ) {
    return {
      chain: 'ethereum',
      name: 'Ethereum Mainnet',
      hex: '0x1',
      num: 1
    }
  }
  if (network === 'rinkeby') {
    return {
      chain: 'ethereum',
      name: 'Ethereum Rinkeby',
      hex: '0x4',
      num: 4
    }
  }
  if (network === 'goerli') {
    return {
      chain: 'ethereum',
      name: 'Ethereum Goerli',
      hex: '0x5',
      num: 5
    }
  }
  // eslint-disable-next-line no-console
  console.error(`Unsupported network: ${networkArg}`)
  return null
}

const WC_LOGIN_TIMEOUT = 2 * 60 * 1000 // 2 minutes

const loginMetamask = async ({
  provider,
  signMessage,
  account,
  login,
  logout
}) => {
  const address = account.toLowerCase()
  const msg = signMessage
  const msgBytes = ethers.utils.toUtf8Bytes(msg)
  const msgHex = ethers.utils.hexlify(msgBytes)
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
    })
    .catch((error) => {
      logout()
      console.error(error)
    })
}

const loginWalletConnect = async (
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
    try {
      // console.log('signing with wc ...');
      const result = await provider.connector.signPersonalMessage([
        msgHex,
        address
      ])
      await login({
        claimedAddress: address,
        msg: msgHex,
        sig: result
      })
    } catch (e) {
      console.error(e)
      // toast.error(`${e}`);
    } finally {
      cb?.()
    }
  }, 1000)
}

const setMethod = (method) => {
  window.sessionStorage.setItem('web3Method', method)
}

const getMethod = () => window.sessionStorage.getItem('web3Method')

const getMetaMaskProvider = () => {
  if (!window?.ethereum?.providers) {
    return window?.ethereum
  }
  return window.ethereum?.providers?.find((provider) => provider.isMetaMask)
}

export const isMetaMaskInstalled = () => getMetaMaskProvider() !== undefined

const WalletProvider = ({
  infuraId,
  servicesBaseURL,
  startingNetwork,
  allowNetworkChange,
  signMessage: signMessageArg,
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

  const [isWalletConnected, setIsWalletConnected] = useState(
    Boolean(storage.get(STORAGE_KEYS.SKEPTIC_TOKEN))
  )

  const [network, setNetwork] = useState(startingNetwork?.toLowerCase())
  const [networkInfo, setNetworkInfo] = useState(
    getNetworkInfo(startingNetwork)
  )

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
    network,
    servicesBaseURL,
    onSuccess: () => setIsWalletConnected(true),
    onFailed: () => setIsWalletConnected(false),
    onLogout: () => setIsWalletConnected(false),
    alertSuccess: eventCallbackRef.current?.success,
    alertFail: eventCallbackRef.current?.fail
  })

  const { library, account, activate, deactivate, active } = useWeb3React()

  const [wcLoginReqDue, setWCLoginReqDue] = useState(false)

  const [signMessage, setSignMessage] = useState(signMessageArg)

  const RPC_URLS = {
    1: `https://mainnet.infura.io/v3/${infuraId}`,
    4: `https://rinkeby.infura.io/v3/${infuraId}`,
    5: `https://goerli.infura.io/v3/${infuraId}`
  }
  const [rpcURL, setRpcURL] = useState('')
  const [walletconnect, setWalletconnect] = useState(null)

  const disconnectWallet = async () => {
    try {
      await deactivate(walletconnect)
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
          console.log('[metamask] mainnet is chosen')
          setNetwork('ethereum')
        } else if (chainId === '0x4') {
          console.log('[metamask] rinkeby is chosen')
          setNetwork('rinkeby')
        } else if (chainId === '0x5') {
          console.log('[metamask] goerli is chosen')
          setNetwork('goerli')
        } else {
          console.warn('[metamask] network is not supported')
        }
      } else if (chainId !== networkInfo.hex) {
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

  const setupMetamaskListeners = () => {
    const mmProvider = getMetaMaskProvider()
    if (!mmProvider) {
      return
    }
    mmProvider.removeListener('accountsChanged', handleAccountsChanged)
    mmProvider.removeListener('chainChanged', handleChainChanged)
    mmProvider.removeListener('disconnect', handleDisconnect)
    mmProvider.on('accountsChanged', handleAccountsChanged)
    mmProvider.on('chainChanged', handleChainChanged)
    mmProvider.on('disconnect', handleDisconnect)
  }

  const detectProvider = async () => {
    let detectedProvider
    let detectedAccount
    let detectedMethod
    if (getMethod() === 'walletconnect') {
      if (!library) {
        try {
          await activate(walletconnect)
        } catch (e) {
          logout()
        }
        return
      }
      if (active) {
        detectedProvider = library.provider
        detectedAccount = account.toLowerCase()
        detectedMethod = getMethod()
      } else {
        logout()
        setMethod('')
      }
      await refreshIdentity()
      // eslint-disable-next-line no-console
      console.log('[wc] session is restored')
    } else if (window.sessionStorage.getItem('web3Method') === 'metamask') {
      const mmProvider = getMetaMaskProvider()
      const chainId = await mmProvider.request({ method: 'eth_chainId' })
      if (chainId !== networkInfo.hex) {
        logout()
        eventCallbackRef.current?.fail(
          `${networkInfo.name} network must be chosen!`
        )
        return
      }
      const accounts = await mmProvider.request({
        method: 'eth_requestAccounts'
      })
      detectedProvider = mmProvider
      detectedAccount = accounts[0].toLowerCase()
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
    const mmProvider = getMetaMaskProvider()
    if (!mmProvider) {
      return
    }
    const chainId = await mmProvider.request({ method: 'eth_chainId' })
    if (chainId !== networkInfo.hex) {
      eventCallbackRef.current?.fail(
        `${networkInfo.name} network must be chosen!`
      )
      return
    }
    const accounts = await mmProvider.request({
      method: 'eth_requestAccounts'
    })
    if (accounts.length === 0) {
      eventCallbackRef.current?.fail(
        `Please setup your MetaMask wallet properly`
      )
      return
    }
    // let's drop any existing WC connections
    try {
      await deactivate(walletconnect)
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e)
    }
    setMethod('metamask')
    dispatch({
      type: WALLET_CONNECTED,
      payload: {
        provider: mmProvider,
        account: accounts[0].toLowerCase(),
        method: getMethod()
      }
    })
    loginMetamask({
      provider: mmProvider,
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
      if (!active) {
        await activate(walletconnect)
      }
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e)
      setWCLoginReqDue(0)
    }
  }

  useEffect(() => {
    console.log('[wallet] network changed: ' + network)
    const info = getNetworkInfo(network)
    setNetworkInfo(info)
    setRpcURL(RPC_URLS[info.num])
    setWalletconnect(
      new WalletConnectConnector({
        RPC_URLS,
        network: info.chain,
        chainId: info.num,
        qrcode: true
      })
    )
  }, [network])

  useEffect(() => {
    if (isMetaMaskInstalled() && !window.metamaskListenersAreSet) {
      setupMetamaskListeners()
      window.metamaskListenersAreSet = true
    }
    detectProvider()
    // eslint-disable-next-line
  }, [library])

  useEffect(() => {
    if (isWalletConnected && getMethod() === '') {
      logout()
    }
  }, [isWalletConnected, state.account])

  useEffect(() => {
    if (library && active) {
      setMethod('walletconnect')
      dispatch({
        type: WALLET_CONNECTED,
        payload: {
          provider: library.provider,
          account: account.toLowerCase(),
          method: getMethod()
        }
      })
      if (!isWalletConnected) {
        loginWalletConnect(
          {
            provider: library.provider,
            signMessage,
            account: account.toLowerCase(),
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
  }, [active, wcLoginReqDue])

  const W3ContextState = useMemo(
    () => ({
      logout,
      setOnFail,
      emailVerificationRetryDue,
      setOnSuccess,
      initMetamask,
      wcLoginReqDue,
      isMetaMaskInstalled,
      disconnectWallet,
      initWalletConnect,
      isWalletConnected,
      isWaitingForLogin,
      method: state.method,
      account: state.account,
      provider: state.provider,
      signMessage,
      setSignMessage,
      library,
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
      isMetaMaskInstalled,
      disconnectWallet,
      initWalletConnect,
      isWaitingForLogin,
      isWalletConnected,
      library,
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
  servicesBaseURL,
  startingNetwork,
  allowNetworkChange,
  signMessage,
  children
}) => {
  return (
    <Web3ReactProvider getLibrary={getLibrary}>
      <WalletProvider
        infuraId={infuraId}
        servicesBaseURL={servicesBaseURL}
        startingNetwork={startingNetwork}
        allowNetworkChange={allowNetworkChange}
        signMessage={signMessage}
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
