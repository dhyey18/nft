const Web3 = require('web3');
const logger = require('../../../logger');
const { validateChain, validateNetwork } = require('../validators');

let infuraProjectId;
let providers;

// moralis vars
let moralisApiURL = '';
let moralisApiKey = '';

const _getInfuraNetwork = ({ chain, network }) => {
  if (chain === 'ethereum') {
    return network;
  } else if (chain === 'polygon') {
    return `polygon-${network}`;
  }
};

const init = async () => {
  moralisApiURL = process.env.MORALIS_API_URL;
  if (!moralisApiURL) {
    console.error('MORALIS_API_URL is not set');
    process.exit(1);
  }
  moralisApiKey = process.env.MORALIS_API_KEY;
  if (!moralisApiKey) {
    console.error('MORALIS_API_KEY is not set');
    process.exit(1);
  }
  infuraProjectId = process.env.INFURA_PROJECT_ID;
  if (!infuraProjectId) {
    console.error('INFURA_PROJECT_ID is not set');
    process.exit(1);
  }
  providers = {};
  [
    { chain: 'ethereum', network: 'mainnet' },
    { chain: 'ethereum', network: 'rinkeby' },
    { chain: 'ethereum', network: 'goerli' },
    { chain: 'polygon', network: 'mainnet' },
    { chain: 'polygon', network: 'mumbai' },
  ].forEach((chainNetwork) => {
    if (!providers[chainNetwork.chain]) {
      providers[chainNetwork.chain] = {};
    }
    if (!providers[chainNetwork.chain][chainNetwork.network]) {
      providers[chainNetwork.chain][chainNetwork.network] = new Web3(
        new Web3.providers.HttpProvider(
          `https://${_getInfuraNetwork(chainNetwork)}.infura.io/v3/${infuraProjectId}`)
      );
      logger.info(
        `provider is initialied: { chain: ${chainNetwork.chain}, network: ${chainNetwork.network} }`);
    }
  });
  logger.info('onchain service is initialized');
};

const getProvider = (chain, network) => {
  validateChain(chain);
  validateNetwork(chain, network);
  if (!providers[chain]) {
    throw `chain '${chain} does NOT have any provider`;
  }
  const provider = providers[chain][network];
  if (!provider) {
    throw `network '${network}' on chain '${chain}' does NOT have any provider`;
  }
  return provider;
};

const getMoralisApiURL = () => {
  return moralisApiURL;
};

const getMoralisApiKey = () => {
  return moralisApiKey;
};

module.exports = {
  service: {
    init,
    getProvider,
    getMoralisApiURL,
    getMoralisApiKey,
  }
};
