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
 *  /postal/countries:
 *     get:
 *       summary: Returns all supported countries
 *       tags:
 *         - postal
 *       operationId: 'getPostalCountries'
 *       parameters:
 *         - in: header
 *           name: Origin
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
 *                     isoCode:
 *                       type: string
 *                     name:
 *                       type: string
 *                     phonecode:
 *                       type: string
 *                     flag:
 *                       type: string
 *                     currency:
 *                       type: string
 *                     latitude:
 *                       type: number
 *                       format: double
 *                     longitude:
 *                       type: number
 *                       format: double
 *                     timezones:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           zoneName:
 *                             type: string
 *                           gmtOffset:
 *                             type: integer
 *                           gmtOffsetName:
 *                             type: string
 *                           abbreviation:
 *                             type: string
 *                           tzName:
 *                             type: string
 */
router.get('/countries',
  delayMiddleware(10),
  authMiddlewares.detectApp,
  controller.getPostalCountries,
);

/**
 * @swagger
 *  /postal/states/{countryCode}:
 *     get:
 *       summary: Returns the states of a country
 *       tags:
 *         - postal
 *       operationId: 'getPostalStatesByCountry'
 *       parameters:
 *         - in: header
 *           name: Origin
 *           type: string
 *           required: true
 *         - in: path
 *           name: countryCode
 *           type: string
 *           required: true
 *           description: The ISO code of the target country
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
 *                     name:
 *                       type: string
 *                     isoCode:
 *                       type: string
 *                     countryCode:
 *                       type: string
 *                     latitude:
 *                       type: number
 *                       format: double
 *                     longitude:
 *                       type: number
 *                       format: double
 */
router.get('/states/:countryCode',
  delayMiddleware(10),
  authMiddlewares.detectApp,
  controller.getPostalStatesByCountry,
);

/**
 * @swagger
 *  /postal/cities/{countryCode}/{stateCode}:
 *     get:
 *       summary: Returns the cities of a given state in a country
 *       tags:
 *         - postal
 *       operationId: 'getPostalStatesByCountry'
 *       parameters:
 *         - in: header
 *           name: Origin
 *           type: string
 *           required: true
 *         - in: path
 *           name: countryCode
 *           type: string
 *           required: true
 *           description: The ISO code of the target country
 *         - in: path
 *           name: stateCode
 *           type: string
 *           required: true
 *           description: The standard code of the target state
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
 *                     name:
 *                       type: string
 *                     countryCode:
 *                       type: string
 *                     stateCode:
 *                       type: string
 *                     latitude:
 *                       type: number
 *                       format: double
 *                     longitude:
 *                       type: number
 *                       format: double
 */
router.get('/cities/:countryCode/:stateCode',
  delayMiddleware(10),
  authMiddlewares.detectApp,
  controller.getPostalCitiesByCountryAndState,
);

/**
 * @swagger
 *  /postal/self/address:
 *     post:
 *       summary: Adds a new postal address to the current logged-in identity
 *       tags:
 *         - postal
 *       operationId: 'addSelfPostalAddress'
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
 *                 rc_token:
 *                   type: string
 *                 address:
 *                   $ref: "#/components/schemas/PostalAddress"
 *       responses:
 *         '200':
 *           description: OK
 */
router.post('/self/address',
  delayMiddleware(100),
  recaptchaMiddleware('addSelfPostalAddressAction'),
  authMiddlewares.requiresToken,
  authMiddlewares.detectApp,
  middlewares.checkAddSelfPostalAddressFields,
  controller.addSelfPostalAddress,
);

/**
 * @swagger
 *  /postal/self/address:
 *     put:
 *       summary: Updates an exsiting postal address belonging to the current logged-in identity
 *       tags:
 *         - postal
 *       operationId: 'updateSelfPostalAddress'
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
 *                 rc_token:
 *                   type: string
 *                 address:
 *                   $ref: "#/components/schemas/PostalAddress"
 *       responses:
 *         '200':
 *           description: OK
 */
router.put('/self/address',
  delayMiddleware(100),
  recaptchaMiddleware('updateSelfPostalAddressAction'),
  authMiddlewares.requiresToken,
  authMiddlewares.detectApp,
  middlewares.checkUpdateSelfPostalAddressFields,
  controller.updateSelfPostalAddress,
);

/**
 * @swagger
 *  /postal/self/address:
 *     delete:
 *       summary: Deletes an exsiting postal address belonging to the current logged-in identity
 *       tags:
 *         - postal
 *       operationId: 'deleteSelfPostalAddress'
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
 *                 rc_token:
 *                   type: string
 *                 address_id:
 *                   type: string
 *       responses:
 *         '200':
 *           description: OK
 */
router.delete('/self/address',
  delayMiddleware(10),
  recaptchaMiddleware('deleteSelfPostalAddressAction'),
  authMiddlewares.requiresToken,
  authMiddlewares.detectApp,
  middlewares.checkDeleteSelfPostalAddressFields,
  controller.deleteSelfPostalAddress,
);

/**
 * @swagger
 *  /postal/self/address:
 *     get:
 *       summary: Returns the postal addresses of the current logged-in identity
 *       tags:
 *         - postal
 *       operationId: 'getSelfPostalAddresses'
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
 *                 type: array
 *                 items:
 *                   $ref: "#/components/schemas/PostalAddress"
 */
router.get('/self/address',
  delayMiddleware(10),
  authMiddlewares.requiresToken,
  authMiddlewares.detectApp,
  controller.getSelfPostalAddresses,
);

/**
 * @swagger
 *  /postal/address/{:id}:
 *     get:
 *       summary: Finds the postal address matching the provided id
 *       tags:
 *         - postal
 *       operationId: 'getPostalAddressById'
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
 *         - in: path
 *           name: id
 *           schema:
 *             type: string
 *           required: true
 *       responses:
 *         '200':
 *           description: OK
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: "#/components/schemas/PostalAddress"
 */
router.get('/address/:id',
  delayMiddleware(100),
  authMiddlewares.requiresEitherTokenOrApiSecret(apiSecret),
  authMiddlewares.detectApp,
  controller.getPostalAddressById,
);

module.exports = {
  router
};
