const axios = require('axios');
const { service } = require('./service');

const _getMoralisChain = (chain, network) => {
  if (chain === 'ethereum') {
    if (network === 'mainnet') {
      return 'eth';
    } else if (network === 'rinkeby') {
      return 'rinkeby';
    } else if (network === 'goerli') {
      return 'goerli';
    }
  } else if (chain === 'polygon') {
    if (network === 'mainnet') {
      return 'polygon';
    } else if (network === 'mumbai') {
      return 'mumbai';
    }
  }
  throw `not supported chain and network: ${chain}, ${network}`;
};

const getTokens = async (address, contractAddress, { chain, network }) => {
  const moralisApiURL = service.getMoralisApiURL();
  const moralisApiKey = service.getMoralisApiKey();
  const moralisChain = _getMoralisChain(chain, network);
  const resp = await axios.get(
    `${moralisApiURL}/${address}/nft/${contractAddress}?chain=${moralisChain}&format=decimal`,
    {
      headers: {
        'X-API-Key': moralisApiKey,
      },
    }
  );
  return resp.data.result
    .map((token) => ({ ...token, metadata: JSON.parse(token.metadata) }));
};

module.exports = {
  nftService: {
    getTokens,
  }
};

