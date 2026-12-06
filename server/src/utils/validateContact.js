const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Remove control characters. Newlines are kept only in the message body.
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

const clean = (value, { keepNewlines = false } = {}) => {
  if (typeof value !== 'string') return '';
  const stripped = value.replace(CONTROL_CHARS, '');
  return (keepNewlines ? stripped.replace(/\r\n?/g, '\n') : stripped.replace(/[\r\n]+/g, ' ')).trim();
};

/**
 * Returns { rejected } for bot submissions (filled honeypot),
 * { errors } for invalid fields, or { value } with sanitized data.
 */
export function validateContact(body = {}) {
  if (clean(body.website)) {
    return { rejected: true };
  }

  const value = {
    name: clean(body.name),
    email: clean(body.email).toLowerCase(),
    subject: clean(body.subject),
    message: clean(body.message, { keepNewlines: true }),
  };

  const errors = {};

  if (value.name.length < 2 || value.name.length > 100) {
    errors.name = 'Enter a name between 2 and 100 characters.';
  }
  if (!EMAIL_PATTERN.test(value.email) || value.email.length > 200) {
    errors.email = 'Enter a valid email address.';
  }
  if (value.subject.length < 3 || value.subject.length > 150) {
    errors.subject = 'Enter a subject between 3 and 150 characters.';
  }
  if (value.message.length < 10 || value.message.length > 3000) {
    errors.message = 'Enter a message between 10 and 3000 characters.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  return { value };
}
