const { body } = require('express-validator');

const payFiatMiddleware = [
  body('payment_method_id').exists({ checkFalsy: true }).withMessage('Field \'payment_method_id\' is mandatory'),
  body('method').exists({ checkFalsy: true }).withMessage('Field \'method\' is mandatory'),
  body('first_name').exists({ checkFalsy: true }).withMessage('Field \'first_name\' is mandatory'),
  body('last_name').exists({ checkFalsy: true }).withMessage('Field \'last_name\' is mandatory'),
  body('details').exists({ checkFalsy: true }).withMessage('Field \'details\' is mandatory'),
  body('rr_agreed').exists({ checkFalsy: true }).withMessage('Field \'rr_agreed\' is mandatory'),
];

module.exports = payFiatMiddleware;
