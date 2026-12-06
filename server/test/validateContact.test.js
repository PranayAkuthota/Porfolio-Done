import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateContact } from '../src/utils/validateContact.js';

const valid = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  subject: 'Question about RAG',
  message: 'Hello, I would like to ask about your retrieval pipeline.',
  website: '',
};

test('accepts a valid submission and normalizes email', () => {
  const result = validateContact({ ...valid, email: ' ADA@Example.com ' });
  assert.equal(result.value.email, 'ada@example.com');
});

test('rejects filled honeypot as bot traffic', () => {
  assert.deepEqual(validateContact({ ...valid, website: 'http://spam' }), { rejected: true });
});

test('reports field errors for invalid input', () => {
  const result = validateContact({ ...valid, email: 'not-an-email', message: 'short' });
  assert.ok(result.errors.email);
  assert.ok(result.errors.message);
});

test('strips header-injection newlines from the subject', () => {
  const result = validateContact({ ...valid, subject: 'Hi\r\nBcc: x@y.com' });
  assert.ok(!result.value.subject.includes('\n'));
});
