const { body } = require('express-validator');

const setDedicationMiddleware = [
  body('from').exists({ checkFalsy: true }).withMessage('Field \'from\' is mandatory'),
  body('to').exists({ checkFalsy: true }).withMessage('Field \'to\' is mandatory'),
  body('message').exists({ checkFalsy: true }).withMessage('Field \'message\' is mandatory'), // TODO(kam): add max 600 chars validation
  body('email').isEmail().withMessage('Please enter a valid email'),
  body('is_public').exists().withMessage('Field \'is_public\' is mandatory'),
];

module.exports = setDedicationMiddleware;
