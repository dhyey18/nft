const { body } = require('express-validator');

const payCryptoMiddleware = [
  body('tx_hash').exists().withMessage('Field \'tx_hash\' is mandatory'),
];

module.exports = payCryptoMiddleware;
