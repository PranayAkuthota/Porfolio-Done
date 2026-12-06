import nodemailer from 'nodemailer';
import { config } from '../config/env.js';

/**
 * Delivery is available only when a sender, recipient and one transport
 * (Resend or SMTP) are configured. Without them, the API reports 503
 * instead of pretending the message was sent.
 */
export function isMailerConfigured() {
  const { to, from, resendApiKey, smtp } = config.contact;
  return Boolean(to && from && (resendApiKey || smtp.host));
}

function unavailable() {
  const error = new Error(
    "The contact form isn't set up yet. Please email me directly.",
  );
  error.status = 503;
  error.expose = true;
  return error;
}

async function sendWithResend({ name, email, subject, message }) {
  const { to, from, resendApiKey } = config.contact;
  let response;
  try {
    response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
    });
  } catch {
    const error = new Error('The email provider could not be reached.');
    error.status = 502;
    error.expose = true;
    throw error;
  }

  if (!response.ok) {
    const error = new Error('The email provider rejected the message.');
    error.status = 502;
    error.expose = true;
    throw error;
  }
}

async function sendWithSmtp({ name, email, subject, message }) {
  const { to, from, smtp } = config.contact;
  const transport = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    auth: smtp.user ? { user: smtp.user, pass: smtp.pass } : undefined,
  });

  await transport.sendMail({
    from,
    to,
    replyTo: email,
    subject: `[Portfolio] ${subject}`,
    text: `From: ${name} <${email}>\n\n${message}`,
  });
}

export async function sendContactEmail(payload) {
  if (!isMailerConfigured()) {
    throw unavailable();
  }

  if (config.contact.resendApiKey) {
    await sendWithResend(payload);
  } else {
    await sendWithSmtp(payload);
  }
}
