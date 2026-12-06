import { describe, expect, it } from 'vitest';
import { getDatabaseConfigurationError } from './database.js';

describe('getDatabaseConfigurationError', () => {
  it('accepts a complete PostgreSQL URI with an encoded password', () => {
    expect(getDatabaseConfigurationError('postgresql://postgres:pass%3Fword@db.example.test:5432/postgres?sslmode=require')).toBeNull();
  });

  it('rejects a URI with an unescaped reserved password character', () => {
    expect(getDatabaseConfigurationError('postgresql://postgres:?word@db.example.test:5432/postgres?sslmode=require')).toContain('URL-encode reserved credential characters');
  });
});