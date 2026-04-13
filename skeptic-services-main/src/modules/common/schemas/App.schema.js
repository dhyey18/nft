/**
 * @swagger
 * components:
 *   schemas:
 *     App:
 *       type: object
 *       required:
 *       - name
 *       - description
 *       - origins
 *       - currentOrigin
 *       - project
 *       - projectApps
 *       properties:
 *         _id:
 *           type: string
 *           format: mongodb.ObjectId
 *         _projectId:
 *           type: string
 *           format: mongodb.ObjectId
 *         projectId:
 *           type: string
 *           format: mongodb.ObjectId
 *         name:
 *           type: string
 *         description:
 *           type: string
 *         origins:
 *           type: array
 *           items:
 *             type: string
 *             format: hyperlink
 *         project:
 *           $ref: '#/components/schemas/Project'
 *         projectApps:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/App'
 */
