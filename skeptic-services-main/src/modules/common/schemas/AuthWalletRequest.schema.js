 /**
 * @swagger
 * components:
 *   schemas:
 *     AuthWalletRequest:
 *       type: object
 *       required:
 *       - message
 *       - signature
 *       - crypto_address
 *       - rc_token
 *       properties:
 *         message:
 *           type: string
 *           format: 'hex string starting with 0x'
 *         signature:
 *           type: string
 *           format: 'hex string starting with 0x'
 *         crypto_address:
 *            $ref: '#/components/schemas/CryptoAddress' # CryptoAddress.type must be 'account'
 *         network:
 *           type: string
 *           enum: [mainnet, rinkeby, mumbai]
 *         rc_token:
 *           type: string
 */
