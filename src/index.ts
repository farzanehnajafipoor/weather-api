import express from 'express';
import { AppDataSource } from './data-source';
import weatherRouter from './routes/weather';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';
import { config } from './config';
import bodyParser from 'body-parser';
import { errorHandler, notFound } from './middlewares/errorHandlers';

async function start() {
  await AppDataSource.initialize();
  const app = express();

  app.use(bodyParser.json());
  app.use('/weather', weatherRouter);

  // Swagger
  const specs = swaggerJsdoc({
    definition: {
      openapi: '3.0.0',
      info: { title: 'Weather API', version: '1.0.0' }
    },
    apis: ['./src/routes/*.ts']
  });
  app.use('/docs', swaggerUi.serve, swaggerUi.setup(specs));

  // 404
  app.use(notFound);
  app.use(errorHandler);

  app.listen(config.port, () => console.log(`Server running on ${config.port}`));
}

start().catch(e => {
  console.error('Startup error', e);
  process.exit(1);
});
