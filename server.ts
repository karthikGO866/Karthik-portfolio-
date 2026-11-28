import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '128kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const body = (req.body || {}) as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2) {
      res.status(400).json({
        sent: false,
        configured: true,
        error: 'Please enter your full name (at least 2 characters).',
      });
      return;
    }

    if (!EMAIL_REGEX.test(email)) {
      res.status(400).json({
        sent: false,
        configured: true,
        error: 'Please provide a valid email address.',
      });
      return;
    }

    if (subject.length < 3) {
      res.status(400).json({
        sent: false,
        configured: true,
        error: 'Please enter a subject (at least 3 characters).',
      });
      return;
    }

    if (message.length < 10) {
      res.status(400).json({
        sent: false,
        configured: true,
        error: 'Please enter a message of at least 10 characters.',
      });
      return;
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const toEmail =
      process.env.CONTACT_TO_EMAIL?.trim() || 'karthikeya52584@gmail.com';
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      'Portfolio <onboarding@resend.dev>';

    if (!resendApiKey || resendApiKey === 'MY_RESEND_API_KEY') {
      res.status(503).json({
        sent: false,
        configured: false,
        error:
          'Automated email delivery is not configured on this server yet. Please use the direct email button below to send your message from your mail app.',
      });
      return;
    }

    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio Contact] ${subject}`,
          text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
        }),
      });

      if (!response.ok) {
        res.status(502).json({
          sent: false,
          configured: true,
          error:
            'Unable to deliver message right now through the email relay. Please try the direct email link below.',
        });
        return;
      }

      res.json({
        sent: true,
        configured: true,
        message:
          'Your message was sent successfully. Thank you for reaching out!',
      });
    } catch {
      res.status(502).json({
        sent: false,
        configured: true,
        error:
          'Network error while sending your message. Please use the direct email link below.',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`KARTHIK.DEV server running at http://localhost:${port}`);
  });
}

startServer();
