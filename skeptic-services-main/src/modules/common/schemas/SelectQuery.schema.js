/**
 * @swagger
 * components:
 *   SelectQuery:
 *      type: object
 *      required:
 *      - projection
 *      properties:
 *        projection:
 *          oneOf:
 *            - type: string
 *              enum: [ '*' ]
 *            - type: array
 *              items:
 *                type: string # This includes all projectable fields
 *        criteria:
 *          $ref: '#/components/schemas/Criteria'
 *        order_by:
 *          type: array
 *          items:
 *            type: object
 *            properties:
 *              field:
 *                type: string # This includes all orderable fields
 *              mode:
 *                type: string
 *                enum: [ asc, desc ]
 *        pagination:
 *          type: object
 *          properties:
 *            limit:
 *              type: integer
 *            page:
 *              type: integer
 */
