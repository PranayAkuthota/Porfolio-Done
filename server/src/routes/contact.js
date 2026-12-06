import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { ensureDatabase, isDatabaseConfigured } from '../db/connection.js';
import { ContactMessage } from '../models/ContactMessage.js';
import { sendContactEmail } from '../services/mailer.js';
import { validateContact } from '../utils/validateContact.js';

const router = Router();

// Note: in-memory limits are per serverless instance on Vercel. Use a shared
// store (for example Upstash Redis) if traffic justifies it.
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'Too many messages. Please try again in a few minutes.' },
});

router.post('/', contactLimiter, async (req, res, next) => {
  try {
    const result = validateContact(req.body);

    if (result.rejected) {
      return res.status(400).json({ message: 'The submission could not be accepted.' });
    }

    if (result.errors) {
      return res.status(422).json({
        message: 'Check the highlighted fields and try again.',
        errors: result.errors,
      });
    }

    // Record the submission first when a database is configured, so a failed
    // delivery is still visible. Storage problems never block delivery.
    let record = null;
    if (isDatabaseConfigured() && (await ensureDatabase())) {
      record = await ContactMessage.create(result.value);
    } else if (isDatabaseConfigured()) {
      console.warn('[contact] database unavailable; message will not be stored');
    }

    try {
      await sendContactEmail(result.value);
    } catch (error) {
      if (record) {
        await ContactMessage.updateOne({ _id: record._id }, { status: 'failed' });
      }
      throw error;
    }

    if (record) {
      await ContactMessage.updateOne({ _id: record._id }, { status: 'sent', deliveredAt: new Date() });
    }

    // Success is returned only after the provider accepted the message.
    return res.status(200).json({ ok: true, message: "Message sent. I'll reply by email." });
  } catch (error) {
    return next(error);
  }
});

export default router;
