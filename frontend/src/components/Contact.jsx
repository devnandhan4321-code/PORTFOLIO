// #new start - validated contact form that hands the message to the visitor's email app
// previous: the form POSTed to /api/contact/ on the Django backend (backend/ is kept for later use)
import React, { useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';

const emptyForm = { name: '', email: '', message: '' };
const MAX_MESSAGE = 1500;

function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = 'Please enter at least 2 characters.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
    errors.email = 'Enter a valid email address, like you@example.com.';
  }
  if (form.message.trim().length < 10) errors.message = 'Please write at least 10 characters.';
  return errors;
}

function buildMailto(address, form) {
  const subject = `Portfolio message from ${form.name.trim()}`;
  const body = [
    `Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
    '',
    form.message.trim(),
  ].join('\n');
  return `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function Contact({ profile, onNotify }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverMessage, setServerMessage] = useState('');
  const summaryRef = useRef(null);
  const fields = {
    name: useRef(null),
    email: useRef(null),
    message: useRef(null),
  };

  const update = (field) => (event) => {
    const value = event.target.value;
    setForm((previous) => ({ ...previous, [field]: value }));
    if (touched[field]) {
      const nextErrors = validate({ ...form, [field]: value });
      setErrors((previous) => ({ ...previous, [field]: nextErrors[field] }));
    }
    if (status === 'error' && serverMessage) {
      setStatus('idle');
      setServerMessage('');
    }
  };

  const blur = (field) => () => {
    setTouched((previous) => ({ ...previous, [field]: true }));
    const nextErrors = validate(form);
    setErrors((previous) => ({ ...previous, [field]: nextErrors[field] }));
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, message: true });

    if (Object.keys(nextErrors).length) {
      setStatus('error');
      setServerMessage('Please fix the highlighted fields and try again.');
      window.requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setStatus('success');
    setServerMessage('');
    onNotify('Opening your email app — the message is pre-filled.');
    window.location.href = buildMailto(profile.email, form);
  };

  const reset = () => {
    setStatus('idle');
    setForm(emptyForm);
    setTouched({});
    setErrors({});
    setServerMessage('');
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      onNotify('Email copied to clipboard.');
    } catch {
      onNotify(`Could not copy — email ${profile.email}`);
    }
  };

  const errorList = Object.entries(errors).filter(([, message]) => Boolean(message));

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-copy" data-reveal>
          <span className="eyebrow">05 / GET IN TOUCH</span>
          <h2 id="contact-title">
            Have a good idea?
            <br />
            <em>Let&apos;s build it.</em>
          </h2>
          <p>
            I&apos;m open to entry-level opportunities, internships and interesting collaborations. Feel free to reach
            out — I read every message.
          </p>

          <div className="contact-email">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button className="icon-button" type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
              <Copy size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="social-links">
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={16} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={16} aria-hidden="true" /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
            <a href={`mailto:${profile.email}`}>
              <Mail size={16} aria-hidden="true" /> Email
            </a>
          </div>

          <p className="contact-note">
            <span className="live-dot" aria-hidden="true" /> {profile.availability}
          </p>
        </div>

        <div className="contact-form-wrap" data-reveal>
          {status === 'success' ? (
            <div className="form-success" role="status" aria-live="polite">
              <span className="success-icon">
                <Check size={22} aria-hidden="true" />
              </span>
              <h3>Last step — hit send.</h3>
              <p>
                Your email app should now be open with this message ready to send. If nothing happened, write to{' '}
                <a href={`mailto:${profile.email}`}>{profile.email}</a> directly.
              </p>
              <button className="text-button" type="button" onClick={reset}>
                Write another message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={submit} noValidate>
              {errorList.length > 0 && (
                <div className="error-summary" ref={summaryRef} tabIndex={-1} role="alert">
                  <p>Please fix these fields:</p>
                  <ul>
                    {errorList.map(([field, message]) => (
                      <li key={field}>
                        <a
                          href={`#contact-${field}`}
                          onClick={(event) => {
                            event.preventDefault();
                            fields[field]?.current?.focus();
                          }}
                        >
                          {message}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="field-row">
                <div className="field">
                  <label htmlFor="contact-name">
                    Your name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    ref={fields.name}
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={120}
                    required
                    value={form.name}
                    onChange={update('name')}
                    onBlur={blur('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Name"
                  />
                  {errors.name && (
                    <p className="field-error" id="contact-name-error">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="contact-email">
                    Email address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    ref={fields.email}
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                    value={form.email}
                    onChange={update('email')}
                    onBlur={blur('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p className="field-error" id="contact-email-error">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-message">
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  ref={fields.message}
                  name="message"
                  rows={5}
                  maxLength={MAX_MESSAGE}
                  required
                  value={form.message}
                  onChange={update('message')}
                  onBlur={blur('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error contact-message-hint' : 'contact-message-hint'}
                  placeholder="Tell me a little about it…"
                />
                <div className="field-foot">
                  {errors.message ? (
                    <p className="field-error" id="contact-message-error">
                      {errors.message}
                    </p>
                  ) : (
                    <p className="field-hint" id="contact-message-hint">
                      At least 10 characters. Sending opens your email app with this text ready.
                    </p>
                  )}
                  <span className="char-count" aria-live="off">
                    {form.message.length.toLocaleString()} / {MAX_MESSAGE.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="form-actions">
                <button className="button button-red" type="submit">
                  Open mail draft <Send size={16} aria-hidden="true" />
                </button>
                <p className="form-status" role="status" aria-live="polite">
                  {serverMessage}
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
// #new end
