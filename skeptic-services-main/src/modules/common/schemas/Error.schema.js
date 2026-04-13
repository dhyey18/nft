/**
 * @swagger
 * components:
 *   schemas:
 *     Error:
 *       type: object
 *       required:
 *       - error
 *       - code
 *       - message
 *       properties:
 *         error: # The value must be always true otherwise error is ignored
 *           type: boolean
 *         code:
 *           type: string
 *         message:
 *           type: string
 */
