import { Router } from 'express';
import { WeatherController } from '../controllers/weather.controller';
import { auth } from '../middlewares/auth.middleware';

const router = Router();

/**
 * @openapi
 * /weather:
 *   get:
 *     summary: Retrieve all stored weather records
 *     tags:
 *       - Weather
 *     responses:
 *       200:
 *         description: List of weather objects
 */
router.get('/', WeatherController.getAll);

/**
 * @openapi
 * /weather/latest/{cityName}:
 *   get:
 *     summary: Retrieve the latest weather data for a specific city
 *     tags:
 *       - Weather
 *     parameters:
 *       - in: path
 *         name: cityName
 *         required: true
 *         schema:
 *           type: string
 *         description: Name of the city
 *     responses:
 *       200:
 *         description: Latest weather record for the city
 *       404:
 *         description: City not found
 */
router.get('/latest/:cityName', WeatherController.getLatest);

/**
 * @openapi
 * /weather/{id}:
 *   get:
 *     summary: Retrieve a single weather record by ID
 *     tags:
 *       - Weather
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Weather record ID
 *     responses:
 *       200:
 *         description: Weather object
 *       404:
 *         description: Record not found
 */
router.get('/:id', WeatherController.getById);

/**
 * @openapi
 * components:
 *   schemas:
 *     CreateWeatherDTO:
 *       type: object
 *       required:
 *         - cityName
 *         - country
 *       properties:
 *         cityName:
 *           type: string
 *           minLength: 2
 *           maxLength: 100
 *           example: London
 *         country:
 *           type: string
 *           minLength: 2
 *           maxLength: 50
 *           example: UK
 */

/**
 * @openapi
 * /weather:
 *   post:
 *     summary: Fetch current weather data from OpenWeatherMap and store it
 *     tags:
 *       - Weather
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateWeatherDTO'
 *     responses:
 *       201:
 *         description: Created weather record
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   example: 64f3c8f0b6e7a123456789ab
 *                 cityName:
 *                   type: string
 *                   example: London
 *                 country:
 *                   type: string
 *                   example: UK
 *                 temperature:
 *                   type: number
 *                   example: 21.5
 *                 description:
 *                   type: string
 *                   example: Clear sky
 *       400:
 *         description: Invalid request
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 errors:
 *                   type: array
 *                   items:
 *                     type: string
 *                   example: ["cityName must be longer than or equal to 2 characters"]
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Unauthorized
 */

router.post('/', auth, WeatherController.create);

/**
 * @openapi
 * /weather/{id}:
 *   put:
 *     summary: Update an existing weather record
 *     tags:
 *       - Weather
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Weather record ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               temperature:
 *                 type: number
 *               description:
 *                 type: string
 *               humidity:
 *                 type: integer
 *               windSpeed:
 *                 type: number
 *     responses:
 *       200:
 *         description: Updated weather object
 *       404:
 *         description: Record not found
 */
router.put('/:id', auth, WeatherController.update);

/**
 * @openapi
 * /weather/{id}:
 *   delete:
 *     summary: Delete a weather record by ID
 *     tags:
 *       - Weather
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Weather record ID
 *     responses:
 *       200:
 *         description: Success message
 *       404:
 *         description: Record not found
 */
router.delete('/:id', auth, WeatherController.delete);

export default router;
