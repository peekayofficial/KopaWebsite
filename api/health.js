import { getMailConfig } from '../server/mailer.mjs';

export default function handler(_req, res) {
  const cfg = getMailConfig();
  res.status(200).json({
    ok: true,
    service: 'nextgen-watcher-contact-api',
    recipient: cfg.recipient,
    configured: cfg.configured,
    provider: cfg.provider,
  });
}
