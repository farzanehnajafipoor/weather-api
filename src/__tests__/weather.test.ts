import request from 'supertest';
import { AppDataSource } from '../data-source';
import app from '../app';

beforeAll(async () => {
  await AppDataSource.initialize();
});
afterAll(async () => {
  await AppDataSource.destroy();
});

test('GET /weather returns 200', async () => {
  const res = await request(app).get('/weather');
  expect(res.status).toBe(200);
});
