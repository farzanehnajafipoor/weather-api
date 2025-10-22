import dotenv from 'dotenv';
dotenv.config();

export const config = {
  //port: Number(process.env.PORT) || 3000,
  port: 3000,
  databaseUrl: process.env.DATABASE_URL!,
  openWeatherKey: process.env.OPENWEATHER_API_KEY!,
  jwtSecret: process.env.JWT_SECRET || 'devsecret',
  redisUrl: process.env.REDIS_URL || undefined,
  pgUsername: process.env.POSTGRES_USER || undefined,
  pgPassword: process.env.POSTGRES_PASSWORD,
};
