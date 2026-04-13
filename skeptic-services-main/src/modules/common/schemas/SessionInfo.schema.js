/**
 * @swagger
 * components:
 *   schemas:
 *     SessionInfo:
 *       type: object
 *       description: >-
 *         According to the used authentication method, either 'current_username' field or 'current_crypto_address' field is set and returned.
 *       required:
 *       - identity
 *       - app
 *       properties:
 *         current_username:
 *           type: string
 *         current_crypto_address: # TODO(kam): maybe add balance
 *           $ref: '#/components/schemas/CryptoAddress'
 *         identity:
 *           $ref: '#/components/schemas/Identity'
 *         app:
 *           $ref: '#/components/schemas/App'
 */
