export default function ContactForm({ email }) {
  return (
    <form className="contact-form" action={`https://formsubmit.co/${email}`} method="POST">
      <input type="hidden" name="_subject" value="New portfolio contact message" />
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
      </div>
    </form>
  );
}
