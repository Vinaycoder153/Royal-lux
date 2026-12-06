import { Pool } from 'pg';

const databaseUrl = process.env.DATABASE_URL;

export function getDatabaseConfigurationError(connectionString: string | undefined): string | null {
  if (!connectionString) return null;

  try {
    const url = new URL(connectionString);
    const validProtocol = url.protocol === 'postgres:' || url.protocol === 'postgresql:';
    if (validProtocol && url.hostname && url.pathname.length > 1 && url.username && url.password) return null;
  } catch {
    return 'DATABASE_URL is not a valid PostgreSQL connection URI.';
  }

  return 'DATABASE_URL is malformed. Check the full PostgreSQL URI and URL-encode reserved credential characters (for example, ? as %3F).';
}

export const databaseConfigurationError = getDatabaseConfigurationError(databaseUrl);
export const database = databaseConfigurationError || !databaseUrl
  ? null
  : new Pool({
      connectionString: databaseUrl,
      connectionTimeoutMillis: 5000,
      idleTimeoutMillis: 30000,
      max: 5,
    });