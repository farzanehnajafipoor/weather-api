import { AppDataSource } from "../data-source";
import { Weather } from "../entities/weather.entity";
import * as weatherService from "../services/weatherService";
import { fetchCurrentWeather } from "../services/openWeatherClient";

jest.mock("../data-source");
jest.mock("../services/openWeatherClient");

// Mock repository
const mockRepo = {
  find: jest.fn(),
  findOne: jest.fn(),
  findOneBy: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
  save: jest.fn(),
};

beforeEach(() => {
  jest.clearAllMocks();
  (AppDataSource.getRepository as jest.Mock).mockReturnValue(mockRepo);
});

describe("weatherService", () => {
  describe("createWeatherFromAPI", () => {
    it("returns existing weather if already in DB", async () => {
      const existing = { id: 1, cityName: "Paris", country: "FR" };
      mockRepo.findOne.mockResolvedValue(existing);

      const result = await weatherService.createWeatherFromAPI("Paris", "FR");

      expect(mockRepo.findOne).toHaveBeenCalledWith({
        where: { cityName: "Paris", country: "FR" },
        order: { fetchedAt: "DESC" },
      });
      expect(result).toBe(existing);
      expect(fetchCurrentWeather).not.toHaveBeenCalled();
    });

    it("fetches from API and saves new weather if not in DB", async () => {
      mockRepo.findOne.mockResolvedValue(null);

      (fetchCurrentWeather as jest.Mock).mockResolvedValue({
        name: "Berlin",
        sys: { country: "DE" },
        main: { temp: 18, humidity: 60 },
        weather: [{ description: "sunny" }],
        wind: { speed: 3 },
      });

      const savedWeather = { id: 2, cityName: "Berlin" };
      mockRepo.save.mockResolvedValue(savedWeather);

      const result = await weatherService.createWeatherFromAPI("Berlin", "DE");

      expect(fetchCurrentWeather).toHaveBeenCalledWith("Berlin", "DE");
      expect(mockRepo.save).toHaveBeenCalled();
      expect(result).toBe(savedWeather);
    });
  });

  describe("getAllWeather", () => {
    it("returns all weather records", async () => {
      const records = [{ id: 1 }, { id: 2 }];
      mockRepo.find.mockResolvedValue(records);

      const result = await weatherService.getAllWeather();

      expect(mockRepo.find).toHaveBeenCalledWith({ order: { fetchedAt: "DESC" } });
      expect(result).toBe(records);
    });
  });

  describe("getWeatherById", () => {
    it("finds weather by id", async () => {
      const record = { id: "abc", cityName: "Rome" };
      mockRepo.findOneBy.mockResolvedValue(record);

      const result = await weatherService.getWeatherById("abc");

      expect(mockRepo.findOneBy).toHaveBeenCalledWith({ id: "abc" });
      expect(result).toBe(record);
    });
  });

  describe("updateWeather", () => {
    it("updates weather and returns updated record", async () => {
      mockRepo.update.mockResolvedValue(undefined);
      const updated: Weather = {
        id: "1",
        cityName: "Lisbon",
        country: "PT",
        description: "sunny",
        temperature: 22,
        humidity: 50,
        windSpeed: 5,
        fetchedAt: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
        };
        
    mockRepo.findOneBy.mockResolvedValue(updated);

    const result = await weatherService.updateWeather("1", { temperature: 22 });

      expect(mockRepo.update).toHaveBeenCalledWith("1", { temperature: 22 });
      expect(result).toEqual(updated);
    });
  });

  describe("deleteWeather", () => {
    it("deletes weather by id", async () => {
      const deleted = { affected: 1 };
      mockRepo.delete.mockResolvedValue(deleted);

      const result = await weatherService.deleteWeather("123");

      expect(mockRepo.delete).toHaveBeenCalledWith("123");
      expect(result).toBe(deleted);
    });
  });

  describe("getLatestByCity", () => {
    it("gets latest weather by city", async () => {
      const record = { id: 3, cityName: "Tokyo" };
      mockRepo.findOne.mockResolvedValue(record);

      const result = await weatherService.getLatestByCity("Tokyo");

      expect(mockRepo.findOne).toHaveBeenCalledWith({
        where: { cityName: "Tokyo" },
        order: { fetchedAt: "DESC" },
      });
      expect(result).toBe(record);
    });
  });
});
