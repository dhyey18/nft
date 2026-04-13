export const getChains = (infuraId) => {
  return {
    1: {
      urls: [`https://mainnet.infura.io/v3/${infuraId}`],
      name: 'Ethereum Mainnet'
    },
    5: {
      urls: [`https://goerli.infura.io/v3/${infuraId}`],
      name: 'Görli'
    },
    11155111: {
      urls: [`https://sepolia.infura.io/v3/${infuraId}`],
      name: 'Sepolia'
    },
    137: {
      urls: [`https://polygon.infura.io/v3/${infuraId}`],
      name: 'Polygon Mainnet'
    },
    80001: {
      urls: [`https://mumbai.infura.io/v3/${infuraId}`],
      name: 'Polygon Mumbai'
    },
    40: {
      urls: ['https://mainnet.telos.net/evm'],
      name: 'Telos EVM Mainnet'
    },
    41: {
      urls: ['https://testnet.telos.net/evm'],
      name: 'Telos EVM Testnet'
    }
  }
}

export const getNetworkInfo = (chainArg, networkArg) => {
  // console.log(`getNetworkInfo: ${networkArg} (${chainArg})`)
  const chain = chainArg?.toLowerCase()
  const network = networkArg?.toLowerCase()
  if (network === 'mainnet') {
    if (chain === 'ethereum') {
      return {
        chain: 'ethereum',
        name: 'Ethereum Mainnet',
        hex: '0x1',
        num: 1
      }
    }
    if (chain === 'polygon') {
      return {
        chain: 'polygon',
        name: 'Polygon Mainnet',
        hex: '0x89',
        num: 137
      }
    }
  }
  if (chain === 'ethereum' && (network === 'eth' || network === 'ethereum')) {
    return {
      chain: 'ethereum',
      name: 'Ethereum Mainnet',
      hex: '0x1',
      num: 1
    }
  }
  if (chain === 'ethereum' && network === 'rinkeby') {
    return {
      chain: 'ethereum',
      name: 'Ethereum Rinkeby (Test Network)',
      hex: '0x4',
      num: 4
    }
  }
  if (chain === 'ethereum' && network === 'goerli') {
    return {
      chain: 'ethereum',
      name: 'Ethereum Goerli (Test Network)',
      hex: '0x5',
      num: 5
    }
  }
  if (chain === 'ethereum' && network === 'sepolia') {
    return {
      chain: 'ethereum',
      name: 'Ethereum Sepolia (Test Network)',
      hex: '0xaa36a7',
      num: 11155111
    }
  }
  if (chain === 'polygon' && (network === 'polygon' || network === 'matic')) {
    return {
      chain: 'polygon',
      name: 'Polygon Mainnet',
      hex: '0x89',
      num: 137
    }
  }
  if (chain === 'polygon' && network === 'mumbai') {
    return {
      chain: 'polygon',
      name: 'Polygon Mumbai (Test Network)',
      hex: '0x13881',
      num: 80001
    }
  }
  if (chain === 'telos' && network === 'mainnet') {
    return {
      chain: 'telos',
      name: 'Telos EVM Mainnet',
      hex: '0x28',
      num: 40
    }
  }
  if (chain === 'telos' && network === 'testnet') {
    return {
      chain: 'telos',
      name: 'Telos EVM Testnet',
      hex: '0x29',
      num: 41
    }
  }
  // eslint-disable-next-line no-console
  console.error(`Unsupported network: ${networkArg} (${chainArg})`)
  return null
}
