const { createResponse } = require('../helpers');

const uniformErrorsMiddleware = (err, req, res, next) => {
  if (err) {
    const shouldSendErrMessage =
      (err.status && err.status !== 500) || process.env.NODE_ENV === 'development';
    res
      .status(err.status ?? 500)
      .json(createResponse(false, undefined,
        shouldSendErrMessage ? err.message : 'Something went wrong' ));
    return;
  }
  next();
};

module.exports = uniformErrorsMiddleware;
