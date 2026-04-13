const { body } = require('express-validator');
const { createError } = require('../common/utils');
const {
  validateChain,
  validateNetwork,
  validateUsername,
  validateEmail,
  validatePhoneNumber,
  validateAvatar,
} = require('../common/validators');

const checkUpdateIdentityFields = [
  body('rc_token').exists().withMessage('field "rc_token" is mandatory'),
];

const checkDeleteIdentityFieldsFields = [
  body('rc_token').exists().withMessage('field "rc_token" is mandatory'),
  body('fields').exists().withMessage('field "fields" is mandatory'),
];

const checkSearchTFMLFields = [
  body('rc_token').exists().withMessage('field "rc_token" is mandatory'),
  body('queries').exists().withMessage('field "queries" is mandatory'),
];

const checkSearchReferralFields = [
  body('rc_token').exists().withMessage('field "rc_token" is mandatory'),
  body('referral_code').exists().withMessage('field "referral_code" is mandatory'),
];

const validateIdentityFields = (req, resp, next) => {
  const identity = req.body.identity;
  if (!identity) {
    createError(resp, 400, 'no identity is found');
    return;
  }
  // TODO(kam): xss validation
  const limitedLengthFields = [
    'title',
    'first_name',
    'middle_name',
    'last_name',
    'phone',
    'email',
    'mobile'
  ];
  for (let i = 0; i < limitedLengthFields.length; i++) {
    const field = limitedLengthFields[i];
    if (identity[field] && identity[field].length > 0) {
      if (identity[field].length > 64) {
        createError(resp, 400, 'length has exceeded the max');
        return;
      }
    }
  }
  if (identity.username && identity.username.length > 0 && !validateUsername(identity.username)) {
    createError(resp, 400, 'username is not valid');
    return;
  }
  if (identity.email && identity.email.length > 0 && !validateEmail(identity.email)) {
    createError(resp, 400, 'email is not valid');
    return;
  }
  if (identity.mobile && identity.mobile.length > 0 && !validatePhoneNumber(identity.mobile)) {
    createError(resp, 400, 'mobile is not valid');
    return;
  }
  if (identity.phone && identity.phone.length > 0 && !validatePhoneNumber(identity.phone)) {
    createError(resp, 400, 'phone is not valid');
    return;
  }
  if (identity.avatar && identity.avatar.length > 0 && !validateAvatar(identity.avatar)) {
    createError(resp, 400, 'avatar is not valid');
    return;
  }
  // TODO(kam): all links must be validated
  // TODO(kam): Link must have 'title' and 'link' properties
  // TODO(kam): SocialMediaAccount must have 'title' and 'link' properties
  next();
};

const validateGetBalanceFields = (req, resp, next) => {
  // TODO(kam): validate chain and network
  // TODO(kam): validate fields
  next();
};

const filterToBeDeletedFields = (req, resp, next) => {
  const allowedFieldsToBeDeleted = [
    'title',
    'first_name',
    'middle_name',
    'last_name',
    'phone',
    'mobile',
    'bio',
  ];
  req.body.fields = req.body.fields.filter(
    (field) => allowedFieldsToBeDeleted.findIndex((item) => item === field) >= 0);
  next();
};

module.exports = {
  middlewares: {
    checkUpdateIdentityFields,
    checkDeleteIdentityFieldsFields,
    checkSearchTFMLFields,
    checkSearchReferralFields,
    validateIdentityFields,
    validateGetBalanceFields,
    filterToBeDeletedFields,
  }
};
