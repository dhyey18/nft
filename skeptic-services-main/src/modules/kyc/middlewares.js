const { body } = require('express-validator');

const checkSendEmailVerificationCodeFields = [
  body('rc_token').exists().withMessage('field "rc_token" is mandatory'),
];

const checkVerifyEmailVerificationCodeFields = [
  body('rc_token').exists().withMessage('field "rc_token" is mandatory'),
  body('code').exists().withMessage('field "code" is mandatory'),
];

module.exports = {
  middlewares: {
    checkSendEmailVerificationCodeFields,
    checkVerifyEmailVerificationCodeFields,
  }
};
