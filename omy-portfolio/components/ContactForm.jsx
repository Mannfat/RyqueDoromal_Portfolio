'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  async function sendMessage(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);

    setSending(true);
    setStatus('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.get('name'),
          email: form.get('email'),
          message: form.get('message'),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'The message could not be sent.');
      }

      formElement.reset();
      setStatus('Message sent successfully.');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'The message could not be sent.');
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={sendMessage}>
      <div className="contact-fields">
        <label>
          <span>Name</span>
          <input type="text" name="name" placeholder="Your name" maxLength="100" required />
        </label>
        <label>
          <span>Email</span>
          <input type="email" name="email" placeholder="you@example.com" maxLength="254" required />
        </label>
      </div>
      <label>
        <span>Message</span>
        <textarea name="message" rows="5" maxLength="5000" placeholder="Tell me about your project or opportunity..." required />
      </label>
      <div className="contact-actions">
        <button className="btn pri" type="submit" disabled={sending}>
          {sending ? 'Sending...' : 'Send message'}
        </button>
        {status && <span className="contact-status" role="status">{status}</span>}
      </div>
    </form>
  );
}
