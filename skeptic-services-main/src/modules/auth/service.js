const EthCrypto = require('eth-crypto');
const logger = require('../../logger');
const { now, makeFieldsSnakeCase, getAuthToken } = require('../common/utils');
const { service: redis } = require('../common/redis/service');
const { dao: appDao } = require('../common/dao/app');
const { dao: identityDao } = require('../common/dao/identity');
const { sessionTimeout } = require('../../config');

const getTokenValue = (cryptoAddress, token, identity, app) => {
  return JSON.stringify({
    time: now(),
    token,
    currentCryptoAddress: cryptoAddress,
    identityId: identity._id,
    appId: app._id,
  });
};

let disableDelayPerRequest;

const init = async () => {
  disableDelayPerRequest = process.env.DISABLE_DELAY_PER_REQUEST;
  if (disableDelayPerRequest) {
    logger.warn('[WARNING] "delay per request" is disabled');
  }
  logger.info('auth service is initialized');
};

const authenticateWallet = async (app, { message, signature, cryptoAddress }) => {
  let sig = Buffer.from(signature.substring(2), 'hex');
  if (sig[64] === 0 || sig[64] === 1) {
    sig[64] += 27;
  }
  let sig2 = '0x' + sig.toString('hex');
  let msg = Buffer.from(message.substring(2), 'hex').toString('ascii');
  const signer = EthCrypto.recover(
    sig2,
    EthCrypto.hash.keccak256(`\x19Ethereum Signed Message:\n${msg.length}${msg}`)
  );
  logger.info(`derived address: ${signer.toLowerCase()}, address: ${cryptoAddress.address.toLowerCase()}`);
  if (cryptoAddress.address.toLowerCase() === signer.toLowerCase()) {
    let token = getAuthToken();
    const identity = await identityDao.upsertIdentityByCryptoAddress(app, cryptoAddress);
    let key = token;
    let value = getTokenValue(cryptoAddress, token, identity, app);
    await redis.setAndTouch(key, value, sessionTimeout);
    return token;
  }
  return '';
};

const deleteToken = async (token) => {
  await redis.del(token);
  logger.debug(`deleted the token: '${token}'`);
};

const getSessionInfo = async (token) => {
  const app = await appDao.findAppById(token.appId);
  const identity = await identityDao.findIdentityById(token.identityId, app._projectId);
  appDao._trimApp(app);
  identityDao._trimIdentity(identity);
  return {
    token: token.token,
    generated_at: token.time,
    current_crypto_address: token.currentCryptoAddress,
    identity: makeFieldsSnakeCase(identity),
    app: makeFieldsSnakeCase(app),
  };
};

module.exports = {
  service: {
    init,
    authenticateWallet,
    deleteToken,
    getSessionInfo,
  }
};
