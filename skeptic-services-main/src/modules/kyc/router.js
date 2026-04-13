const { Router } = require('express');
const { controller } = require('./controller');
const { middlewares } = require('./middlewares');
const { middlewares: authMiddlewares } = require('../auth/middlewares');

const delayMiddleware = require('../common/delay/middleware');
const recaptchaMiddleware = require('../common/recaptcha/middleware');

const router = Router();

/**
 * @swagger
 *  /kyc/email/send-verification-code:
 *     post:
 *       summary: Sends a verification code the current signed-in identity's email. The email must have already been set.
 *       tags:
 *         - kyc
 *         - identity
 *       operationId: 'sendEmailVerificationCode'
 *       parameters:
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
 *               properties:
 *                 rc_token:
 *                   type: string
 *       responses:
 *         '200':
 *           description: OK
 *         '401':
 *           description: Authorization failed
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: "#/components/schemas/Error"
 */
router.post('/email/send-verification-code',
  delayMiddleware(100),
  middlewares.checkSendEmailVerificationCodeFields,
  recaptchaMiddleware('sendEmailVerificationCodeAction'),
  authMiddlewares.requiresToken,
  authMiddlewares.detectApp,
  controller.sendEmailVerificationCode,
);

/**
 * @swagger
 *  /kyc/email/verify-verification-code:
 *     post:
 *       summary: Verifies an already sent verification code.
 *       tags:
 *         - kyc
 *         - identity
 *       operationId: 'verifyEmailVerificationCode'
 *       parameters:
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
 *               - code
 *               properties:
 *                 rc_token:
 *                   type: string
 *                 code:
 *                   type: string
 *       responses:
 *         '200':
 *           description: OK
 *         '401':
 *           description: Authorization failed
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: "#/components/schemas/Error"
 */
router.post('/email/verify-verification-code',
  delayMiddleware(300),
  middlewares.checkVerifyEmailVerificationCodeFields,
  recaptchaMiddleware('verifyEmailVerificationCodeAction'),
  authMiddlewares.requiresToken,
  authMiddlewares.detectApp,
  controller.verifyEmailVerificationCode,
);

module.exports = {
  router,
};
