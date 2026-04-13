const { validationResult } = require('express-validator');
const { validateCryptoAddress, sanitizeCryptoAddress, createError } = require('../common/utils');
const { tokenHeaderKey } = require('../../config');
const { service } = require('./service');
const logger = require('../../logger');

const authenticateWallet = async (req, resp) => {
  const {errors} = validationResult(req);
  if (!errors.length) {
    req.body.crypto_address = sanitizeCryptoAddress(req.body.crypto_address);
    if (!validateCryptoAddress(req.body.crypto_address)) {
      createError(resp, 400, 'crypto address is not valid');
      return;
    }
    if (req.body.crypto_address.type !== 'account') {
      createError(resp, 400, 'type of crypto address is not "account"');
      return;
    }
    if (!req.app) {
      createError(resp, 400, 'could not detect app');
      return;
    }
    try {
      const token = await service.authenticateWallet(
        req.app,
        {
          message: req.body.message,
          signature: req.body.signature,
          cryptoAddress: req.body.crypto_address,
          network: req.body.network,
        }
      );
      if (!token || token.length === 0) {
        resp.sendStatus(401);
        return;
      }
      resp.json(token);
    } catch (err) {
      logger.error(err);
      resp.sendStatus(401);
    }
  } else {
    const msgs = [];
    errors.forEach((error) => msgs.push(error.msg));
    createError(resp, 400, msgs);
  }
};

const deleteToken = async (req, resp) => {
  const token = req.headers[tokenHeaderKey.toLowerCase()];
  if (!token) {
    logger.warn('no token is found to delete');
    resp.sendStatus(200);
    return;
  }
  try {
    await service.deleteToken(token);
  } catch (err) {
    logger.error(err);
  }
  resp.sendStatus(200);
};

const getSessionInfo = async (req, resp) => {
  const sessionInfo = await service.getSessionInfo(req.token);
  resp.json(sessionInfo);
};

const verifyToken = async (req, resp) => {
  const sessionInfo = await service.getSessionInfo(req.token);
  resp.json(sessionInfo.current_crypto_address);
};

module.exports = {
  controller: {
    authenticateWallet,
    deleteToken,
    getSessionInfo,
    verifyToken,
  }
};
