const logger = require('../../logger');
const { makeFieldsSnakeCase } = require('../common/utils');
const { dao: appDao } = require('../common/dao/app');
const { dao: identityDao } = require('../common/dao/identity');
const { coinService } = require('../common/onchain/coins');
const { erc20Service } = require('../common/onchain/erc20');
const { nftService } = require('../common/onchain/nft');

const init = async () => {
  logger.info('identity service is initialized');
};

const getSelfIdentity = async (token) => {
  const app = await appDao.findAppById(token.appId);
  const identity = await identityDao.findIdentityById(token.identityId, app._projectId);
  identityDao._trimIdentity(identity);
  return makeFieldsSnakeCase(identity);
};

const getBalances = async (authToken, { identityAddress, coins, tokens, nfts }) => {
  const result = {};
  let address;
  if (identityAddress) {
    address = identityAddress.address;
  } else if (authToken) {
    address = authToken.currentCryptoAddress.address;
  } else {
    throw 'no address is given';
  }
  if (coins?.length > 0) {
    result.coins = [];
    for (let i = 0; i < coins.length > 0; i++) {
      const coin = coins[i];
      try {
        const balance = await coinService.getBalance(
          address,
          {
            chain: coin.chain.toLowerCase(),
            network: coin.network.toLowerCase(),
          }
        );
        result.coins.push({ ...coin, ...balance });
      } catch (err) {
        // logger.warn(err);
      }
    }
  }
  if (tokens?.length > 0) {
    result.tokens = [];
    for (let i = 0; i < tokens.length > 0; i++) {
      const token = tokens[i];
      try {
        const balance = await erc20Service.getBalance(
          address,
          token.crypto_address.address,
          {
            chain: token.crypto_address.chain.toLowerCase(),
            network: token.network.toLowerCase(),
          }
        );
        result.tokens.push({ contract: token, ...balance });
      } catch (err) {
        // logger.warn(err);
      }
    }
  }
  if (nfts?.length > 0) {
    result.nfts = [];
    for (let i = 0; i < nfts.length > 0; i++) {
      const nft = nfts[i];
      try {
        const tokens = await nftService.getTokens(
          address,
          nft.crypto_address.address,
          {
            chain: nft.crypto_address.chain.toLowerCase(),
            network: nft.network.toLowerCase(),
          }
        );
        result.nfts.push({ contract: nft, tokens });
      } catch (err) {
        // logger.warn(err);
      }
    }
  }
  return result;
};

const updateSelfIdentity = async (token, identity) => {
  const app = await appDao.findAppById(token.appId);
  await identityDao.updateIdentityProfileInfoById(token.identityId, app, identity);
};

const deleteSelfIdentityFields = async (token, fieldsToDelete) => {
  await identityDao.deleteIdentityFieldsById(token.identityId, fieldsToDelete);
};

const searchTFML = async (app, queries) => {
  const identities = await identityDao.searchTFML(app._projectId, queries);
  const treatedIdentities = identities.map((identity) => {
    identityDao._trimIdentity(identity);
    return makeFieldsSnakeCase(identity);
  });
  return treatedIdentities;
};

const searchReferral = async (app, referralCode) => {
  let identity = await identityDao.searchReferral(app._projectId, referralCode);
  if (identity) {
    identityDao._trimIdentity(identity);
    identity = makeFieldsSnakeCase(identity);
  }
  return identity;
};

module.exports = {
  service: {
    init,
    getSelfIdentity,
    getBalances,
    updateSelfIdentity,
    deleteSelfIdentityFields,
    searchTFML,
    searchReferral,
  }
};
