import { AppDataSource } from '../data-source';
import { Weather } from '../entities/Weather';
import { fetchCurrentWeather } from './openWeatherClient';
import { Repository } from 'typeorm';

const repo = () => AppDataSource.getRepository(Weather);

export async function createWeatherFromAPI(cityName: string, country?: string) {
  const countryCode = country || '';

  // Check if a weather record already exists
  const existing = await repo().findOne({
    where: { cityName, country: countryCode },
    order: { fetchedAt: 'DESC' }, // get the latest if multiple
  });

  if (existing) {
    // Return existing record to avoid duplicate
    return existing;
  }

  // Fetch from OpenWeatherMap
  const raw = await fetchCurrentWeather(cityName, country);

  const weather = new Weather();
  weather.cityName = raw.name;
  weather.country = raw.sys?.country || countryCode;
  weather.temperature = raw.main.temp;
  weather.description = raw.weather?.[0]?.description || '';
  weather.humidity = raw.main.humidity;
  weather.windSpeed = raw.wind?.speed || 0;
  weather.fetchedAt = new Date();

  // Save to DB
  return repo().save(weather);
}

export async function getAllWeather() {
  return repo().find({ order: { fetchedAt: 'DESC' } });
}

export async function getWeatherById(id: string) {
  return repo().findOneBy({ id });
}

export async function updateWeather(id: string, patch: Partial<Weather>) {
  await repo().update(id, patch);
  return getWeatherById(id);
}

export async function deleteWeather(id: string) {
  return repo().delete(id);
}

export async function getLatestByCity(cityName: string) {
  return repo().findOne({ where: { cityName }, order: { fetchedAt: 'DESC' } });
}
