import { getSafeMailDiagnostics, sendContactEmail, validateContactPayload } from '../server/mailer.mjs';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON request body.' });
    }
  }

  const validation = validateContactPayload(body);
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

  try {
    const result = await sendContactEmail(validation.data);
    if (!result.delivered) {
      return res.status(503).json({
        ok: false,
        delivered: false,
        code: 'MAIL_NOT_CONFIGURED',
        recipient: result.recipient,
        error:
          'Server mail credentials (GMAIL_APP_PASSWORD or RESEND_API_KEY) are not configured in environment variables yet.',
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
    console.error('[nextgen-watcher/api/contact] Email send failed:', err, {
      diagnostics: getSafeMailDiagnostics(),
    });
    return res.status(502).json({
      ok: false,
      delivered: false,
      code: 'EMAIL_SEND_FAILED',
      error: 'Email server failed to deliver this message. Please try again or reach us directly.',
    });
  }
}
