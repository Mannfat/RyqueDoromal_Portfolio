'use client';

import { useState } from 'react';

export default function ContactForm({ email }) {
  const [status, setStatus] = useState('');

  function sendMessage(event) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = String(form.get('name')).trim();
    const sender = String(form.get('email')).trim();
    const message = String(form.get('message')).trim();
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${sender}\n\n${message}`);

    setStatus('Opening your email app...');
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="contact-form" onSubmit={sendMessage}>
      <div className="contact-fields">
        <label>
          <span>Name</span>
          <input type="text" name="name" placeholder="Your name" required />
        </label>
        <label>
          <span>Email</span>
          <input type="email" name="email" placeholder="you@example.com" required />
        </label>
      </div>
      <label>
        <span>Message</span>
        <textarea name="message" rows="5" placeholder="Tell me about your project or opportunity..." required />
      </label>
      <div className="contact-actions">
        <button className="btn pri" type="submit">Send message</button>
        {status && <span className="contact-status" role="status">{status}</span>}
      </div>
    </form>
  );
}
