const { body } = require('express-validator');

const checkAddSelfPostalAddressFields = [
  body('rc_token').exists().withMessage('field "rc_token" is mandatory'),
  body('address').exists().withMessage('field "address" is mandatory'),
];

const checkUpdateSelfPostalAddressFields = [
  body('rc_token').exists().withMessage('field "rc_token" is mandatory'),
  body('address').exists().withMessage('field "address" is mandatory'),
];

const checkDeleteSelfPostalAddressFields = [
  body('rc_token').exists().withMessage('field "rc_token" is mandatory'),
  body('address_id').exists().withMessage('field "address_id" is mandatory'),
];

module.exports = {
  middlewares: {
    checkAddSelfPostalAddressFields,
    checkUpdateSelfPostalAddressFields,
    checkDeleteSelfPostalAddressFields,
  }
};
