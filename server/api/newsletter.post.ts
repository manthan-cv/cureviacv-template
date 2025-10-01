import { defineEventHandler, readBody } from 'h3';
import { useRuntimeConfig } from '#imports';
import nodemailer from 'nodemailer';
import validator from 'validator';
import createDOMPurify from 'dompurify';
import { JSDOM } from 'jsdom';
import crypto from 'node:crypto';

// ---------- DOMPurify (server-side) ----------
const window = new JSDOM('').window as any;
const DOMPurify = createDOMPurify(window);

// ---------- Types ----------
type NewsletterBody = {
  email?: string | null;
};

// ---------- Helpers ----------
const clean = (v: unknown) =>
  DOMPurify.sanitize(String(v ?? ''), { ALLOWED_TAGS: [], ALLOWED_ATTR: [] }).trim();

function sanitizeAll(body: NewsletterBody) {
  return {
    email: clean(body.email),
  };
}

function validate({ email }: { email: string }) {
  const errors: Record<string, string> = {};
  if (!email || !validator.isEmail(email)) errors.email = 'Enter a valid email address.';
  if (email.length > 254) errors.email = 'Email address is too long.';
  return errors;
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function newsletterHtmlTable(data: { email: string }, siteName?: string) {
  return `
  <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-family:Arial,Helvetica,sans-serif">
    <thead>
      <tr>
        <th colspan="2" style="text-align:left;padding:12px;border:1px solid #ddd;background:#f5f6f7">
          ${escapeHtml(siteName || 'Website')} — Newsletter Signup
        </th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="padding:8px 12px;border:1px solid #ddd;font-weight:600">Email</td>
        <td style="padding:8px 12px;border:1px solid #ddd;">${escapeHtml(data.email)}</td>
      </tr>
      <tr>
        <td style="padding:8px 12px;border:1px solid #ddd;font-weight:600">Signup Date</td>
        <td style="padding:8px 12px;border:1px solid #ddd;">${new Date().toLocaleString()}</td>
      </tr>
    </tbody>
  </table>`;
}

function userConfirmHtml(email: string, siteName?: string) {
  return `
  <div style="font-family:Arial,Helvetica,sans-serif;line-height:1.5">
    <h2 style="margin:0 0 12px">Welcome to our newsletter!</h2>
    <p style="margin:0 0 8px">Hi there! Thanks for subscribing to ${escapeHtml(siteName || 'our')} newsletter.</p>
    <p style="margin:0 0 8px">We'll keep you updated with the latest health & wellness tips, product launches, and exclusive offers.</p>
    <p style="margin:12px 0 0;color:#666;font-size:12px">This is an automated confirmation email.</p>
  </div>`;
}

export default defineEventHandler(async (event) => {
  const correlationId = crypto.randomUUID();
  console.log(`🚀 [${correlationId}] Newsletter signup started`);

  // Read SMTP from runtimeConfig
  const cfg = useRuntimeConfig(event);
  const smtpHost = cfg.hostName as string | undefined;
  const smtpPort = String(cfg.portName ?? '');
  const smtpUser = cfg.userId as string | undefined;
  const smtpPass = cfg.password as string | undefined;

  console.log(`🔧 [${correlationId}] SMTP Config:`, {
    host: smtpHost,
    port: smtpPort,
    user: smtpUser,
    hasPassword: !!smtpPass
  });

  // Support email for newsletter notifications
  const supportTo = cfg.supportTo || smtpUser || '';
  console.log(`📧 [${correlationId}] Support email:`, supportTo);

  // Validate required config up front
  const missing: string[] = [];
  if (!smtpHost) missing.push('runtimeConfig.hostName (SMTP_HOST)');
  if (!smtpPort) missing.push('runtimeConfig.portName (SMTP_PORT)');
  if (!smtpUser) missing.push('runtimeConfig.userId (SMTP_USER)');
  if (!smtpPass) missing.push('runtimeConfig.password (SMTP_PASS)');

  try {
    if (missing.length) {
      console.error(`❌ [${correlationId}] Missing SMTP config:`, missing);
      return { ok: false, code: 'SERVER_ERROR', correlationId, message: 'Service misconfiguration. Please try again later.' };
    }

    console.log(`📝 [${correlationId}] Reading request body...`);
    const body = await readBody<NewsletterBody>(event);
    console.log(`📋 [${correlationId}] Newsletter data received:`, {
      email: body.email
    });

    const { email } = sanitizeAll(body);
    console.log(`🧹 [${correlationId}] Data sanitized successfully`);

    const errors = validate({ email });
    console.log(`✅ [${correlationId}] Validation result:`, {
      hasErrors: Object.keys(errors).length > 0,
      errors
    });

    if (Object.keys(errors).length) {
      console.log(`❌ [${correlationId}] Validation failed, returning errors`);
      return { ok: false, code: 'VALIDATION_ERROR', correlationId, errors };
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(smtpPort),
      secure: smtpPort === '465',
      auth: { user: smtpUser, pass: smtpPass },
    });

    // Support notification email
    const supportInfo = await transporter.sendMail({
      to: supportTo,
      subject: 'New Newsletter Signup',
      html: newsletterHtmlTable({ email }, cfg.public.siteName),
      text: `New newsletter signup:

Email: ${email}
Signup Date: ${new Date().toLocaleString()}`,
      replyTo: email
    });

    // User confirmation email
    await transporter.sendMail({
      to: email,
      subject: `Welcome to ${cfg.public.siteName || 'our'} Newsletter!`,
      html: userConfirmHtml(email, cfg.public.siteName),
      text: `Welcome to ${cfg.public.siteName || 'our'} newsletter! Thanks for subscribing. We'll keep you updated with the latest health & wellness tips and exclusive offers.`,
      headers: { 'X-Correlation-ID': correlationId, 'In-Reply-To': supportInfo.messageId },
    });

    console.log(`✅ [${correlationId}] Newsletter signup completed successfully`);
    return { ok: true, code: 'OK', correlationId };
  } catch (err: any) {
    console.error('[newsletter]', { correlationId, name: err?.name, message: err?.message, stack: err?.stack });
    return { ok: false, code: 'SERVER_ERROR', correlationId, message: 'Something went wrong. Please try again later.' };
  }
});