import { createPgPool } from '../../../database/pgClient.js';

export async function createDatabasePool(connectionString = process.env.DATABASE_URL) {
  return createPgPool(connectionString);
}
