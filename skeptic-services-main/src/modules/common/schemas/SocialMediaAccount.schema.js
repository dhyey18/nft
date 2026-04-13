/**
 * @swagger
 * components:
 *   schemas:
 *     SocialMediaAccount:
 *       type: object
 *       required:
 *       - link
 *       properties:
 *         title:
 *           type: string
 *           enum: [
 *             instagram,
 *             twitter,
 *             behance,
 *             facebook,
 *             discord
 *           ]
 *         link:
 *           type: string
 *           format: hyperlink
 */
