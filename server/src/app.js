import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { config } from './config/env.js';
import { isMailerConfigured } from './services/mailer.js';
import { isDatabaseConfigured } from './db/connection.js';
import contactRouter from './routes/contact.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use(helmet({ crossOriginResourcePolicy: { policy: 'same-site' } }));
  app.use(
    cors({
      origin(origin, callback) {
        // Same-origin requests (through the Angular proxy or Vercel rewrite) send no Origin header.
        callback(null, !origin || config.corsOrigins.includes(origin));
      },
      methods: ['GET', 'POST'],
    }),
  );
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      contactConfigured: isMailerConfigured(),
      databaseConfigured: isDatabaseConfigured(),
    });
  });

  app.use('/api/contact', contactRouter);
  app.use('/api', notFound);
  app.use(errorHandler);

  return app;
}
