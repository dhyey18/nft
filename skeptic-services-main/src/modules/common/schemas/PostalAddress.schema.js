/**
 * @swagger
 * components:
 *   schemas:
 *     PostalAddress:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           description: The unique identifier of this address instance
 *         name:
 *           type: string
 *           description: The unique name of this address instance
 *         is_default:
 *           type: boolean
 *           description: Only one of the addresses can be default
 *         verification:
 *           type: object
 *           required:
 *           - verified_by
 *           - verified_at
 *           properties:
 *             verified_at:
 *               type: integer
 *               format: UNIX epoch timestamp
 *             verified_by:
 *               type: string
 *             status:
 *               type: string
 *               enum: [ not_verified, in_progress, verified ]
 *             supporting_docs:
 *               type: array
 *               items:
 *                 type: string
 *                 format: hyper links, data urls, chats, etc
 *             logs:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   logged_at:
 *                     type: integer
 *                     format: UNIX epoch timestamp
 *                   logged_by:
 *                     type: string
 *                   message:
 *                     type: string
 *         fields:
 *           type: object
 *           properties:
 *             country_code:
 *               type: string
 *             name_line:
 *               type: string
 *               description: The full name of the recipient
 *             organization_name_line:
 *               type: string
 *             admin_area:
 *               type: string
 *               description: State, province, or region
 *             sub_admin_area:
 *               type: string
 *               description: County or district
 *             locality:
 *               type: string
 *               description: City or town
 *             postal_code:
 *               type: string
 *               description: Postal code or ZIP code
 *             thoroughfare:
 *               type: string
 *               description: Street address
 *             premise:
 *               type: string
 *               description: Apartment, suite, box number, etc
 *             sub_premise:
 *               type: string
 */
