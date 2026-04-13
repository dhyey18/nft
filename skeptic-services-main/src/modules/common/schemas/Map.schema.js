/**
 * @swagger
 * components:
 *   schemas:
 *     Map:
 *       type: array
 *       items:
 *         type: object
 *         required:
 *         - key
 *         - value
 *         properties:
 *           key:
 *             type: string
 *           value:
 *             oneOf:
 *               - type: number
 *               - type: integer
 *               - type: string
 *               - type: object
 */
