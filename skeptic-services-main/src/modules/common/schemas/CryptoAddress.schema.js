/**
 * @swagger
 * components:
 *   schemas:
 *     CryptoAddress:
 *       type: object
 *       required:
 *       - address
 *       - chain
 *       - type
 *       properties:
 *         address:
 *           $ref: '#/components/schemas/HexString'
 *         chain:
 *           $ref: '#/components/schemas/Chain'
 *         type:
 *           type: string
 *           enum: [ account, contract ]
 */
