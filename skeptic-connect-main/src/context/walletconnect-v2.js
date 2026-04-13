import { initializeConnector } from '@web3-react/core'
import { WalletConnect as WalletConnectV2 } from '@web3-react/walletconnect-v2'
import { getChains } from './chains.js'

export const getConnector = ({ projectId }) =>
  initializeConnector(
    (actions) =>
      new WalletConnectV2({
        actions,
        options: {
          projectId,
          chains: [1],
          showQrModal: true
        }
      })
  )
