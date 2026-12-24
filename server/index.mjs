import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import {
  getMailConfig,
  sendContactEmail,
  validateContactPayload,
} from './mailer.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(__dirname, 'data');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.jsonl');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const app = express();
app.use(express.json({ limit: '32kb' }));

// Simple per-IP sliding window rate limiter (10 messages / 15 minutes)
const rateBuckets = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 10;

function isRateLimited(ip) {
  const now = Date.now();
  const history = (rateBuckets.get(ip) || []).filter((ts) => now - ts < WINDOW_MS);
  if (history.length >= MAX_REQUESTS) {
    rateBuckets.set(ip, history);
    return true;
  }
  history.push(now);
  rateBuckets.set(ip, history);
  return false;
}

function appendMessageArchive(entry) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.appendFileSync(MESSAGES_FILE, `${JSON.stringify(entry)}\n`, 'utf8');
  } catch (err) {
    console.warn('[nextgen-watcher] Could not persist message archive:', err?.message);
  }
}

app.get('/api/health', (_req, res) => {
  const cfg = getMailConfig();
  res.json({
    ok: true,
    service: 'nextgen-watcher-contact-api',
    recipient: cfg.recipient,
    configured: cfg.configured,
    provider: cfg.provider,
  });
});

app.post('/api/contact', async (req, res) => {
  const clientIp = req.ip || req.socket?.remoteAddress || 'unknown';
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      ok: false,
      code: 'RATE_LIMITED',
      error: 'Too many messages sent recently. Please wait a few minutes and try again.',
    });
  }

  const validation = validateContactPayload(req.body);
  if (validation.spam) {
    return res.status(200).json({ ok: true, delivered: true, ignored: true });
  }

  if (!validation.valid) {
    return res.status(400).json({
      ok: false,
      code: 'VALIDATION_ERROR',
      error: validation.errors[0],
      errors: validation.errors,
    });
  }

  const submission = validation.data;

  try {
    const result = await sendContactEmail(submission);

    appendMessageArchive({
      ...submission,
      delivered: result.delivered,
      provider: result.provider || result.reason,
      messageId: result.messageId || null,
    });

    if (!result.delivered) {
      return res.status(503).json({
        ok: false,
        delivered: false,
        code: 'MAIL_NOT_CONFIGURED',
        recipient: result.recipient,
        error:
          'Message saved to the server log, but live Gmail SMTP credentials (GMAIL_APP_PASSWORD or RESEND_API_KEY) are not configured in .env yet.',
      });
    }

    return res.status(200).json({
      ok: true,
      delivered: true,
      provider: result.provider,
      messageId: result.messageId,
      recipient: result.recipient,
    });
  } catch (err) {
    console.error('[nextgen-watcher] Email send failed:', err);
    appendMessageArchive({
      ...submission,
      delivered: false,
      provider: 'error',
      error: err?.message || 'Unknown transport error',
    });

    return res.status(502).json({
      ok: false,
      delivered: false,
      code: 'EMAIL_SEND_FAILED',
      error:
        'Could not deliver the message via email server right now. Check SMTP credentials or use WhatsApp / email directly.',
    });
  }
});

// Serve built static app in production mode when dist exists
const serveProd =
  process.argv.includes('--prod') ||
  process.env.NODE_ENV === 'production' ||
  process.env.SERVE_DIST === 'true';

if (serveProd && fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get(/^\/(?!api\/).*/, (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

const PORT = Number(process.env.PORT || 3001);
const HOST = process.env.HOST || '127.0.0.1';

app.listen(PORT, HOST, () => {
  const cfg = getMailConfig();
  console.log(
    `[nextgen-watcher-backend] listening on http://${HOST}:${PORT} -> recipient=${cfg.recipient} configured=${cfg.configured} provider=${cfg.provider || 'none'}`
  );
});
