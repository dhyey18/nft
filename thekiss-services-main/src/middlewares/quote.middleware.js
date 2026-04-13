const { query } = require('express-validator');

const quoteMiddleware = [
  query('nr_drops').exists().withMessage('Field \'nr_drops\' is mandatory'),
];

module.exports = quoteMiddleware;
