import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { createPgPool } from './pgClient.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../backend/.env') });
dotenv.config();

export async function runMigrations(externalClient = null) {
  const migrationsDir = path.join(__dirname, 'migrations');
  const sqlFiles = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith('.sql'))
    .sort();
  const combinedSql = sqlFiles
    .map((f) => fs.readFileSync(path.join(migrationsDir, f), 'utf8'))
    .join('\n\n');

  if (externalClient) {
    await externalClient.query(combinedSql);
    return;
  }

  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not configured. Set it in backend/.env before migrating.');
  }

  const pool = await createPgPool(process.env.DATABASE_URL);
  try {
    await pool.query(combinedSql);
    const target = pool.isPglite ? `local persistent PGlite (${pool.dataDir})` : 'PostgreSQL';
    console.log(`Applied ${sqlFiles.join(', ')} successfully on ${target}.`);
  } finally {
    await pool.end();
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  runMigrations().catch((err) => {
    console.error('Migration failed:', err);
    process.exit(1);
  });
}
