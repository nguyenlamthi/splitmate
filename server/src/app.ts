import cors from 'cors';
import express from 'express';
import { env } from './lib/env.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { groupsRouter } from './routes/groups.js';

export function createApp() {
  const app = express();

  app.use(cors({ origin: env.clientOrigin }));
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
  });

  app.use('/api/groups', groupsRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
