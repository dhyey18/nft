const logger = require('../../logger');
const { service: redis } = require('../common/redis/service');
const { service: messaging } = require('../common/messaging/service');
const { dao: appDao } = require('../common/dao/app');
const { dao: identityDao } = require('../common/dao/identity');
// const { makeFieldsSnakeCase } = require('../common/utils');

const VerificationEmailExpiresAfterSec = 15 * 60;
const RetryAfterSec = 120;

const init = async () => {
  logger.info('kyc service is initialized');
};

const sendEmailVerificationCode = async (token) => {

  const gen2FACode = () => {
    return Math.random().toString().substr(2, 8);
  };

  const address = `${token.currentCryptoAddress.chain}-${token.currentCryptoAddress.address}`;
  const exists = await redis.get(`VerifyEmail-sendLock-${address}`);
  if (exists) {
    throw 'too many requests';
  }
  const code = gen2FACode();
  const app = await appDao.findAppById(token.appId);
  const identity = await identityDao.findIdentityById(token.identityId, app._projectId);
  if (!identity.email) {
    throw 'email is not set';
  }
  await redis.setAndTouch(
    `VerifyEmail-${code}`,
    `${identity.email}|${identity._id}`,
    VerificationEmailExpiresAfterSec
  );
  await messaging.sendTemplatedEmail(
    {
      from: app.supportEmail,
      tos: [ identity.email ],
      template: app.emailVerificationEmailTemplate,
      data: { code },
    }
  );
  await redis.setAndTouch(
    `VerifyEmail-sendLock-${address}`,
    'locked',
    RetryAfterSec
  );
  return {
    retry_after_sec: RetryAfterSec
  };
};

const verifyEmailVerificationCode = async (token, verificationCode) => {
  const value = await redis.get(`VerifyEmail-${verificationCode}`);
  if (!value) {
    throw 'verification failed';
  }
  const email = value.split('|')[0];
  const identityId = value.split('|')[1];
  if (!email) {
    throw 'verification failed';
  }
  if (!identityId) {
    throw 'verification failed';
  }
  const app = await appDao.findAppById(token.appId);
  const identity = await identityDao.findIdentityById(token.identityId, app._projectId);
  if (identity.email !== email) {
    throw 'verification failed';
  }
  await identityDao.verifyEmail(identityId);
  await redis.del(`VerifyEmail-${verificationCode}`);
};

module.exports = {
  service: {
    init,
    sendEmailVerificationCode,
    verifyEmailVerificationCode,
  }
};
