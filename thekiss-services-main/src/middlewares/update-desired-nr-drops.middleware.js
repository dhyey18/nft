const { body } = require('express-validator');

const updateDesiredNrDropsMiddleware = [
  body('rc_token').exists({ checkFalsy: true }).withMessage('Captcha token must be provided'),
  body('desired_nr_drops').isInt({min: 1, max: 5}).withMessage('You can only have between 1 and 5 pieces'),
];

module.exports = updateDesiredNrDropsMiddleware;
