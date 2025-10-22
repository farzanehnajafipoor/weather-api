import { Router, Request, Response, NextFunction } from 'express';
import * as weatherService from '../services/weatherService';
import { validateOrReject } from 'class-validator';
import { Weather } from '../entities/Weather';
import { plainToClass } from 'class-transformer';

const router = Router();

router.get('/', async (req, res, next) => {
  try { res.json(await weatherService.getAllWeather()); } catch (e) { next(e); }
});

router.get('/latest/:cityName', async (req, res, next) => {
  try { 
    const result = await weatherService.getLatestByCity(req.params.cityName);
    if(!result) return res.status(404).json({ message: 'Not found' });
    res.json(result);
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const w = await weatherService.getWeatherById(req.params.id);
    if(!w) return res.status(404).json({ message: 'Not found' });
    res.json(w);
  } catch (e) { next(e); }
});

router.post('/', async (req, res, next) => {
  try {
    // validate body manually for required fields
    const dto = plainToClass(Weather, req.body);
    await validateOrReject(dto, { whitelist: true, forbidNonWhitelisted: false });
    const created = await weatherService.createWeatherFromAPI(req.body.cityName, req.body.country);
    res.status(201).json(created);
  } catch (err) { next(err); }
});

router.put('/:id', async (req, res, next) => {
  try {
    // For updates, you may validate partials or use a DTO
    const updated = await weatherService.updateWeather(req.params.id, req.body);
    if(!updated) return res.status(404).json({ message: 'Not found' });
    res.json(updated);
  } catch (e) { next(e); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    await weatherService.deleteWeather(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (e) { next(e); }
});

export default router;
