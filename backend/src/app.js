import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import { createAuthRouter } from './routes/auth.js';
import { createAccountRouter } from './routes/account.js';
import { createChaptersRouter } from './routes/chapters.js';
import { createReaderSyncRouter } from './routes/readerSync.js';
import { createProgressionRouter } from './routes/progression.js';
import { createCommentsRouter } from './routes/comments.js';
import { createArtifactsRouter } from './routes/artifacts.js';
import { createChapterService } from './services/chapterService.js';
import { asyncHandler, errorHandler } from './middleware/errorHandler.js';

export function createApp(db, options = {}) {
  const app = express();
  app.set('trust proxy', 1);

  app.use(helmet({ crossOriginResourcePolicy: false }));

  const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:3000,http://localhost:5173')
    .split(',')
    .map((o) => o.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin) || allowedOrigins.includes('*')) {
          return callback(null, true);
        }
        return callback(new Error('Origin not allowed by CORS policy'));
      },
      credentials: true,
    })
  );

  app.use(express.json({ limit: '5mb' }));
  app.use(cookieParser());
  app.use((req, _res, next) => {
    req.db = db;
    next();
  });

  if (!options.disableRateLimit) {
    app.use(
      '/api/auth',
      rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 60,
        standardHeaders: true,
        legacyHeaders: false,
      })
    );
  }

  app.get('/api/health', async (_req, res) => {
    try {
      await db.query('SELECT 1');
      res.json({ ok: true, database: 'connected', timestamp: new Date().toISOString() });
    } catch (err) {
      res.status(503).json({ ok: false, database: 'disconnected', error: err.message });
    }
  });

  const chapterService = createChapterService(db);
  app.get(
    '/api/novel/overview',
    asyncHandler(async (_req, res) => {
      const overview = await chapterService.getNovelOverview();
      res.json(overview);
    })
  );

  app.use('/api/auth', createAuthRouter(db));
  app.use('/api/account', createAccountRouter(db));
  app.use('/api/chapters', createChaptersRouter(db));
  app.use('/api/artifacts', createArtifactsRouter(db));
  app.use('/api', createReaderSyncRouter(db));
  app.use('/api/progression', createProgressionRouter(db));
  app.use('/api', createCommentsRouter(db));

  app.use('/api/*', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  app.use(errorHandler);
  return app;
}
