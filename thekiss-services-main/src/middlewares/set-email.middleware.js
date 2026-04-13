const { body } = require('express-validator');

const setEmailMiddleware = [
  body('email').isEmail().withMessage('Please enter a valid email'),
];

module.exports = setEmailMiddleware;
