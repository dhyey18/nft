const { Router } = require('express');
const { controller } = require('./controller');
// const { middlewares } = require('./middlewares');
const { middlewares: authMiddlewares } = require('../auth/middlewares');
const { apiSecret } = require('../../config');

const delayMiddleware = require('../common/delay/middleware');

const router = Router();

/**
 * @swagger
 *  /profiles/all:
 *     get:
 *       summary: Returns the list of all profiles sorted by the 'email' field
 *       tags:
 *         - identity
 *         - reports
 *       operationId: 'getReportOfAllProfiles'
 *       parameters:
 *         - in: header
 *           name: Origin
 *           schema:
 *             type: string
 *           required: true
 *         - in: header
 *           name: X-Skeptic-Api-Secret
 *           schema:
 *             type: string
 *           required: true
 *       responses:
 *         '200':
 *           description: OK
 *           content:
 *             application/json:
 *               schema:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     email:
 *                       type: string
 *                       format: email
 *                     marketing_allowed:
 *                       type: boolean
 *                     verified:
 *                       type: boolean
 *                     crypto_addresses:
 *                       type: array
 *                       items:
 *                         $ref: "#/components/schemas/CryptoAddress"
 *                     first_name:
 *                       type: string
 *                     middle_name:
 *                       type: string
 *                     last_name:
 *                       type: string
 *                     phone:
 *                       type: string
 *                     mobile:
 *                       type: string
 *         '401':
 *           description: Authorization failed
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: "#/components/schemas/Error"
 */
router.get('/profiles/all',
  delayMiddleware(300),
  authMiddlewares.requiresApiSecret(apiSecret),
  authMiddlewares.detectApp,
  controller.getReportOfAllProfiles,
);

/**
 * @swagger
 *  /emails/marketing:
 *     get:
 *       summary: Returns the sorted list of emails willing to receive marketing emails.
 *       tags:
 *         - identity
 *         - reports
 *       operationId: 'getReportOfMarketingAllowedEmails'
 *       parameters:
 *         - in: header
 *           name: Origin
 *           schema:
 *             type: string
 *           required: true
 *         - in: header
 *           name: X-Skeptic-Api-Secret
 *           schema:
 *             type: string
 *           required: true
 *       responses:
 *         '200':
 *           description: OK
 *           content:
 *             application/json:
 *               schema:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: email
 *         '401':
 *           description: Authorization failed
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: "#/components/schemas/Error"
 */
router.get('/emails/marketing',
  delayMiddleware(300),
  authMiddlewares.requiresApiSecret(apiSecret),
  authMiddlewares.detectApp,
  controller.getReportOfMarketingAllowedEmails,
);

module.exports = {
  router,
};
