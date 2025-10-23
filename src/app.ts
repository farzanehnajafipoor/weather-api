import express from 'express';
import bodyParser from 'body-parser';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';
import weatherRouter from './routes/weather.routes';
import authRouter from './routes/auth.routes';
import { errorHandler, notFound } from './middlewares/error-handlers.middleware';

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/weather', weatherRouter);
app.use('/auth', authRouter);

const specs = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: { title: 'Weather API', version: '1.0.0' }
  },
  apis: ['./src/routes/*.ts'],
});
app.use('/docs', swaggerUi.serve, swaggerUi.setup(specs));

app.use(notFound);
app.use(errorHandler);

export default app;
