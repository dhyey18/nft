import { WALLET_CONNECTED, ACCOUNT_CHANGED } from './constants'

export const walletReducer = (state, action) => {
  switch (action.type) {
    case WALLET_CONNECTED:
      return {
        ...state,
        provider: action.payload.provider,
        account: action.payload.account,
        method: action.payload.method
      }
    case ACCOUNT_CHANGED:
      return {
        ...state,
        account: action.payload.account
      }
    default:
      return state
  }
}
