const { body } = require('express-validator');

const claimRewardMiddleware = [
  body('reward_code').exists({ checkFalsy: true }).withMessage('The field \'reward_code\' is mandatory'),
  body('postal_address_id').exists({ checkFalsy: true }).withMessage('The field \'postal_address_id\' is mandatory'),
];

module.exports = claimRewardMiddleware;
