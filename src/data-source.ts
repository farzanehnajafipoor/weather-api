import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Weather } from './entities/Weather';
import { User } from './entities/User';
import { config } from './config';

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: config.databaseUrl,
  synchronize: true,
  logging: false,
  entities: [Weather,User],
  username: config.pgUsername,
  password: config.pgPassword,
});
