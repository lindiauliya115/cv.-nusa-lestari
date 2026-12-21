// Keep the health check endpoint at /api/health while reusing the shared Express app.
import app from '../server/app.ts';

export default app;
