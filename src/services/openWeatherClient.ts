import axios from 'axios';
import { config } from '../config';
import { cachedFetch } from './caching';

/**
 * Fetch current weather data from OpenWeatherMap.
 * Uses caching to reduce redundant API requests.
 *
 * @param cityName - The name of the city
 * @param country - Optional country code (e.g., "US", "UK")
 * @returns The weather data object
 */
export async function fetchCurrentWeather(cityName: string, country?: string) {
  const q = country ? `${cityName},${country}` : cityName;
  const cacheKey = `weather:${q.toLowerCase()}`;
  const CACHE_TTL = 300; // 5 minutes

  // Use cachedFetch to wrap the API request
  return cachedFetch(cacheKey, CACHE_TTL, async () => {
    const url = `https://api.openweathermap.org/data/2.5/weather`;
    const res = await axios.get(url, {
      params: {
        q,
        appid: config.openWeatherKey,
        units: 'metric',
      },
    });

    return res.data;
  });
}
