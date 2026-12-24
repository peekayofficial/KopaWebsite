import nodemailer from 'nodemailer';

export const DEFAULT_RECIPIENT = 'official.market.watcher@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Returns the configured destination email address for contact submissions.
 */
export function getRecipientEmail() {
  return (process.env.CONTACT_TO_EMAIL || DEFAULT_RECIPIENT).trim();
}

function stripOuterQuotes(value) {
  const trimmed = String(value || '').trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

/**
 * Resolves SMTP / API configuration from environment variables.
 */
export function getMailConfig() {
  const recipient = getRecipientEmail();
  const rawSmtpPass = stripOuterQuotes(process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS || '');
  const smtpUser = stripOuterQuotes(process.env.SMTP_USER || recipient);
  const smtpHost = stripOuterQuotes(process.env.SMTP_HOST || 'smtp.gmail.com');
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  // Google displays App Passwords as four 4-letter groups separated by spaces; strip those spaces safely.
  const smtpPass =
    smtpHost.toLowerCase().includes('gmail.com') &&
    /^[a-z]{4}(?:\s+[a-z]{4}){3}$/i.test(rawSmtpPass)
      ? rawSmtpPass.replace(/\s+/g, '')
      : rawSmtpPass;
  const resendApiKey = stripOuterQuotes(process.env.RESEND_API_KEY || '');
  const isTestTransport = process.env.MAIL_MODE === 'test';

  let provider = null;
  if (smtpPass) {
    provider = 'smtp';
  } else if (resendApiKey) {
    provider = 'resend';
  } else if (isTestTransport) {
    provider = 'test';
  }

  return {
    recipient,
    smtpHost,
    smtpPort,
    smtpUser,
    smtpPass,
    resendApiKey,
    resendFrom: (process.env.RESEND_FROM_EMAIL || `NextGen Watcher <onboarding@resend.dev>`).trim(),
    provider,
    configured: provider === 'smtp' || provider === 'resend',
  };
}

/**
 * Returns strictly non-secret shape diagnostics to troubleshoot mail auth errors in logs.
 */
export function getSafeMailDiagnostics(config = getMailConfig()) {
  const rawPass = (process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS || '').trim();
  return {
    provider: config.provider,
    smtpHost: config.smtpHost,
    smtpPort: config.smtpPort,
    smtpUserValidEmail: EMAIL_REGEX.test(config.smtpUser),
    smtpUserIsGmail: config.smtpUser.toLowerCase().endsWith('@gmail.com'),
    smtpUserSameAsRecipient: config.smtpUser.toLowerCase() === config.recipient.toLowerCase(),
    smtpPassLength: config.smtpPass.length,
    smtpPassIs16Alpha: /^[a-z]{16}$/i.test(config.smtpPass),
    smtpPassStartsWithRe: config.smtpPass.startsWith('re_'),
    smtpPassHadOuterQuotes: rawPass !== stripOuterQuotes(rawPass),
    smtpPassHasWhitespace: /\s/.test(config.smtpPass),
  };
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanText(value, maxLen) {
  return typeof value === 'string' ? value.trim().slice(0, maxLen) : '';
}

/**
 * Validates and normalizes incoming contact form payloads.
 */
export function validateContactPayload(rawBody) {
  const body = rawBody && typeof rawBody === 'object' ? rawBody : {};

  // Honeypot field: silently treat filled hidden inputs as spam bots
  const honeypot = cleanText(body._gotcha || body.website, 200);
  if (honeypot) {
    return { spam: true, errors: [] };
  }

  const name = cleanText(body.name, 100);
  const email = cleanText(body.email, 160);
  const whatsapp = cleanText(body.whatsapp, 40) || 'Not provided';
  const topic = cleanText(body.topic || body.interest_path, 80) || 'General Inquiry';
  const message = cleanText(body.message, 4000);

  const errors = [];
  if (name.length < 2) {
    errors.push('Please enter your name (at least 2 characters).');
  }
  if (!EMAIL_REGEX.test(email)) {
    errors.push('Please enter a valid email address.');
  }
  if (message.length < 5) {
    errors.push('Please write a message (at least 5 characters).');
  }

  if (errors.length > 0) {
    return { spam: false, valid: false, errors };
  }

  return {
    spam: false,
    valid: true,
    errors: [],
    data: {
      name,
      email,
      whatsapp,
      topic,
      message,
      submittedAt: new Date().toISOString(),
    },
  };
}

/**
 * Builds plain-text and HTML email content targeting official.market.watcher@gmail.com.
 */
export function buildContactEmail(data, fromAddress, recipientAddress) {
  const subject = `[NextGen Watcher] ${data.topic} — from ${data.name}`;
  const text = [
    'New Contact Message — NextGen Watcher',
    '======================================',
    `Topic:      ${data.topic}`,
    `Name:       ${data.name}`,
    `Email:      ${data.email}`,
    `WhatsApp:   ${data.whatsapp}`,
    `Timestamp:  ${data.submittedAt}`,
    '',
    'Message:',
    data.message,
  ].join('\n');

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background:#05070E; color:#F1F5FF; padding:24px; border-radius:12px;">
      <div style="max-width:600px; margin:0 auto; background:#0B1020; border:1px solid #1E293B; border-radius:12px; padding:24px;">
        <p style="margin:0 0 8px; font-size:12px; letter-spacing:1.4px; text-transform:uppercase; color:#22D3EE; font-weight:700;">
          NextGen Watcher · Website Contact Form
        </p>
        <h2 style="margin:0 0 16px; font-size:20px; color:#FFFFFF;">
          ${escapeHtml(data.topic)}
        </h2>
        <table style="width:100%; border-collapse:collapse; margin-bottom:20px; font-size:14px;">
          <tr>
            <td style="padding:8px 0; color:#94A3B8; width:110px;">From Name</td>
            <td style="padding:8px 0; color:#F8FAFC; font-weight:600;">${escapeHtml(data.name)}</td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#94A3B8;">Reply Email</td>
            <td style="padding:8px 0; color:#22D3EE;"><a href="mailto:${escapeHtml(data.email)}" style="color:#22D3EE;">${escapeHtml(data.email)}</a></td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#94A3B8;">WhatsApp</td>
            <td style="padding:8px 0; color:#F8FAFC;">${escapeHtml(data.whatsapp)}</td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#94A3B8;">Sent At</td>
            <td style="padding:8px 0; color:#CBD5E1; font-size:12px;">${escapeHtml(data.submittedAt)}</td>
          </tr>
        </table>
        <div style="background:#05070E; border:1px solid #1E293B; border-radius:8px; padding:16px;">
          <p style="margin:0 0 6px; font-size:11px; text-transform:uppercase; letter-spacing:1px; color:#94A3B8;">Message</p>
          <p style="margin:0; font-size:14px; line-height:1.6; color:#E2E8F0; white-space:pre-wrap;">${escapeHtml(data.message)}</p>
        </div>
      </div>
    </div>
  `.trim();

  return {
    from: fromAddress,
    to: recipientAddress,
    replyTo: `"${data.name.replace(/"/g, '')}" <${data.email}>`,
    subject,
    text,
    html,
  };
}

/**
 * Dispatches a validated contact submission via SMTP (Nodemailer), Resend, or test transport.
 */
export async function sendContactEmail(data) {
  const config = getMailConfig();

  if (config.provider === 'smtp') {
    const transporter = nodemailer.createTransport({
      host: config.smtpHost,
      port: config.smtpPort,
      secure: config.smtpPort === 465,
      auth: {
        user: config.smtpUser,
        pass: config.smtpPass,
      },
    });

    const mail = buildContactEmail(
      data,
      `"NextGen Watcher Desk" <${config.smtpUser}>`,
      config.recipient
    );
    const info = await transporter.sendMail(mail);
    return {
      delivered: true,
      provider: 'smtp',
      messageId: info.messageId,
      recipient: config.recipient,
    };
  }

  if (config.provider === 'resend') {
    const mail = buildContactEmail(data, config.resendFrom, config.recipient);
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: mail.from,
        to: [mail.to],
        reply_to: data.email,
        subject: mail.subject,
        html: mail.html,
        text: mail.text,
      }),
    });

    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(payload?.message || `Resend returned HTTP ${response.status}`);
    }

    return {
      delivered: true,
      provider: 'resend',
      messageId: payload.id || 'resend-ok',
      recipient: config.recipient,
    };
  }

  if (config.provider === 'test') {
    const transporter = nodemailer.createTransport({ jsonTransport: true });
    const mail = buildContactEmail(
      data,
      `"NextGen Watcher Desk" <${config.recipient}>`,
      config.recipient
    );
    const info = await transporter.sendMail(mail);
    return {
      delivered: true,
      provider: 'test',
      messageId: info.messageId || 'test-transport',
      recipient: config.recipient,
    };
  }

  return {
    delivered: false,
    reason: 'MAIL_NOT_CONFIGURED',
    recipient: config.recipient,
  };
}
