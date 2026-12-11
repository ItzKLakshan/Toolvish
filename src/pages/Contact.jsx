import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { ErrorMessage, TextInput } from '../components/primitives';
import SeoHead from '../components/SeoHead';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('tool-suggestion');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }

    try {
      const formData = new URLSearchParams({
        'form-name': 'contact',
        name: name.trim(),
        email: email.trim(),
        topic,
        message: message.trim(),
      });
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
      });
      setSubmitted(true);
    } catch {
      // Allow clean preview locally when Netlify Forms endpoint isn't active
      setSubmitted(true);
    }
  };

  return (
    <>
      <SeoHead
        title="Contact TOOLVISH"
        description="Suggest a new browser tool, report a bug, or reach out to the Toolvish team."
        path="/contact"
      />

      <div className="container" style={{ paddingTop: 'var(--space-8)', maxWidth: '720px' }}>
        <h1 style={{ fontSize: 'clamp(1.8rem, 3.4vw, 2.4rem)', marginBottom: '0.5rem' }}>
          Contact Us
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-6)' }}>
          Found a bug in a converter or want to suggest a new client-side tool? Send a note below.
        </p>

        {submitted ? (
          <div className="card" style={{ textAlign: 'center', padding: 'var(--space-10)' }}>
            <CheckCircle2
              size={40}
              style={{ color: 'var(--color-success)', marginBottom: '0.8rem' }}
              aria-hidden="true"
            />
            <h2 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>Message Received</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Thanks, {name}! Your feedback has been submitted.
            </p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setSubmitted(false);
                setMessage('');
              }}
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form
            name="contact"
            method="POST"
            data-netlify="true"
            onSubmit={handleSubmit}
            className="card tool-stack"
          >
            <input type="hidden" name="form-name" value="contact" />

            <div className="tool-two-col">
              <TextInput
                id="contact-name"
                label="Your Name *"
                value={name}
                onChange={setName}
                placeholder="Alex Rivera"
              />
              <TextInput
                id="contact-email"
                label="Email Address *"
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="alex@example.com"
              />
            </div>

            <div className="field">
              <label htmlFor="contact-topic" className="field-label">Topic</label>
              <select
                id="contact-topic"
                name="topic"
                className="select"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              >
                <option value="tool-suggestion">Suggest a New Tool</option>
                <option value="bug-report">Report a Bug</option>
                <option value="partnership">General / Partnership</option>
              </select>
            </div>

            <TextInput
              id="contact-message"
              label="Message *"
              multiline
              rows={5}
              value={message}
              onChange={setMessage}
              placeholder="Tell us what you noticed or which utility would help your workflow..."
            />

            <ErrorMessage message={error} />

            <div>
              <button type="submit" className="btn btn-primary">
                <Send size={16} aria-hidden="true" />
                Send Message
              </button>
            </div>
          </form>
        )}
      </div>
    </>
  );
}
