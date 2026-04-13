const recaptchaService = require('../services/recaptcha.service');

const createError = (message = 'Are you a bot?') => {
  const err = new Error(message);
  err.status = 401;
  return err;
};

const recaptchaMiddleware = (actionName) => async (req, res, next) => {

  if (recaptchaService.disabled()) {
    return next();
  }

  const rcToken = req.body.rc_token;

  if (!rcToken) {
    return next(createError());
  }

  await recaptchaService.assess(
    rcToken,
    actionName,
    async () => {
      next();
    },
    async (/* err */) => {
      next(createError());
    },
  );
};

module.exports = recaptchaMiddleware;
