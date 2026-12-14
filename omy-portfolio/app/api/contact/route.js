import nodemailer from 'nodemailer';
import { email as recipient } from '../../../data/site.js';

export const runtime = 'nodejs';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return Response.json({ error: 'Expected a JSON request.' }, { status: 415 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const sender = typeof body?.email === 'string' ? body.email.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';

  if (!name || name.length > 100 || !emailPattern.test(sender) || sender.length > 254 || !message || message.length > 5000) {
    return Response.json({ error: 'Enter a valid name, email, and message.' }, { status: 400 });
  }

  const gmailUser = process.env.GMAIL_USER;
  const appPassword = process.env.GMAIL_APP_PASSWORD;

  if (!gmailUser || !appPassword) {
    return Response.json({ error: 'Email delivery is not configured yet.' }, { status: 503 });
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: gmailUser, pass: appPassword },
  });

  try {
    await transporter.sendMail({
      from: gmailUser,
      to: recipient,
      replyTo: sender,
      subject: 'New portfolio contact message',
      text: `Name: ${name}\nEmail: ${sender}\n\n${message}`,
    });

    return Response.json({ message: 'Message sent successfully.' });
  } catch (error) {
    console.error('Portfolio contact email delivery failed:', error);
    return Response.json({ error: 'Email delivery failed. Please try again later.' }, { status: 502 });
  }
}
