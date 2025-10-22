import IORedis from 'ioredis';
import { config } from '../config';
export const redis = new IORedis(config.redisUrl!);

export async function cachedFetch(key: string, ttlSec: number, fetcher: () => Promise<any>) {
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);
  const data = await fetcher();
  await redis.set(key, JSON.stringify(data), 'EX', ttlSec);
  return data;
}
