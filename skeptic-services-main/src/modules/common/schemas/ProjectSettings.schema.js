/**
 * @swagger
 * components:
 *   schemas:
 *     ProjectSettings:
 *       type: object
 *       required:
 *       - include_in_searches
 *       - has_2fa_enabled
 *       - email_marketing_allowed
 *       - mobile_marketing_allowed
 *       - suspended
 *       - deactivated
 *       - can_grant_role
 *       - referral_code
 *       - roles
 *       properties:
 *         _projectId:
 *           type: string
 *           format: mongodb.ObjectId
 *         include_in_searches:
 *           type: string
 *           enum: [
 *             notSet,
 *             true,
 *             false
 *           ]
 *         has_2fa_enabled:
 *           type: string
 *           enum: [
 *             notSet,
 *             true,
 *             false
 *           ]
 *         email_marketing_allowed:
 *           type: string
 *           enum: [
 *             notSet,
 *             true,
 *             false
 *           ]
 *         mobile_marketing_allowed:
 *           type: string
 *           enum: [
 *             notSet,
 *             true,
 *             false
 *           ]
 *         suspended:
 *           type: boolean
 *         deactivated:
 *           type: boolean
 *         can_grant_role:
 *           type: boolean
 *         referral_code:
 *           type: string
 *         roles:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Role'
 */
