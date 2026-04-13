const { query } = require('express-validator');

const confirmFiatMiddleware = [
  query('order_id').exists({ checkFalsy: true }).withMessage('Field \'order_id\' is mandatory'),
  query('return_code').exists({ checkFalsy: true }).withMessage('Field \'return_token\' is mandatory'),
];

module.exports = confirmFiatMiddleware;
