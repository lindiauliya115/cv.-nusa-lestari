import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { buildNusaAiSystemInstruction } from './server/knowledge';

// Support both local dev patterns: .env.local (recommended by README) and .env fallback.
dotenv.config({ path: '.env.local' });
dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 3000;
const MAX_HISTORY_MESSAGES = 12;

// Body parsing with generous limit
app.use(express.json({ limit: '5mb' }));

/**
 * Health check endpoint
 */
app.get('/api/health', (_req: Request, res: Response) => {
  const apiKey = process.env.GEMINI_API_KEY;
  const isKeyConfigured = Boolean(apiKey && apiKey !== 'MY_GEMINI_API_KEY' && apiKey.trim() !== '');

  res.json({
    status: 'ok',
    service: 'Nusa AI Assistant API (General-Purpose Gemini)',
    hasGeminiKey: isKeyConfigured,
    timestamp: new Date().toISOString(),
  });
});

/**
 * Sanitizes and formats multi-turn chat history for the Gemini API schema.
 * Ensures:
 * 1. Alternating turns: user -> model -> user -> ...
 * 2. The first message is always from 'user'.
 * 3. Consecutive messages from the same role are safely merged.
 * 4. The last message is from 'user'.
 */
function sanitizeContents(messages: Array<{ role: string; content: string }>) {
  const result: Array<{ role: 'user' | 'model'; parts: [{ text: string }] }> = [];

  for (const m of messages) {
    const text = String(m.content || '').trim();
    if (!text) continue;

    const role: 'user' | 'model' =
      m.role === 'assistant' || m.role === 'model' ? 'model' : 'user';

    // Gemini requires the first turn to be 'user'
    if (result.length === 0 && role !== 'user') {
      continue;
    }

    // Merge consecutive messages with the same role
    if (result.length > 0 && result[result.length - 1].role === role) {
      result[result.length - 1].parts[0].text += '\n\n' + text;
    } else {
      result.push({ role, parts: [{ text }] });
    }
  }

  // Ensure there is at least one user message
  if (result.length === 0) {
    return null;
  }

  // If the last message is from 'model', drop it so the model can respond to the last user message
  if (result[result.length - 1].role !== 'user') {
    result.pop();
  }

  return result.length > 0 ? result : null;
}

/**
 * Chat endpoint with Server-Sent Events (SSE) streaming
 */
app.post('/api/chat', async (req: Request, res: Response) => {
  const { messages } = req.body;

  if (!Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({ error: 'Format pesan tidak valid. Harap sertakan array messages.' });
    return;
  }

  const rawApiKey = process.env.GEMINI_API_KEY;
  const hasValidApiKey = Boolean(
    rawApiKey &&
    rawApiKey !== 'MY_GEMINI_API_KEY' &&
    rawApiKey.trim() !== ''
  );

  if (!hasValidApiKey) {
    res.status(503).json({
      error: 'GEMINI_API_KEY belum dikonfigurasi di environment server.',
      instructions: 'Silakan atur GEMINI_API_KEY melalui panel Settings > Secrets di AI Studio atau file .env.',
    });
    return;
  }

  const formattedContents = sanitizeContents(messages.slice(-MAX_HISTORY_MESSAGES));
  if (!formattedContents) {
    res.status(400).json({ error: 'Pesan pengguna tidak boleh kosong.' });
    return;
  }

  const conversationText = formattedContents
    .map((message) => message.parts[0].text)
    .join('\n');
  const includeCatalog =
    /\b(bibit|tanaman|katalog|stok|ketersediaan|tersedia|varietas|produk|jual|dijual|harga)\b|CV\.?\s*Nusa\s+Lestari/i.test(
      conversationText
    );
  const systemInstruction = buildNusaAiSystemInstruction(includeCatalog);

  // Set SSE response headers
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders?.();

  const ai = new GoogleGenAI({
    apiKey: rawApiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  // Start with the lighter, faster model and fall back to broader Flash models.
  const candidateModels = [
    'gemini-3.5-flash-lite',
    'gemini-3.5-flash',
    'gemini-3.8-flash',
  ];

  let streamSuccess = false;
  let lastErrorDetail = '';

  for (const model of candidateModels) {
    try {
      console.log(`[Nusa AI] Calling model: ${model}...`);
      const stream = await ai.models.generateContentStream({
        model,
        contents: formattedContents,
        config: {
          systemInstruction,
          maxOutputTokens: 1024,
        },
      });

      let chunksCount = 0;
      for await (const chunk of stream) {
        const text = chunk.text;
        if (text) {
          chunksCount++;
          res.write(`data: ${JSON.stringify({ text })}\n\n`);
          (res as any).flush?.();
        }
      }

      console.log(`[Nusa AI] Model ${model} finished with ${chunksCount} chunks.`);
      res.write('data: [DONE]\n\n');
      res.end();
      streamSuccess = true;
      break;
    } catch (err: unknown) {
      const error = err as { message?: string; status?: number };
      lastErrorDetail = error?.message || String(error);
      console.warn(`[Nusa AI] Model ${model} failed:`, lastErrorDetail.slice(0, 150));
      await new Promise((r) => setTimeout(r, 200));
    }
  }

  if (!streamSuccess) {
    console.error('[Nusa AI] All Gemini candidate models failed:', lastErrorDetail);
    // Honest error reporting - never replace with canned/static answers
    const errorMessage = `⚠️ Maaf, terjadi kendala saat memproses jawaban dari Gemini AI (${lastErrorDetail.slice(0, 150)}). Silakan coba kirim ulang pertanyaan Anda.`;
    res.write(`data: ${JSON.stringify({ text: errorMessage })}\n\n`);
    res.write('data: [DONE]\n\n');
    res.end();
  }
});

// Production vs Development Vite setup
async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    // In dev mode, mount Vite as middleware so HMR/dev tooling works seamlessly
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
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Nusa AI Server] Ready and listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[Nusa AI Server] Failed to start:', err);
  process.exit(1);
});
