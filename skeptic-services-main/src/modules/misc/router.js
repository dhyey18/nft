const { Router } = require('express');
const { controller } = require('./controller');

const delayMiddleware = require('../common/delay/middleware');

const router = Router();

/**
 * @swagger
 *  /misc/now:
 *     get:
 *       summary: Returns the current UNIX epoch timestamp.
 *       tags:
 *         - misc
 *         - time
 *       operationId: 'getNow'
 *       responses:
 *         '200':
 *           description: OK
 *           content:
 *             type: integer
 *             format: uint64
 */
router.get('/now',
  delayMiddleware(10),
  controller.getNow,
);

module.exports = {
  router
};
