/**
 * @swagger
 * components:
 *   schemas:
 *     CryptoAddressWithNetwork:
 *       type: object
 *       required:
 *       - crypto_address
 *       - network
 *       properties:
 *         crypto_address:
 *           $ref: '#/components/schemas/CryptoAddress'
 *         network:
 *           type: string
 *           enum: [mainnet, rinkeby, mumbai]
 */
