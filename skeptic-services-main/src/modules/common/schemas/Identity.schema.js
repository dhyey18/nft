/**
 * @swagger
 * components:
 *   schemas:
 *     Identity:
 *       type: object
 *       required:
 *       - cryptoAddresses
 *       - lastLoginTs
 *       - projectSettings
 *       properties: # TODO(kam): more fields must be added
 *         _id:
 *           type: string
 *           format: mongodb.ObjectId
 *         username:
 *           type: string
 *         title:
 *           type: string
 *         first_name:
 *           type: string
 *         middle_name:
 *           type: string
 *         last_name:
 *           type: string
 *         phone:
 *           type: string
 *         email:
 *           type: string
 *           format: email
 *         email_verified:
 *           type: boolean
 *         mobile:
 *           type: string
 *           format: mobile
 *         mobile_verified:
 *           type: boolean
 *         avatar:
 *           type: string
 *           format: hyperlink
 *         bio:
 *           type: string
 *         links:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/HyperLink'
 *         social_media_accounts:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/SocialMediaAccount'
 *         cryptoAddresses:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/CryptoAddress'
 *         insertTs:
 *           type: integer
 *           format: 'unix timestamp'
 *         lastUpdateTs:
 *           type: integer
 *           format: 'unix timestamp'
 *         lastLoginTs:
 *           type: integer
 *           format: 'unix timestamp'
 *         projectSettings:
 *           $ref: '#/components/schemas/ProjectSettings'
 */
