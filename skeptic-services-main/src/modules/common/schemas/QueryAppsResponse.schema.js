/**
 * @swagger
 * components:
 *   schemas:
 *     QueryAppsResponse:
 *       type: object
 *       required:
 *       - total_count
 *       - current_page
 *       - records
 *       properties:
 *         total_count:
 *           type: integer
 *         current_page:
 *           type: integer
 *         records:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/App'
