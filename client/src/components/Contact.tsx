import { useState, type FormEvent } from 'react';
import { PROFILE } from '../core/content';
import { sendContactMessage } from '../services/contact';
import type { ContactPayload } from '../types/contact';
import styles from './Contact.module.scss';
import { Reveal } from './Reveal';

type SubmitState = 'idle' | 'sending' | 'success' | 'error';
type Field = 'name' | 'email' | 'subject' | 'message';

const EMPTY: ContactPayload = { name: '', email: '', subject: '', message: '', website: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Mirrors the server rules so people see problems before submitting. */
function validate(form: ContactPayload): Partial<Record<Field, string>> {
  const errors: Partial<Record<Field, string>> = {};
  const check = (field: Field, value: string, min: number, max: number) => {
    const trimmed = value.trim();
    if (!trimmed) errors[field] = 'This field is required.';
    else if (trimmed.length < min) errors[field] = `Use at least ${min} characters.`;
    else if (trimmed.length > max) errors[field] = `Keep this under ${max} characters.`;
  };
  check('name', form.name, 2, 100);
  check('subject', form.subject, 3, 150);
  check('message', form.message, 10, 3000);
  if (!form.email.trim()) errors.email = 'This field is required.';
  else if (!EMAIL_PATTERN.test(form.email.trim()) || form.email.trim().length > 200) {
    errors.email = 'Enter a valid email address.';
  }
  return errors;
}

export function Contact() {
  const [form, setForm] = useState<ContactPayload>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [state, setState] = useState<SubmitState>('idle');
  const [status, setStatus] = useState('');

  const errors = validate(form);
  const shownError = (field: Field) => (touched[field] ? errors[field] : undefined);

  const update = (field: keyof ContactPayload) => (event: { target: { value: string } }) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };
  const touch = (field: Field) => () => setTouched((current) => ({ ...current, [field]: true }));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === 'sending') return;

    const allFields: Field[] = ['name', 'email', 'subject', 'message'];
    setTouched(Object.fromEntries(allFields.map((f) => [f, true])));

    if (Object.keys(errors).length > 0) {
      setState('error');
      setStatus('Check the highlighted fields and try again.');
      return;
    }

    setState('sending');
    setStatus('');
    try {
      const response = await sendContactMessage(form);
      setState('success');
      setStatus(response.message === 'Message sent.' ? "Message sent. I'll reply by email." : response.message);
      setForm(EMPTY);
      setTouched({});
    } catch (error) {
      setState('error');
      setStatus(error instanceof Error ? error.message : 'Message could not be sent.');
    }
  }

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className={`container ${styles.contact__grid}`}>
        <Reveal>
          <div>
            <h2 id="contact-title" className="section-title">
              Let&apos;s talk
            </h2>
            <p className={styles.contact__lede}>
              Questions about a project, a paper, or an AI system you are building? Send a note and it comes straight to my inbox.
            </p>
            <p className={styles.contact__direct}>
              Or write to <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a> directly.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <form className={styles.contact__form} onSubmit={handleSubmit} noValidate>
            <div className={styles['field-row']}>
              <Field
                id="contact-name"
                label="Name"
                error={shownError('name')}
                autoComplete="name"
                value={form.name}
                onChange={update('name')}
                onBlur={touch('name')}
              />
              <Field
                id="contact-email"
                label="Email"
                type="email"
                error={shownError('email')}
                autoComplete="email"
                value={form.email}
                onChange={update('email')}
                onBlur={touch('email')}
              />
            </div>

            <Field
              id="contact-subject"
              label="Subject"
              error={shownError('subject')}
              value={form.subject}
              onChange={update('subject')}
              onBlur={touch('subject')}
            />

            <Field
              id="contact-message"
              label="Message"
              multiline
              error={shownError('message')}
              value={form.message}
              onChange={update('message')}
              onBlur={touch('message')}
            />

            {/* Honeypot: hidden from people, usually filled in by bots. */}
            <div className={styles.hp} aria-hidden="true">
              <label>
                Leave this field empty
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={update('website')}
                />
              </label>
            </div>

            <div className={styles.contact__footer}>
              <button className="btn btn--primary" type="submit" disabled={state === 'sending'}>
                {state === 'sending' ? 'Sending' : 'Send message'}
              </button>

              <p
                className={`${styles.contact__status} ${state === 'success' ? styles['is-success'] : ''} ${
                  state === 'error' ? styles['is-error'] : ''
                }`}
                role="status"
                aria-live="polite"
              >
                {status}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

interface FieldProps {
  id: string;
  label: string;
  value: string;
  error?: string;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
  onChange: (event: { target: { value: string } }) => void;
  onBlur: () => void;
}

function Field({ id, label, value, error, type = 'text', autoComplete, multiline, onChange, onBlur }: FieldProps) {
  const errorId = `${id}-error`;
  const common = {
    id,
    value,
    onChange,
    onBlur,
    autoComplete,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
  };
  return (
    <div className={styles.field}>
      <label className={styles['field__label']} htmlFor={id}>
        {label}
      </label>
      {multiline ? (
        <textarea rows={6} {...common} />
      ) : (
        <input type={type} {...common} />
      )}
      {error && (
        <span id={errorId} className={styles['field__error']}>
          {error}
        </span>
      )}
    </div>
  );
}
