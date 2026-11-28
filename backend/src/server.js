import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { createDatabasePool } from './db/pool.js';
import { createApp } from './app.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const PORT = Number(process.env.PORT) || 5000;
const pool = await createDatabasePool();
const app = createApp(pool);

const server = app.listen(PORT, () => {
  const dbMode = pool.isPglite ? `local persistent PGlite (${pool.dataDir})` : 'PostgreSQL';
  console.log(`Aetheria Backend API listening on http://localhost:${PORT} [DB: ${dbMode}]`);
});

process.on('SIGTERM', async () => {
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
});
