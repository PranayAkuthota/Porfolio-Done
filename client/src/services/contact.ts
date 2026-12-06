import { API_BASE_URL } from '../core/site.config';
import type { ContactPayload, ContactResponse } from '../types/contact';

const FALLBACK_ERROR = 'The message could not be sent. Please try again, or email me directly.';

/**
 * Resolves only when the server confirms delivery (2xx with ok: true).
 * Rejects with a user-facing message otherwise, so success is never shown falsely.
 */
export async function sendContactMessage(payload: ContactPayload): Promise<ContactResponse> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(FALLBACK_ERROR);
  }

  const data = (await response.json().catch(() => ({}))) as Partial<ContactResponse> & { message?: string };

  if (!response.ok || data.ok !== true) {
    throw new Error(data.message ?? FALLBACK_ERROR);
  }
  return { ok: true, message: data.message ?? 'Message sent.' };
}
