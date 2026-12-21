import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import app from './server/app';

// Support local development with .env.local (recommended) or .env.
dotenv.config({ path: '.env.local' });
dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: {
      middlewareMode: true,
      host: '0.0.0.0',
      port: PORT,
    },
    appType: 'spa',
  });
  app.use(vite.middlewares);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Nusa AI Server] Ready and listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[Nusa AI Server] Failed to start:', err);
  process.exit(1);
});