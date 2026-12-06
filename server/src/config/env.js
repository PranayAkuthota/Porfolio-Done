/**
 * Environment configuration. Secrets are read from environment variables only.
 * Never commit a .env file; see server/.env.example.
 */
const splitList = (value) =>
  (value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

export const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  corsOrigins: splitList(process.env.CORS_ORIGINS || 'http://localhost:4200'),
  mongodbUri: process.env.MONGODB_URI || '',

  contact: {
    to: process.env.CONTACT_TO_EMAIL || '',
    from: process.env.CONTACT_FROM_EMAIL || '',
    resendApiKey: process.env.RESEND_API_KEY || '',
    smtp: {
      host: process.env.SMTP_HOST || '',
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      user: process.env.SMTP_USER || '',
      pass: process.env.SMTP_PASS || '',
    },
  },
};
