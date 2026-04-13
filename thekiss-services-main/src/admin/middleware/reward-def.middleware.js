const { body } = require('express-validator');

const updateRewardDefMiddleware = [
  body('art_drop_id').exists().withMessage('Field "art_drop_id" is mandatory'),
  body('code').exists().withMessage('Field "code" is mandatory'),
  body('procedure').exists().withMessage('Field "procedure" is mandatory'),
  body('args').exists().withMessage('Field "args" is mandatory'),
  body('title').exists().withMessage('Field "title" is mandatory'),
  body('description').exists().withMessage('Field "description" is mandatory'),
  body('active').exists().withMessage('Field "active" is mandatory'),
  body('claimable').exists().withMessage('Field "claimable" is mandatory'),
  body('postal_address_required').exists().withMessage('Field "postal_address_required" is mandatory'),
];

const createNewRewardDefMiddleware = [
  body('art_drop_id').exists().withMessage('Field "art_drop_id" is mandatory'),
  body('code').exists().withMessage('Field "code" is mandatory'),
  body('procedure').exists().withMessage('Field "procedure" is mandatory'),
  body('args').exists().withMessage('Field "args" is mandatory'),
  body('title').exists().withMessage('Field "title" is mandatory'),
  body('description').exists().withMessage('Field "description" is mandatory'),
  body('active').exists().withMessage('Field "active" is mandatory'),
  body('claimable').exists().withMessage('Field "claimable" is mandatory'),
  body('postal_address_required').exists().withMessage('Field "postal_address_required" is mandatory'),
];

module.exports = {
  updateRewardDefMiddleware,
  createNewRewardDefMiddleware,
};
