import express from 'express';
import cors from 'cors';
import { config } from './config/env.js';
import healthRoutes from './routes/health.routes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(cors({ origin: config.clientOrigin }));
app.use(express.json());

app.use('/health', healthRoutes);

// TEMPORARY: for testing the error format. Delete later.
app.get('/boom', () => {
  throw new Error('Test error');
});

app.use(notFound);
app.use(errorHandler);

export default app;