const { service } = require('./service');
const logger = require('../../../logger');
const { disableRecpatchaSecret, disableRecpatchaSecretKey } = require('../../../config');

const createError = (message = 'Are you a bot?') => {
  const err = new Error(message);
  err.status = 401;
  return err;
};

module.exports = (actionName) => async (req, res, next) => {
  if (service.disabled()) {
    return next();
  }
  const disableRecpatchaSecretValue = req.headers[disableRecpatchaSecretKey.toLowerCase()];
  if (disableRecpatchaSecretValue === disableRecpatchaSecret) {
    logger.info('recaptcha bypassed by using the secret');
    return next();
  }
  const rcToken = req.body.rc_token;
  if (!rcToken) {
    return next(createError());
  }
  await service.assess(
    rcToken,
    actionName,
    async () => {
      next();
    },
    async (err) => {
      logger.error(err);
      next(createError());
    },
  );
};
