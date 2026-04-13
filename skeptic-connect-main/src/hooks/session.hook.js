import { useState, useEffect } from 'react'
import { storage, STORAGE_KEYS } from '../services/storage.service'
import { withRecaptcha } from '../hoc/recaptcha.hoc'
import { useIsMount } from './helpers.hook'

export const useSession = ({
  chain: extChain,
  network,
  servicesBaseURL,
  onSuccess,
  onFailed,
  onLogout,
  alertSuccess,
  alertFail
}) => {
  const [token, setToken] = useState(storage.get(STORAGE_KEYS.SKEPTIC_TOKEN))
  const [identity, setIdentity] = useState(null)
  const [isWaitingForLogin, setIsWaitingForLogin] = useState(false)
  const [emailVerificationRetryDue, setEmailVerificationRetryDue] = useState(0)
  const [isRefreshingIdentity, setIsRefreshingIdentity] = useState(false)
  const [isUpdatingIdentity, setIsUpdatingIdentity] = useState(false)
  const [isReadingBalances, setIsReadingBalances] = useState(false)
  const [isSendingEmailVerificationCode, setIsSendingEmailVerificationCode] =
    useState(false)
  const [
    isVerifyingEmailVerificationCode,
    setIsVerifyingEmailVerificationCode
  ] = useState(false)
  const [address, setAddress] = useState(
    storage.get(STORAGE_KEYS.WALLET_ADDRESS)
  )
  const [chain, setChain] = useState('')
  const [chainNetwork, setChainNetwork] = useState('')
  const [isAddingPostalAddress, setIsAddingPostalAddress] = useState(false)
  const [isUpdatingPostalAddress, setIsUpdatingPostalAddress] = useState(false)
  const [isDeletingPostalAddress, setIsDeletingPostalAddress] = useState(false)
  const [isReadingPostalAddresses, setIsReadingPostalAddresses] =
    useState(false)

  const isMount = useIsMount()
  useEffect(() => {
    if (isMount) {
      handleNetworkChange(extChain, network)
    } else {
      logout()
      handleNetworkChange(extChain, network)
    }
  }, [extChain, network])

  const handleNetworkChange = (chainArg, networkArg) => {
    const chain2 = chainArg?.toLowerCase()
    const network = networkArg?.toLowerCase()

    console.log(`[session] network changed: ${network} (${chain2})`)

    setChain('')
    setChainNetwork('')
    if (network === 'mainnet') {
      setChain(chain2)
      setChainNetwork('mainnet')
    } else if (
      chain === 'ethereum' &&
      (network === 'eth' || network === 'ethereum')
    ) {
      setChain('ethereum')
      setChainNetwork('mainnet')
    } else if (chain2 === 'ethereum' && network === 'rinkeby') {
      setChain('ethereum')
      setChainNetwork('rinkeby')
    } else if (chain2 === 'ethereum' && network === 'goerli') {
      setChain('ethereum')
      setChainNetwork('goerli')
    } else if (chain2 === 'ethereum' && network === 'sepolia') {
      setChain('ethereum')
      setChainNetwork('sepolia')
    } else if (
      chain2 === 'polygon' &&
      (network === 'polygon' || network === 'matic')
    ) {
      setChain('polygon')
      setChainNetwork('mainnet')
    } else if (chain2 === 'polygon' && network === 'mumbai') {
      setChain('polygon')
      setChainNetwork('mumbai')
    } else if (chain2 === 'telos' && network === 'mainnet') {
      setChain('telos')
      setChainNetwork('mainnet')
    } else if (chain2 === 'telos' && network === 'testnet') {
      setChain('telos')
      setChainNetwork('testnet')
    } else {
      alertFail(`unsupported network: ${network} (${chain2})`)
    }
  }

  const login = async ({ sig, claimedAddress, msg }) => {
    const fn = async (rcToken) => {
      setIsWaitingForLogin(true)
      try {
        const resp = await window.fetch(`${servicesBaseURL}/auth/wallet`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            message: msg,
            signature: sig,
            crypto_address: {
              address: claimedAddress,
              chain,
              type: 'account'
            },
            network: chainNetwork,
            rc_token: rcToken
          })
        })
        if (resp.status !== 200) {
          throw new Error('Something went wrong')
        }
        const receivedToken = await resp.json()
        setIsWaitingForLogin(false)
        setToken(receivedToken)
        setAddress(claimedAddress)
        storage.set(STORAGE_KEYS.SKEPTIC_TOKEN, receivedToken)
        storage.set(STORAGE_KEYS.WALLET_ADDRESS, claimedAddress)

        setTimeout(async () => {
          await refreshIdentity()
        }, 300)

        alertSuccess('You have been successfully logged in')
        onSuccess?.(resp)
      } catch (err) {
        alertFail('Login failed')
        setIsWaitingForLogin(false)
        setToken('')
        onFailed?.(msg)
      }
    }

    if (window.DISABLE_RECAPTCHA) {
      await fn('test')
    } else {
      const fn2 = withRecaptcha('authenticateWalletAction', async (rcToken) => {
        await fn(rcToken)
      })
      await fn2()
    }
  }

  const refreshIdentity = async () => {
    try {
      setIsRefreshingIdentity(true)
      const resp = await window.fetch(`${servicesBaseURL}/identity/self`, {
        method: 'GET',
        headers: {
          'X-Skeptic-Token': storage.get(STORAGE_KEYS.SKEPTIC_TOKEN)
        }
      })
      if (resp.status !== 200) {
        throw new Error('Something went wrong')
      }
      const identity = await resp.json()
      setIdentity(identity)
      setIsRefreshingIdentity(false)
      return identity
    } catch (err) {
      setIsRefreshingIdentity(false)
      alertFail('Error while reading identity')
    }
  }

  const updateIdentity = async (newIdentity) => {
    setIsUpdatingIdentity(true)

    const fn = async (rcToken) => {
      try {
        const resp = await window.fetch(`${servicesBaseURL}/identity/self`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Skeptic-Token': storage.get(STORAGE_KEYS.SKEPTIC_TOKEN)
          },
          body: JSON.stringify({
            rc_token: rcToken,
            identity: newIdentity
          })
        })
        if (resp.status !== 200) {
          throw new Error('Something went wrong')
        }
        setIsUpdatingIdentity(false)
      } catch (err) {
        setIsUpdatingIdentity(false)
        if (window.DUMP_ERRORS) {
          console.error(err)
        }
        alertFail('Error while updating identity')
      }
    }

    try {
      if (window.DISABLE_RECAPTCHA) {
        await fn('test')
      } else {
        const fn2 = withRecaptcha(
          'updateSelfIdentityAction',
          async (rcToken) => {
            await fn(rcToken)
          }
        )
        await fn2()
      }
    } catch (err) {
      console.error(err)
      setIsUpdatingIdentity(false)
    }
  }

  const deleteIdentityFields = async (fields) => {
    setIsUpdatingIdentity(true)

    const fn = async (rcToken) => {
      try {
        const resp = await window.fetch(`${servicesBaseURL}/identity/self`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            'X-Skeptic-Token': storage.get(STORAGE_KEYS.SKEPTIC_TOKEN)
          },
          body: JSON.stringify({
            rc_token: rcToken,
            fields
          })
        })
        if (resp.status !== 200) {
          throw new Error('Something went wrong')
        }
        setIsUpdatingIdentity(false)
      } catch (err) {
        setIsUpdatingIdentity(false)
        if (window.DUMP_ERRORS) {
          console.error(err)
        }
        alertFail('Error while deleteing identity fields')
      }
    }

    try {
      if (window.DISABLE_RECAPTCHA) {
        await fn('test')
      } else {
        const fn2 = withRecaptcha(
          'deleteSelfIdentityFieldsAction',
          async (rcToken) => {
            await fn(rcToken)
          }
        )
        await fn2()
      }
    } catch (err) {
      console.error(err)
      setIsUpdatingIdentity(false)
    }
  }

  const sendEmailVerificationCode = async () => {
    setIsSendingEmailVerificationCode(true)

    const fn = async (rcToken) => {
      try {
        const resp = await window.fetch(
          `${servicesBaseURL}/kyc/email/send-verification-code`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'X-Skeptic-Token': token
            },
            body: JSON.stringify({ rc_token: rcToken })
          }
        )
        if (resp.status !== 200) {
          if (window.DUMP_ERRORS) {
            console.error(resp)
          }
          throw new Error('Something went wrong')
        }
        const respObj = await resp.json()
        setEmailVerificationRetryDue(
          Date.now() / 1000 + respObj.retry_after_sec
        )
        setIsSendingEmailVerificationCode(false)
        alertSuccess('Email verification code is sent')
      } catch (err) {
        setIsSendingEmailVerificationCode(false)
        if (window.DUMP_ERRORS) {
          console.error(err)
        }
        alertFail('Sending email verification code failed')
      }
    }

    try {
      if (window.DISABLE_RECAPTCHA) {
        await fn('test')
      } else {
        const fn2 = withRecaptcha(
          'sendEmailVerificationCodeAction',
          async (rcToken) => {
            await fn(rcToken)
          }
        )
        await fn2()
      }
    } catch (err) {
      setIsSendingEmailVerificationCode(false)
      console.error(err)
    }
  }

  const verifyEmailVerificationCode = async (
    { code, isEmailMarketingAllowed },
    cb
  ) => {
    setIsVerifyingEmailVerificationCode(true)

    const fn = async (rcToken) => {
      try {
        const resp = await window.fetch(
          `${servicesBaseURL}/kyc/email/verify-verification-code`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'X-Skeptic-Token': token
            },
            body: JSON.stringify({ code, rc_token: rcToken })
          }
        )
        if (resp.status !== 200) {
          if (window.DUMP_ERRORS) {
            console.error(resp)
          }
          throw new Error('Something went wrong')
        }
        await updateIdentity({
          project_settings: {
            email_marketing_allowed: isEmailMarketingAllowed ? 'true' : 'false'
          }
        })
        await cb()
        setIsVerifyingEmailVerificationCode(false)
        alertSuccess('Email verification code is verified successfully')
      } catch (err) {
        setIsVerifyingEmailVerificationCode(false)
        if (window.DUMP_ERRORS) {
          console.error(err)
        }
        alertFail('Verifying email verification code failed')
      }
    }

    try {
      if (window.DISABLE_RECAPTCHA) {
        await fn('test')
      } else {
        const fn2 = withRecaptcha(
          'verifyEmailVerificationCodeAction',
          async (rcToken) => {
            await fn(rcToken)
          }
        )
        await fn2()
      }
    } catch (err) {
      setIsVerifyingEmailVerificationCode(false)
      console.error(err)
    }
  }

  const readBalances = async ({
    address,
    erc20Contracts,
    nftContracts,
    chainNetworks
  }) => {
    try {
      setIsReadingBalances(true)
      const reqBody = {
        tokens: erc20Contracts.flatMap((erc20Contract) => {
          if (chainNetworks && chainNetworks.length > 0) {
            return chainNetworks.map((chainNetwork) => {
              return {
                crypto_address: {
                  address: erc20Contract.toLowerCase(),
                  chain: chainNetwork.chain.toLowerCase()
                },
                network: chainNetwork.network.toLowerCase()
              }
            })
          } else {
            return {
              crypto_address: {
                address: erc20Contract.toLowerCase(),
                chain
              },
              network: chainNetwork
            }
          }
        }),
        nfts: nftContracts.flatMap((nftContract) => {
          if (chainNetworks && chainNetworks.length > 0) {
            return chainNetworks.map((chainNetwork) => {
              return {
                crypto_address: {
                  address: nftContract.toLowerCase(),
                  chain: chainNetwork.chain.toLowerCase()
                },
                network: chainNetwork.network.toLowerCase()
              }
            })
          } else {
            return {
              crypto_address: {
                address: nftContract.toLowerCase(),
                chain
              },
              network: chainNetwork
            }
          }
        })
      }
      if (address && address.length > 0) {
        reqBody.identityAddress = {
          address: address.toLowerCase(),
          chain,
          type: 'account'
        }
      }
      if (chainNetworks && chainNetworks.length > 0) {
        reqBody.coins = chainNetworks.map((chainNetwork) => {
          return {
            chain: chainNetwork.chain.toLowerCase(),
            network: chainNetwork.network.toLowerCase()
          }
        })
      } else {
        reqBody.coins = [
          {
            chain,
            network: chainNetwork
          }
        ]
      }
      const resp = await window.fetch(`${servicesBaseURL}/identity/balances`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Skeptic-Token': storage.get(STORAGE_KEYS.SKEPTIC_TOKEN)
        },
        body: JSON.stringify(reqBody)
      })
      if (resp.status !== 200) {
        throw new Error('Something went wrong')
      }
      const balances = await resp.json()
      setIsReadingBalances(false)
      return balances
    } catch (err) {
      setIsReadingBalances(false)
      console.log(err)
      alertFail('Error while reading balances')
    }
  }

  const addPostalAddress = async (address) => {
    setIsAddingPostalAddress(true)

    const fn = async (rcToken) => {
      try {
        const resp = await window.fetch(
          `${servicesBaseURL}/postal/self/address`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'X-Skeptic-Token': token
            },
            body: JSON.stringify({ address, rc_token: rcToken })
          }
        )
        if (resp.status !== 200) {
          if (window.DUMP_ERRORS) {
            console.error(resp)
          }
          throw new Error('Something went wrong')
        }
        setIsAddingPostalAddress(false)
        alertSuccess('Postal address is added successfully')
      } catch (err) {
        setIsAddingPostalAddress(false)
        if (window.DUMP_ERRORS) {
          console.error(err)
        }
        alertFail('Adding the postal address failed')
      }
    }

    try {
      if (window.DISABLE_RECAPTCHA) {
        await fn('test')
      } else {
        const fn2 = withRecaptcha(
          'addSelfPostalAddressAction',
          async (rcToken) => {
            await fn(rcToken)
          }
        )
        await fn2()
      }
    } catch (err) {
      setIsAddingPostalAddress(false)
      console.error(err)
    }
  }

  const updatePostalAddress = async (address) => {
    setIsUpdatingPostalAddress(true)

    const fn = async (rcToken) => {
      try {
        const resp = await window.fetch(
          `${servicesBaseURL}/postal/self/address`,
          {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              'X-Skeptic-Token': token
            },
            body: JSON.stringify({ address, rc_token: rcToken })
          }
        )
        if (resp.status !== 200) {
          if (window.DUMP_ERRORS) {
            console.error(resp)
          }
          throw new Error('Something went wrong')
        }
        setIsUpdatingPostalAddress(false)
        alertSuccess('Postal address is updated successfully')
      } catch (err) {
        setIsUpdatingPostalAddress(false)
        if (window.DUMP_ERRORS) {
          console.error(err)
        }
        alertFail('Updating the postal address failed')
      }
    }

    try {
      if (window.DISABLE_RECAPTCHA) {
        await fn('test')
      } else {
        const fn2 = withRecaptcha(
          'updateSelfPostalAddressAction',
          async (rcToken) => {
            await fn(rcToken)
          }
        )
        await fn2()
      }
    } catch (err) {
      setIsUpdatingPostalAddress(false)
      console.error(err)
    }
  }

  const deletePostalAddress = async (addressId) => {
    setIsDeletingPostalAddress(true)

    const fn = async (rcToken) => {
      try {
        const resp = await window.fetch(
          `${servicesBaseURL}/postal/self/address`,
          {
            method: 'DELETE',
            headers: {
              'Content-Type': 'application/json',
              'X-Skeptic-Token': token
            },
            body: JSON.stringify({ address_id: addressId, rc_token: rcToken })
          }
        )
        if (resp.status !== 200) {
          if (window.DUMP_ERRORS) {
            console.error(resp)
          }
          throw new Error('Something went wrong')
        }
        setIsDeletingPostalAddress(false)
        alertSuccess('Postal address is deleted successfully')
      } catch (err) {
        setIsDeletingPostalAddress(false)
        if (window.DUMP_ERRORS) {
          console.error(err)
        }
        alertFail('Deleting the postal address failed')
      }
    }

    try {
      if (window.DISABLE_RECAPTCHA) {
        await fn('test')
      } else {
        const fn2 = withRecaptcha(
          'deleteSelfPostalAddressAction',
          async (rcToken) => {
            await fn(rcToken)
          }
        )
        await fn2()
      }
    } catch (err) {
      setIsDeletingPostalAddress(false)
      console.error(err)
    }
  }

  const readPostalAddresses = async () => {
    try {
      setIsReadingPostalAddresses(true)
      const resp = await window.fetch(
        `${servicesBaseURL}/postal/self/address`,
        {
          method: 'GET',
          headers: {
            'X-Skeptic-Token': storage.get(STORAGE_KEYS.SKEPTIC_TOKEN)
          }
        }
      )
      if (resp.status !== 200) {
        throw new Error('Something went wrong')
      }
      const addresses = await resp.json()
      setIsReadingPostalAddresses(false)
      return addresses
    } catch (err) {
      setIsReadingPostalAddresses(false)
      alertFail('Error while reading postal addresses')
    }
  }

  const readPostalAddressById = async (addressId) => {
    try {
      setIsReadingPostalAddresses(true)
      const resp = await window.fetch(
        `${servicesBaseURL}/postal/address/${addressId}`,
        {
          method: 'GET',
          headers: {
            'X-Skeptic-Token': storage.get(STORAGE_KEYS.SKEPTIC_TOKEN)
          }
        }
      )
      if (resp.status !== 200) {
        throw new Error('Something went wrong')
      }
      const address = await resp.json()
      setIsReadingPostalAddresses(false)
      return address
    } catch (err) {
      setIsReadingPostalAddresses(false)
      alertFail('Error while reading postal addresses')
    }
  }

  const logout = async () => {
    const token = storage.get(STORAGE_KEYS.SKEPTIC_TOKEN)
    storage.remove(STORAGE_KEYS.SKEPTIC_TOKEN)
    storage.remove(STORAGE_KEYS.WALLET_ADDRESS)
    // sessionSocket.current.emit('logout', { token })
    onLogout?.()
    await window.fetch(`${servicesBaseURL}/auth`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'X-Skeptic-Token': token
      }
    })
  }

  return {
    token,
    identity,
    login,
    logout,
    address,
    emailVerificationRetryDue,
    isWaitingForLogin,
    sendEmailVerificationCode,
    isSendingEmailVerificationCode,
    verifyEmailVerificationCode,
    isVerifyingEmailVerificationCode,
    refreshIdentity,
    isRefreshingIdentity,
    updateIdentity,
    deleteIdentityFields,
    isUpdatingIdentity,
    readBalances,
    isReadingBalances,
    addPostalAddress,
    isAddingPostalAddress,
    updatePostalAddress,
    isUpdatingPostalAddress,
    deletePostalAddress,
    isDeletingPostalAddress,
    readPostalAddresses,
    readPostalAddressById,
    isReadingPostalAddresses
  }
}
