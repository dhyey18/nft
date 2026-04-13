const { body } = require('express-validator');

const updateMintTxMiddleware = [
  body('order_id').exists({ checkFalsy: true }).withMessage('Field \'order_id\' is mandatory'),
  body('tx_hash').exists({ checkFalsy: true }).withMessage('Field \'tx_hash\' is mandatory'),
];

module.exports = updateMintTxMiddleware;
