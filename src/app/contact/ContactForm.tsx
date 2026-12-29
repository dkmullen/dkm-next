'use client';

import { useActionState, useEffect, useState } from 'react';
import { type ContactState, sendMessage } from './actions';

const EMAIL_PATTERN = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
const initialState: ContactState = { status: 'idle', round: 0 };
const SUCCESS_MESSAGE_MS = 7000;

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendMessage, initialState);
  const [dismissed, setDismissed] = useState<ContactState | null>(null);

  // Hide the thank-you note after a few seconds. The timer callback sets state, not the effect body.
  useEffect(() => {
    if (state.status !== 'success') return;
    const timer = setTimeout(() => setDismissed(state), SUCCESS_MESSAGE_MS);
    return () => clearTimeout(timer);
  }, [state]);

  const showSuccess = state.status === 'success' && dismissed !== state;

  return (
    <>
      {/* Keyed by the success round: the fields are cleared after a successful send,
          but kept when a send fails so the visitor doesn't lose what they typed. */}
      <ContactFields
        key={state.status === 'success' ? state.round : 'editing'}
        action={formAction}
      />

      <div id="progress-bar" className={pending ? 'visible' : undefined} aria-hidden={!pending}>
        <span className="indicator">*</span>
        <span className="indicator">*</span>
        <span className="indicator">*</span>
      </div>

      {showSuccess && <p className="message-received">Thanks! I&apos;ll get back to you soon.</p>}
      {state.status === 'error' && (
        <p className="error-sending-message error-text" role="alert">
          Sorry, there was an error in sending the message. Please try again.
        </p>
      )}
    </>
  );
}

function ContactFields({ action }: { action: (formData: FormData) => void }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [pressed, setPressed] = useState(false);

  const emailValid = EMAIL_PATTERN.test(email);
  const emailInvalid = email !== '' && !emailValid;
  const canSubmit = name.trim() !== '' && message.trim() !== '' && emailValid;

  return (
    <form action={action}>
      <div className="form-element">
        <label htmlFor="name">Name:</label>
        <div>
          <input type="text" id="name" className="input" name="name" required value={name} onChange={(e) => setName(e.target.value)} />
        </div>
      </div>
      <div className="form-element">
        <label htmlFor="email">Email:</label>
        <br />
        <div>
          <input type="email" id="email" className="input" name="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div id="email-error-message" className={emailInvalid ? 'show' : 'hide'}>
          Please enter a valid email address.
        </div>
      </div>
      <div className="form-element">
        <label htmlFor="message">Message:</label>
        <div>
          <textarea
            cols={48}
            rows={10}
            className="input textarea"
            id="message"
            name="message"
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
      </div>

      <button
        type="submit"
        className={`button primary${canSubmit ? '' : ' disabled'}${pressed ? ' pressed' : ''}`}
        id="submit-button"
        disabled={!canSubmit}
        onMouseDown={() => setPressed(true)}
        onMouseUp={() => setPressed(false)}
        onMouseLeave={() => setPressed(false)}
      >
        Submit
      </button>
    </form>
  );
}
