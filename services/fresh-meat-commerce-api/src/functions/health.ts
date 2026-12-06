import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions';
import { database, databaseConfigurationError } from '../database.js';

app.http('health', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'health',
  handler: async (_request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> => {
    let postgres = 'not-configured';

    if (process.env.DATABASE_URL) {
      if (databaseConfigurationError) {
        postgres = 'misconfigured';
      } else if (database) {
        try {
          await database.query('SELECT 1');
          postgres = 'ready';
        } catch (error) {
          context.error('PostgreSQL health check failed.', error);
          postgres = 'unavailable';
        }
      }
    }

    const healthy = postgres === 'ready';
    return {
      status: healthy ? 200 : 503,
      jsonBody: {
        status: healthy ? 'ok' : 'degraded',
        services: { api: 'ready', postgres, storage: 'not-connected' },
        ...(postgres === 'misconfigured' && { detail: databaseConfigurationError }),
      },
    };
  },
});
