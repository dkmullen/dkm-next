'use server';

import { CONTACT_API_URL } from '@/lib/config';

export type ContactState = {
  status: 'idle' | 'success' | 'error';
  /** Goes up by one on each success, so the form can be cleared then. */
  round: number;
};

const EMAIL_PATTERN = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
const MAX_MESSAGE_LENGTH = 5000;

/**
 * Validates the contact form on the server and forwards it to the contact
 * API. No API key is needed: the endpoint is public.
 */
export async function sendMessage(previous: ContactState, formData: FormData): Promise<ContactState> {
  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const message = String(formData.get('message') ?? '').trim();
  const failed = { status: 'error' as const, round: previous.round };

  if (!name || !EMAIL_PATTERN.test(email) || !message || message.length > MAX_MESSAGE_LENGTH) {
    return failed;
  }

  try {
    const response = await fetch(CONTACT_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message }),
    });
    if (!response.ok) return failed;
    return { status: 'success', round: previous.round + 1 };
  } catch (error) {
    console.error('Contact form failed:', error);
    return failed;
  }
}
