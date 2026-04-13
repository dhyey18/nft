const { Router } = require('express');
const { controller } = require('./controller');
const { middlewares } = require('./middlewares');

const delayMiddleware = require('../common/delay/middleware');
const recaptchaMiddleware = require('../common/recaptcha/middleware');

const router = Router();

/**
 * @swagger
 *  /auth/wallet:
 *     post:
 *       summary: Authenticates a web3 wallet.
 *       tags:
 *         - auth
 *       description: >-
 *         This method returns a unique SSO token generated for the `app` initiating the request (app is determined by the Origin header) and for all other/related `apps` belonging to the same `project`. The token has a TTL of a few hours. The generated token is shared within a project and can be used by any `app` in that `project`. This is particularly important when a project has a UI app and a backend app and both should work with the same generated token.
 *       operationId: 'authenticateWallet'
 *       parameters:
 *         - in: header
 *           name: Origin
 *           schema:
 *             type: string
 *           required: true
 *       requestBody:
 *         required: true
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthWalletRequest'
 *       responses:
 *         '200':
 *           description: OK
 *           content:
 *              type: string
 *              format: /^[a-zA-Z0-9]{32}$/
 *         '400':
 *           description: Invalid request e.g. missing or wrong Origin header
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: "#/components/schemas/Error"
 *         '401':
 *           description: Signature verification failed
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: "#/components/schemas/Error"
 */
router.post('/wallet',
  delayMiddleware(300),
  ...middlewares.checkAuthenticateWalletFields,
  recaptchaMiddleware('authenticateWalletAction'),
  middlewares.detectApp,
  controller.authenticateWallet,
);

/**
 * @swagger
 *  /auth:
 *     delete:
 *       summary: Logs out the user and removes its token immediately.
 *       tags:
 *         - auth
 *       operationId: 'deleteToken'
 *       parameters:
 *         - in: header
 *           name: X-Skeptic-Token
 *           schema:
 *             type: string
 *           required: true
 *       responses:
 *         '200':
 *           description: Always returns 200 no matter what. In case of errors, server side logs should help investigations.
 */
router.delete('/',
  delayMiddleware(10),
  middlewares.detectApp,
  controller.deleteToken,
);

/**
 * @swagger
 *  /auth:
 *     get:
 *       summary: Returns the session info of the current logged-in `identity`.
 *       tags:
 *         - auth
 *       operationId: 'getSessionInfo'
 *       parameters:
 *         - in: header
 *           name: X-Skeptic-Token
 *           schema:
 *             type: string
 *           required: true
 *       responses:
 *         '200':
 *           description: OK
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: "#/components/schemas/SessionInfo"
 *         '401':
 *           description: Invalid or no token
 */
router.get('/',
  delayMiddleware(100),
  middlewares.requiresToken,
  middlewares.detectApp,
  controller.getSessionInfo,
);

/**
 * @swagger
 *  /auth/verify:
 *     get:
 *       summary: Verifies the token and returns the crypto address used to sign in.
 *       tags:
 *         - auth
 *       operationId: 'verifyToken'
 *       parameters:
 *         - in: header
 *           name: X-Skeptic-Token
 *           schema:
 *             type: string
 *           required: true
 *       responses:
 *         '200':
 *           description: OK
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: "#/components/schemas/CryptoAddress"
 *         '401':
 *           description: Invalid or no token
 */
router.get('/verify',
  delayMiddleware(300),
  middlewares.requiresToken,
  middlewares.detectApp,
  controller.verifyToken,
);

module.exports = {
  router
};
