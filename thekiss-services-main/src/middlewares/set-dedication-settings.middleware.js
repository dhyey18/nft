const { body } = require('express-validator');

const setDedicationSettingsMiddleware = [
  body('title').exists().withMessage('Field \'title\' is mandatory'),
  body('first_name').exists().withMessage('Field \'first_name\' is mandatory'),
  body('middle_name').exists().withMessage('Field \'middle_name\' is mandatory'),
  body('last_name').exists().withMessage('Field \'last_name\' is mandatory'),
  body('include_in_searches').exists().withMessage('Field \'include_in_searches\' is mandatory'),
];

module.exports = setDedicationSettingsMiddleware;
