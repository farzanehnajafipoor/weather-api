import axios from 'axios';
import { config } from '../config';

export async function fetchCurrentWeather(cityName: string, country?: string) {
  const q = country ? `${cityName},${country}` : cityName;
  const url = `https://api.openweathermap.org/data/2.5/weather`;
  const res = await axios.get(url, {
    params: {
      q,
      appid: config.openWeatherKey,
      units: 'metric'
    }
  });
  return res.data;
}
