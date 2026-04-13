const { Router } = require('express');
const { controller } = require('./controller');
const { middlewares } = require('./middlewares');
const { middlewares: authMiddlewares } = require('../auth/middlewares');
const { apiSecret } = require('../../config');

const delayMiddleware = require('../common/delay/middleware');
const recaptchaMiddleware = require('../common/recaptcha/middleware');

const router = Router();

/**
 * @swagger
 *  /identity/self:
 *     get:
 *       summary: Returns the current logged-in identity
 *       tags:
 *         - auth
 *         - identity
 *       operationId: 'getSelfIdentity'
 *       parameters:
 *         - in: header
 *           name: Origin
 *           schema:
 *             type: string
 *           required: true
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
 *                 $ref: "#/components/schemas/Identity"
 *         '401':
 *           description: Authorization failed
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: "#/components/schemas/Error"
 */
router.get('/self',
  delayMiddleware(10),
  authMiddlewares.requiresToken,
  authMiddlewares.detectApp,
  controller.getSelfIdentity,
);

/**
 * @swagger
 *  /identity/balances:
 *     post:
 *       summary: Returns the balances of the current logged-in wallet for the asked coins, tokens, NFTs.
 *       tags:
 *         - onchain
 *         - identity
 *       operationId: 'getBalances'
 *       parameters:
 *         - in: header
 *           name: Origin
 *           schema:
 *             type: string
 *           required: true
 *         - in: header
 *           name: X-Skeptic-Token
 *           schema:
 *             type: string
 *           required: true
 *       requestBody:
 *         required: true
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 coins:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       coin:
 *                         type: string
 *                         enum: [ethereum, matic]
 *                       network:
 *                         type: string
 *                         enum: [mainnet, rinkeby, mumbai]
 *                 tokens:
 *                   type: array
 *                   items:
 *                     $ref: "#/components/schemas/CryptoAddressWithNetwork"
 *                 nfts:
 *                   type: array
 *                   items:
 *                     $ref: "#/components/schemas/CryptoAddressWithNetwork"
 *       responses:
 *         '200':
 *           description: OK
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 properties:
 *                   identityAddress:
 *                     $ref: "#/components/schemas/CryptoAddress"
 *                   coins:
 *                     type: array
 *                     items:
 *                       type: object
 *                       properties:
 *                         coin:
 *                           type: string
 *                           enum: [ethereum, matic]
 *                         network:
 *                           type: string
 *                           enum: [mainnet, rinkeby, mumbai]
 *                         balance1:
 *                           type: integer
 *                         balance2:
 *                           type: integer
 *                   tokens:
 *                     type: array
 *                     items:
 *                       type: object
 *                       properties:
 *                         contract:
 *                           $ref: "#/components/schemas/CryptoAddressWithNetwork"
 *                         balance:
 *                           type: integer
 *                         decimals:
 *                           type: integer
 *                   nfts:
 *                     type: array
 *                     items:
 *                       type: object
 *                       properties:
 *                         contract:
 *                           $ref: "#/components/schemas/CryptoAddressWithNetwork"
 *                         tokens:
 *                           type: array
 *                           items:
 *                             type: object
 *         '400':
 *           description: Invalid request
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: "#/components/schemas/Error"
 *         '401':
 *           description: Authorization failed
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: "#/components/schemas/Error"
 */
router.post('/balances',
  delayMiddleware(10),
  authMiddlewares.mayHaveToken, // TODO(kam): requiers further testing
  authMiddlewares.detectApp,
  middlewares.validateGetBalanceFields,
  controller.getBalances,
);

/**
 * @swagger
 *  /identity/self:
 *     post:
 *       summary: Updates the current authenticated identity's fields
 *       tags:
 *         - auth
 *         - identity
 *       operationId: 'updateSelfIdentity'
 *       parameters:
 *         - in: header
 *           name: Origin
 *           schema:
 *             type: string
 *           required: true
 *         - in: header
 *           name: X-Skeptic-Token
 *           schema:
 *             type: string
 *           required: true
 *       requestBody:
 *         required: true
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required:
 *               - rc_token
 *               - identity
 *               properties:
 *                 rc_token:
 *                   type: string
 *                 identity:
 *                   $ref: '#/components/schemas/Identity'
 *       responses:
 *         '200':
 *           description: OK
 *         '400':
 *           description: Invalid request or app
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: "#/components/schemas/Error"
 *         '401':
 *           description: Authorization failed
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: "#/components/schemas/Error"
 */
router.post('/self',
  delayMiddleware(10),
  middlewares.checkUpdateIdentityFields,
  recaptchaMiddleware('updateSelfIdentityAction'),
  authMiddlewares.requiresToken,
  authMiddlewares.detectApp,
  middlewares.validateIdentityFields,
  controller.updateSelfIdentity,
);

/**
 * @swagger
 *  /identity/self:
 *     delete:
 *       summary: Deletes a list of fields from the logged-in identity
 *       tags:
 *         - identity
 *       operationId: 'deleteSelfIdentityFields'
 *       parameters:
 *         - in: header
 *           name: Origin
 *           schema:
 *             type: string
 *           required: true
 *         - in: header
 *           name: X-Skeptic-Token
 *           schema:
 *             type: string
 *           required: true
 *       requestBody:
 *         required: true
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required:
 *               - rc_token
 *               - fields
 *               properties:
 *                 rc_token:
 *                   type: string
 *                 fields:
 *                   type: array
 *                   items:
 *                     type: string
 *                     enum: [
 *                       title,
 *                       first_name,
 *                       middle_name,
 *                       last_name,
 *                       mobile,
 *                       phone,
 *                       bio
 *                     ]
 *       responses:
 *         '200':
 *           description: OK
 *         '400':
 *           description: Invalid request or app
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: "#/components/schemas/Error"
 *         '401':
 *           description: Authorization failed
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: "#/components/schemas/Error"
 */
router.delete('/self',
  delayMiddleware(10),
  middlewares.checkDeleteIdentityFieldsFields,
  recaptchaMiddleware('deleteSelfIdentityFieldsAction'),
  authMiddlewares.requiresToken,
  authMiddlewares.detectApp,
  middlewares.filterToBeDeletedFields,
  controller.deleteSelfIdentityFields,
);

/**
 * @swagger
 *  /identity/search/tfml:
 *     post:
 *       summary: Searches for identities having titles, first names, middle names, or last names matching the provided queries. It performs an case-insenstivie search and returns an identity if one of the mentioned fields has one of the queries as a substring.
 *       tags:
 *         - search
 *         - identity
 *       operationId: 'searchTFML'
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
 *       requestBody:
 *         required: true
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required:
 *               - rc_token
 *               - api_secret
 *               - queries
 *               properties:
 *                 rc_token:
 *                   type: string
 *                 api_secret:
 *                   type: string
 *                 queries:
 *                   type: array
 *                   items:
 *                     type: string
 *       responses:
 *         '200':
 *           description: OK
 *           content:
 *             application/json:
 *               schema:
 *                 type: object
 *                 required:
 *                 - total_count
 *                 - page
 *                 - records
 *                 properties:
 *                   total_count:
 *                     type: integer
 *                   page:
 *                     type: integer
 *                   records:
 *                     type: array
 *                     items:
 *                       $ref: "#/components/schemas/Identity"
 *         '400':
 *           description: Invalid request or app
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: "#/components/schemas/Error"
 *         '401':
 *           description: Authorization failed
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: "#/components/schemas/Error"
 */
router.post('/search/tfml',
  delayMiddleware(10),
  middlewares.checkSearchTFMLFields,
  recaptchaMiddleware('searchTFMLAction'),
  authMiddlewares.requiresApiSecret(apiSecret),
  authMiddlewares.detectApp,
  controller.searchTFML,
);

/**
 * @swagger
 *  /identity/search/referral:
 *     post:
 *       summary: Searches for an identity having the referral code matching the provided value. It does an exact match.
 *       tags:
 *         - identity
 *         - search
 *       operationId: 'searchReferral'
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
 *                 $ref: "#/components/schemas/Identity"
 *         '404':
 *           description: No identity found matching the given referral code
 *         '401':
 *           description: Authorization failed
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: "#/components/schemas/Error"
 */
router.post('/search/referral',
  delayMiddleware(10),
  middlewares.checkSearchReferralFields,
  recaptchaMiddleware('searchReferralAction'),
  authMiddlewares.requiresApiSecret(apiSecret),
  authMiddlewares.detectApp,
  controller.searchReferral,
);

/**
 * @swagger
 *  /identity/reports/marketing/emails:
 *     get:
 *       summary: Returns a list of emails allowing marketing.
 *       tags:
 *         - identity
 *         - stats
 *       operationId: 'statGetEmailsAllowingMarketing'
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
router.post('/stats/marketing/emails',
  delayMiddleware(300),
  recaptchaMiddleware('statGetEmailsAllowingMarketing'),
  authMiddlewares.requiresApiSecret(apiSecret),
  authMiddlewares.detectApp,
  controller.statGetEmailsAllowingMarketing,
);

module.exports = {
  router,
};
