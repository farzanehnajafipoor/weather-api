import { Request, Response, NextFunction } from "express";
import * as weatherService from "../services/weatherService";
import { CreateWeatherDTO } from "../dtos/createWeather.dto";
import { plainToClass } from "class-transformer";
import { validateOrReject, ValidationError } from "class-validator";
import { GetByIdDTO } from "../dtos/getById.dto";

export class WeatherController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await weatherService.getAllWeather();
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  static async getLatest(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await weatherService.getLatestByCity(req.params.cityName);
      if (!result) return res.status(404).json({ message: "Not found" });
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const dto = plainToClass(GetByIdDTO, req.params);
      try {
        await validateOrReject(dto);
      } catch (errors) {
        // Validation failed (invalid UUID)
        return res.status(404).json({ message: "Invalid Id" });
      }
      const weather = await weatherService.getWeatherById(req.params.id);
      if (!weather) return res.status(404).json({ message: "Not found" });
      res.json(weather);
    } catch (err) {
      next(err);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const dto = plainToClass(CreateWeatherDTO, req.body);

      try {
        await validateOrReject(dto);
      } catch (errors) {
        if (Array.isArray(errors)) {
          const messages: string[] = [];
          for (const e of errors as ValidationError[]) {
            if (e.constraints) {
              messages.push(...Object.values(e.constraints));
            }
          }
          return res.status(400).json({ errors: messages });
        }
        return res.status(400).json({ errors: ["Invalid request body"] });
      }

      const created = await weatherService.createWeatherFromAPI(
        dto.cityName,
        dto.country
      );
      res.status(201).json(created);
    } catch (err) {
      next(err);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const dto = plainToClass(GetByIdDTO, req.params);
      try {
        await validateOrReject(dto);
      } catch (errors) {
        // Validation failed (invalid UUID)
        return res.status(404).json({ message: "Invalid Id" });
      }

      const updated = await weatherService.updateWeather(
        req.params.id,
        req.body
      );
      if (!updated) return res.status(404).json({ message: "Not found" });
      res.json(updated);
    } catch (err) {
      next(err);
    }
  }

  static async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const dto = plainToClass(GetByIdDTO, req.params);
      try {
        await validateOrReject(dto);
      } catch (errors) {
        // Validation failed (invalid UUID)
        return res.status(404).json({ message: "Invalid Id" });
      }
      await weatherService.deleteWeather(req.params.id);
      res.json({ message: "Deleted" });
    } catch (err) {
      next(err);
    }
  }
}
