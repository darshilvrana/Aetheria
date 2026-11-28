import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import pg from 'pg';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

const { Pool } = pg;

export async function createPgPool(connectionString = process.env.DATABASE_URL) {
  if (!connectionString) {
    throw new Error('DATABASE_URL environment variable is required to connect to PostgreSQL.');
  }

  if (connectionString.startsWith('pglite://')) {
    const rawTarget = connectionString.slice('pglite://'.length).trim() || 'database/local_pglite';
    const dataDir = path.isAbsolute(rawTarget) ? rawTarget : path.resolve(REPO_ROOT, rawTarget);
    fs.mkdirSync(dataDir, { recursive: true });

    const { PGlite } = await import('@electric-sql/pglite');
    const client = new PGlite(dataDir);
    await client.waitReady;

    const queryFn = async (sql, params = []) => {
      if (params.length === 0 && (sql.includes('CREATE TABLE') || sql.trim().split(';').filter(Boolean).length > 1)) {
        await client.exec(sql);
        return { rows: [], rowCount: 0 };
      }
      return client.query(sql, params);
    };

    return {
      isPglite: true,
      dataDir,
      query: queryFn,
      async connect() {
        return {
          query: queryFn,
          release() {},
        };
      },
      async end() {
        await client.close();
      },
    };
  }

  const isLocal =
    connectionString.includes('localhost') || connectionString.includes('127.0.0.1');

  return new Pool({
    connectionString,
    ssl: isLocal ? false : { rejectUnauthorized: false },
  });
}
