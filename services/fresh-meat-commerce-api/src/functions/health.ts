import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions';

app.http('health', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'health',
  handler: async (_request: HttpRequest, _context: InvocationContext): Promise<HttpResponseInit> => ({
    status: 200,
    jsonBody: { status: 'ok', services: { api: 'ready', postgres: 'not-connected', storage: 'not-connected' } },
  }),
});
