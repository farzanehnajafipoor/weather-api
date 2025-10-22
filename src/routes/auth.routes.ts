import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';

const router = Router();

/**
 * @openapi
 * components:
 *   schemas:
 *     RegisterDTO:
 *       type: object
 *       required:
 *         - username
 *         - password
 *       properties:
 *         username:
 *           type: string
 *           minLength: 3
 *           maxLength: 20
 *           example: johndoe
 *         password:
 *           type: string
 *           minLength: 6
 *           maxLength: 50
 *           example: mySecret123
 */

/**
 * @openapi
 * /auth/signin:
 *   post:
 *     summary: signin a user and return a JWT token
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterDTO'
 *     responses:
 *       200:
 *         description: Returns JWT token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 errors:
 *                   type: array
 *                   items:
 *                     type: string
 *                   example: ["username must be longer than or equal to 3 characters", "password must be longer than or equal to 6 characters"]
 *       401:
 *         description: Invalid credentials
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invalid credentials
 */


router.post('/signin', AuthController.signin);

/**
   * @openapi
   * components:
   *   schemas:
   *     RegisterDTO:
   *       type: object
   *       required:
   *         - username
   *         - password
   *       properties:
   *         username:
   *           type: string
   *           minLength: 3
   *           maxLength: 20
   *           example: johndoe
   *         password:
   *           type: string
   *           minLength: 6
   *           maxLength: 50
   *           example: mySecret123
   *
   * /auth/signup:
   *   post:
   *     summary: Register a new user
   *     tags:
   *       - Auth
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/RegisterDTO'
   *     responses:
   *       201:
   *         description: User created successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 id:
   *                   type: string
   *                   example: 64f3c8f0b6e7a123456789ab
   *                 username:
   *                   type: string
   *                   example: johndoe
   *       400:
   *         description: Validation error or username already exists
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 errors:
   *                   type: array
   *                   items:
   *                     type: string
   *                   example: ["username must be longer than or equal to 3 characters"]
   */
router.post('/signup', AuthController.signup);

export default router;
