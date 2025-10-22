// src/__tests__/weatherController.test.ts
import { Request, Response, NextFunction } from "express";
import { WeatherController } from "../controllers/weather.controller";
import * as weatherService from "../services/weatherService";
import * as classTransformer from "class-transformer";
import * as classValidator from "class-validator";
import { ValidationError } from "class-validator";

jest.mock("../services/weatherService");

function mockRes() {
  const res: Partial<Response> = {};
  res.status = jest.fn().mockReturnThis();
  res.json = jest.fn().mockReturnThis();
  return res as Response;
}

function mockNext() {
  return jest.fn() as unknown as NextFunction;
}

describe("WeatherController", () => {
  const sampleWeather = { id: "1", cityName: "Baku", temp: 25 };
  const sampleCreated = {
    id: "99",
    cityName: "TestCity",
    country: "TC",
    temp: 10,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("getAll", () => {
    it("returns JSON of all weather items", async () => {
      (weatherService.getAllWeather as jest.Mock).mockResolvedValue([
        sampleWeather,
      ]);

      const req = {} as Request;
      const res = mockRes();
      const next = mockNext();

      await WeatherController.getAll(req, res, next);

      expect(weatherService.getAllWeather).toHaveBeenCalled();
      expect(res.json).toHaveBeenCalledWith([sampleWeather]);
      expect(next).not.toHaveBeenCalled();
    });

    it("calls next on service error", async () => {
      const err = new Error("boom");
      (weatherService.getAllWeather as jest.Mock).mockRejectedValue(err);

      const req = {} as Request;
      const res = mockRes();
      const next = mockNext();

      await WeatherController.getAll(req, res, next);

      expect(next).toHaveBeenCalledWith(err);
    });
  });

  describe("getLatest", () => {
    it("returns latest weather for city when found", async () => {
      (weatherService.getLatestByCity as jest.Mock).mockResolvedValue(
        sampleWeather
      );

      const req = { params: { cityName: "Baku" } } as unknown as Request;
      const res = mockRes();
      const next = mockNext();

      await WeatherController.getLatest(req, res, next);

      expect(weatherService.getLatestByCity).toHaveBeenCalledWith("Baku");
      expect(res.json).toHaveBeenCalledWith(sampleWeather);
    });

    it("returns 404 when not found", async () => {
      (weatherService.getLatestByCity as jest.Mock).mockResolvedValue(null);

      const req = { params: { cityName: "Unknown" } } as unknown as Request;
      const res = mockRes();
      const next = mockNext();

      await WeatherController.getLatest(req, res, next);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ message: "Not found" });
    });
  });

  describe("getById", () => {
    it("returns weather by id when found", async () => {
      (weatherService.getWeatherById as jest.Mock).mockResolvedValue(
        sampleWeather
      );

      const req = { params: { id: "1" } } as unknown as Request;
      const res = mockRes();
      const next = mockNext();

      await WeatherController.getById(req, res, next);

      expect(weatherService.getWeatherById).toHaveBeenCalledWith("1");
      expect(res.json).toHaveBeenCalledWith(sampleWeather);
    });

    it("returns 404 when not found", async () => {
      (weatherService.getWeatherById as jest.Mock).mockResolvedValue(null);

      const req = { params: { id: "999" } } as unknown as Request;
      const res = mockRes();
      const next = mockNext();

      await WeatherController.getById(req, res, next);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ message: "Not found" });
    });
  });

  describe("create", () => {
    it("creates weather and responds 201 when DTO is valid", async () => {
      // plainToClass should return DTO-like object with cityName/country
      const dto = { cityName: "TestCity", country: "TC" };
      jest.spyOn(classTransformer, "plainToClass").mockReturnValue(dto as any);
      jest
        .spyOn(classValidator, "validateOrReject")
        .mockResolvedValue(undefined);
      (weatherService.createWeatherFromAPI as jest.Mock).mockResolvedValue(
        sampleCreated
      );

      const req = {
        body: { cityName: "TestCity", country: "TC" },
      } as unknown as Request;
      const res = mockRes();
      const next = mockNext();

      await WeatherController.create(req, res, next);

      expect(classTransformer.plainToClass).toHaveBeenCalled();
      expect(classValidator.validateOrReject).toHaveBeenCalled();
      expect(weatherService.createWeatherFromAPI).toHaveBeenCalledWith(
        "TestCity",
        "TC"
      );
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(sampleCreated);
    });

    it("returns 400 with constraint messages when validation fails with ValidationError[]", async () => {
      const dto = { cityName: "", country: "" };
      jest.spyOn(classTransformer, "plainToClass").mockReturnValue(dto as any);

      const vError = {
        property: "cityName",
        constraints: { isNotEmpty: "cityName should not be empty" },
      } as ValidationError;

      jest
        .spyOn(classValidator, "validateOrReject")
        .mockRejectedValue([vError]);

      const req = { body: { cityName: "", country: "" } } as unknown as Request;
      const res = mockRes();
      const next = mockNext();

      await WeatherController.create(req, res, next);

      expect(classValidator.validateOrReject).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        errors: ["cityName should not be empty"],
      });
      expect(weatherService.createWeatherFromAPI).not.toHaveBeenCalled();
    });

    it("returns 400 with generic message when validation throws non-array", async () => {
      const dto = { cityName: "x", country: "y" };
      jest.spyOn(classTransformer, "plainToClass").mockReturnValue(dto as any);
      jest
        .spyOn(classValidator, "validateOrReject")
        .mockRejectedValue(new Error("some failure"));

      const req = {
        body: { cityName: "x", country: "y" },
      } as unknown as Request;
      const res = mockRes();
      const next = mockNext();

      await WeatherController.create(req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        errors: ["Invalid request body"],
      });
      expect(weatherService.createWeatherFromAPI).not.toHaveBeenCalled();
    });
  });

  describe("update", () => {
    it("returns updated object when update succeeds", async () => {
      const updated = { id: "1", cityName: "Baku", temp: 26 };
      (weatherService.updateWeather as jest.Mock).mockResolvedValue(updated);

      const req = {
        params: { id: "1" },
        body: { temp: 26 },
      } as unknown as Request;
      const res = mockRes();
      const next = mockNext();

      await WeatherController.update(req, res, next);

      expect(weatherService.updateWeather).toHaveBeenCalledWith("1", {
        temp: 26,
      });
      expect(res.json).toHaveBeenCalledWith(updated);
    });

    it("returns 404 when update returns null", async () => {
      (weatherService.updateWeather as jest.Mock).mockResolvedValue(null);

      const req = {
        params: { id: "999" },
        body: { temp: 26 },
      } as unknown as Request;
      const res = mockRes();
      const next = mockNext();

      await WeatherController.update(req, res, next);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ message: "Not found" });
    });
  });

  describe("delete", () => {
    it("deletes and returns Deleted message", async () => {
      (weatherService.deleteWeather as jest.Mock).mockResolvedValue(undefined);

      const req = { params: { id: "1" } } as unknown as Request;
      const res = mockRes();
      const next = mockNext();

      await WeatherController.delete(req, res, next);

      expect(weatherService.deleteWeather).toHaveBeenCalledWith("1");
      expect(res.json).toHaveBeenCalledWith({ message: "Deleted" });
    });

    it("calls next when service throws", async () => {
      const err = new Error("delete fail");
      (weatherService.deleteWeather as jest.Mock).mockRejectedValue(err);

      const req = { params: { id: "1" } } as unknown as Request;
      const res = mockRes();
      const next = mockNext();

      await WeatherController.delete(req, res, next);

      expect(next).toHaveBeenCalledWith(err);
    });
  });
});
