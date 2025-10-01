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
type ContactBody = {
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  company?: string | null;
  message?: string | null;
};

// ---------- Helpers ----------
const clean = (v: unknown) =>
  DOMPurify.sanitize(String(v ?? ''), { ALLOWED_TAGS: [], ALLOWED_ATTR: [] }).trim();

function sanitizeAll(body: ContactBody) {
  return {
    name: clean(body.name),
    email: clean(body.email),
    phone: clean(body.phone),
    company: clean(body.company),
    message: clean(body.message),
  };
}

function validate({ name, email, phone, company, message }: { name: string; email: string; phone: string; company: string; message: string }) {
  const errors: Record<string, string> = {};
  if (!name || name.length < 2) errors.name = 'Name must be at least 2 characters.';
  if (!email || !validator.isEmail(email)) errors.email = 'Enter a valid email address.';
  if (!message || !validator.isLength(message, { min: 25 })) errors.message = 'Message must be at least 25 characters.';
  
  // Phone is optional but if provided, validate format
  if (phone && phone.trim() && !/^\+?\d[\d\s\-\(\)]{9,}$/.test(phone.replace(/\s/g, ''))) {
    errors.phone = 'Enter a valid phone number.';
  }
  
  // Company is optional, no validation required
  
  // Length limits
  if (name.length > 120) errors.name = 'Name is too long.';
  if (phone && phone.length > 20) errors.phone = 'Phone number is too long.';
  if (company && company.length > 200) errors.company = 'Company name is too long.';
  if (message.length > 5000) errors.message = 'Message is too long.';
  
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

function supportHtmlTable(data: { name: string; email: string; phone: string; company: string; message: string }, siteName?: string) {
  const row = (label: string, value: string, opts?: { preLine?: boolean }) => {
    const tdBase = 'padding:8px 12px;border:1px solid #ddd;';
    const valueStyle = `${tdBase}${opts?.preLine ? 'white-space:pre-line;' : ''}`;
    return `<tr>
      <td style="${tdBase}font-weight:600">${escapeHtml(label)}</td>
      <td style="${valueStyle}">${escapeHtml(value || '')}</td>
    </tr>`;
  };
  return `
  <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-family:Arial,Helvetica,sans-serif">
    <thead>
      <tr>
        <th colspan="2" style="text-align:left;padding:12px;border:1px solid #ddd;background:#f5f6f7">
          ${escapeHtml(siteName || 'Website')} — Contact Form
        </th>
      </tr>
    </thead>
    <tbody>
      ${row('Name', data.name)}
      ${row('Email', data.email)}
      ${row('Phone', data.phone)}
      ${row('Company', data.company)}
      ${row('Message', data.message, { preLine: true })}
    </tbody>
  </table>`;
}

function userConfirmHtml(name: string) {
  return `
  <div style="font-family:Arial,Helvetica,sans-serif;line-height:1.5">
    <h2 style="margin:0 0 12px">We received your message</h2>
    <p style="margin:0 0 8px">Hi ${escapeHtml(name || 'there')}, thanks for reaching out. Our team will get back to you soon.</p>
    <p style="margin:12px 0 0;color:#666;font-size:12px">This is an automated confirmation email.</p>
  </div>`;
}

export default defineEventHandler(async (event) => {
  const correlationId = crypto.randomUUID();
  console.log(`🚀 [${correlationId}] Contact form submission started`);

  // Read SMTP from runtimeConfig ONLY (no silent env fallbacks)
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

  // Require explicit from/support to avoid masking config issues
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
    const body = await readBody<ContactBody>(event);
    console.log(`📋 [${correlationId}] Form data received:`, { 
      name: body.name, 
      email: body.email, 
      phone: body.phone, 
      company: body.company, 
      messageLength: body.message?.length 
    });

    const { name, email, phone, company, message } = sanitizeAll(body);
    console.log(`🧹 [${correlationId}] Data sanitized successfully`);
    
    const errors = validate({ name, email, phone, company, message });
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

    // Support email (safe HTML)
    const supportInfo = await transporter.sendMail({
      to: supportTo,
      subject: cfg.supportSubject || 'New Contact Form Submission',
      html: supportHtmlTable({ name, email, phone, company, message }, cfg.public.siteName),
      text: `New contact form submission

Name: ${name}
Email: ${email}
Phone: ${phone || '-'}
Company: ${company || '-'}
Message:
${message}`,
      // Header-injection hardening: pass as structured object (no raw header concatenation)
      replyTo: email
    });

    // User confirmation
    await transporter.sendMail({
      to: email,
      subject: cfg.confirmSubject || 'We received your message',
      html: userConfirmHtml(name),
      text: `Hi ${name || ''}, we received your message and will reply soon.`,
      headers: { 'X-Correlation-ID': correlationId, 'In-Reply-To': supportInfo.messageId },
    });

    return { ok: true, code: 'OK', correlationId };
  } catch (err: any) {
    console.error('[contact]', { correlationId, name: err?.name, message: err?.message, stack: err?.stack });
    return { ok: false, code: 'SERVER_ERROR', correlationId, message: 'Something went wrong. Please try again later.' };
  }
});