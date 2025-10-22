import { Router, Request, Response, NextFunction } from 'express';
import * as weatherService from '../services/weatherService';
import { validateOrReject } from 'class-validator';
import { plainToClass } from 'class-transformer';
import { CreateWeatherDTO } from '../dtos/createWeather.dto';
import { auth } from '../middlewares/auth';

const router = Router();

/**
 * @openapi
 * /weather:
 *   get:
 *     summary: Retrieve all stored weather records
 *     responses:
 *       200:
 *         description: List of weather objects
 */
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await weatherService.getAllWeather();
    res.json(result);
  } catch (e) {
    next(e);
  }
});

/**
 * @openapi
 * /weather/latest/{cityName}:
 *   get:
 *     summary: Retrieve the latest weather data for a specific city
 *     parameters:
 *       - in: path
 *         name: cityName
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Latest weather record for the city
 */
router.get('/latest/:cityName', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await weatherService.getLatestByCity(req.params.cityName);
    if (!result) return res.status(404).json({ message: 'Not found' });
    res.json(result);
  } catch (e) {
    next(e);
  }
});

/**
 * @openapi
 * /weather/{id}:
 *   get:
 *     summary: Retrieve a single weather record by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Weather object
 */
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const w = await weatherService.getWeatherById(req.params.id);
    if (!w) return res.status(404).json({ message: 'Not found' });
    res.json(w);
  } catch (e) {
    next(e);
  }
});

/**
 * @openapi
 * /weather:
 *   post:
 *     summary: Fetch current weather data from OpenWeatherMap and store it in the database
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - cityName
 *             properties:
 *               cityName:
 *                 type: string
 *               country:
 *                 type: string
 *     responses:
 *       201:
 *         description: Created weather record
 */
router.post('/', auth , async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Validate request body using DTO
    const dto = plainToClass(CreateWeatherDTO, req.body);
    await validateOrReject(dto);

    const created = await weatherService.createWeatherFromAPI(dto.cityName, dto.country);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

/**
 * @openapi
 * /weather/{id}:
 *   put:
 *     summary: Update an existing weather record
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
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
 */
router.put('/:id', auth , async (req: Request, res: Response, next: NextFunction) => {
  try {
    const updated = await weatherService.updateWeather(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Not found' });
    res.json(updated);
  } catch (e) {
    next(e);
  }
});

/**
 * @openapi
 * /weather/{id}:
 *   delete:
 *     summary: Delete a weather record by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Success message
 */
router.delete('/:id', auth , async (req: Request, res: Response, next: NextFunction) => {
  try {
    await weatherService.deleteWeather(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (e) {
    next(e);
  }
});

export default router;
