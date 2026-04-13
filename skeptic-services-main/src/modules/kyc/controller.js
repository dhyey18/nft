const { service } = require('./service');
const { createError } = require('../common/utils');
const logger = require('../../logger');

const sendEmailVerificationCode = async (req, resp) => {
  try {
    const result = await service.sendEmailVerificationCode(req.token);
    resp.json(result);
  } catch (err) {
    logger.error(err);
    createError(resp, 400, 'error occurred');
  }
};

const verifyEmailVerificationCode = async (req, resp) => {
  try {
    await service.verifyEmailVerificationCode(req.token, req.body.code);
    resp.json('ok');
  } catch (err) {
    logger.error(err);
    createError(resp, 500, 'error occurred');
  }
};

module.exports = {
  controller: {
    sendEmailVerificationCode,
    verifyEmailVerificationCode,
  }
};
