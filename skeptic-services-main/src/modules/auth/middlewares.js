const { body } = require('express-validator');
const { dao: appDao } = require('../common/dao/app');
const { service: redis } = require('../common/redis/service');
const { createError } = require('../common/utils');
const { tokenHeaderKey, secretHeaderKey, sessionTimeout } = require('../../config');
const logger = require('../../logger');

const checkAuthenticateWalletFields = [
  body('message').exists().withMessage('field "message" is mandatory'),
  body('signature').exists().withMessage('field "signature" is mandatory'),
  body('crypto_address').exists().withMessage('field "crypto_address" is mandatory'),
  body('network').exists().withMessage('field "network" is mandatory'),
  body('rc_token').exists().withMessage('field "rc_token" is mandatory'),
];

const requiresToken = async (req, resp, next) => {
  const token = req.headers[tokenHeaderKey.toLowerCase()];
  if (!token) {
    logger.error('no token is found');
    resp.sendStatus(401);
    return;
  }
  const tokenValue = await redis.getAndTouch(token, sessionTimeout);
  if (!tokenValue) {
    logger.error(`invalid token: '${token}'`);
    resp.sendStatus(401);
    return;
  }
  // TODO(kam): check whether the token belongs to the correct project
  req.token = JSON.parse(tokenValue);
  next();
};

const mayHaveToken = async (req, resp, next) => {
  req.token = null;
  const token = req.headers[tokenHeaderKey.toLowerCase()];
  if (!token) {
    logger.warn('no token is found');
    next();
    return;
  }
  const tokenValue = await redis.getAndTouch(token, sessionTimeout);
  if (!tokenValue) {
    logger.warn(`invalid token: '${token}'`);
    next();
    return;
  }
  req.token = JSON.parse(tokenValue);
  next();
};

const requiresApiSecret = (secretValue) => async (req, resp, next) => {
  const secret = req.headers[secretHeaderKey.toLowerCase()];
  if (!secret) {
    logger.error('no secret is found');
    resp.sendStatus(403);
    return;
  }
  if (secretValue !== secret) {
    logger.error(`invalid secret: '${secret}'`);
    resp.sendStatus(403);
    return;
  }
  next();
};

const requiresEitherTokenOrApiSecret = (secretValue) => async (req, resp, next) => {
  req.token = null;
  const token = req.headers[tokenHeaderKey.toLowerCase()];
  if (!token) {
    logger.warn('no token is found');
    const secret = req.headers[secretHeaderKey.toLowerCase()];
    if (!secret) {
      logger.error('no secret is found');
      resp.sendStatus(403);
      return;
    }
    if (secretValue !== secret) {
      logger.error(`invalid secret: '${secret}'`);
      resp.sendStatus(403);
      return;
    }
    next();
    return;
  }
  const tokenValue = await redis.getAndTouch(token, sessionTimeout);
  if (!tokenValue) {
    logger.error(`invalid token: '${token}'`);
    resp.sendStatus(401);
    return;
  }
  req.token = JSON.parse(tokenValue);
  next();
};

const detectApp = async (req, resp, next) => {
  // logger.verbose(`request.headers.host: ${req.headers.host}`);
  // logger.verbose(`request.headers.origin: ${req.headers.origin}`);
  if (!req.headers.origin) {
    logger.error('origin is not set');
    createError(resp, 400, 'origin is not set');
    return;
  }
  try {
    const app = await appDao.findAppByOrigin(req.headers.origin);
    req.app = app;
    return next();
  } catch ({ reason, error }) {
    logger.error(error);
    createError(resp, reason, error);
  }
};

module.exports = {
  middlewares: {
    checkAuthenticateWalletFields,
    requiresToken,
    mayHaveToken,
    requiresApiSecret,
    requiresEitherTokenOrApiSecret,
    detectApp,
  }
};
