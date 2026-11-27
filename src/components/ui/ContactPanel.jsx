import React, { useState } from 'react';
import { X, Mail, Phone, MapPin, Download, ExternalLink, Send } from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import { Button } from './Button';
import { CONTACT_DATA } from '../../data/contact';
import { useFocusTrap } from '../../hooks/useFocusTrap';

export function ContactPanel({ onClose, reducedMotion, inline = false }) {
  const trapRef = useFocusTrap(!inline);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Subject is required.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = encodeURIComponent(`[Portfolio] ${form.subject}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${CONTACT_DATA.email}?subject=${subject}&body=${body}`;
    setStatusMessage(
      `Opening your default email client to send this message to ${CONTACT_DATA.email}.`
    );
  };

  const content = (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3 rounded-[4px] border border-[#E9E6DF]/12 bg-[#191D20]/80 p-4 text-sm">
          <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#C8F169]">
            Direct Channels
          </h3>
          <a
            href={`mailto:${CONTACT_DATA.email}`}
            className="flex items-center gap-2.5 text-[#E9E6DF] hover:text-[#C8F169]"
          >
            <Mail className="h-4 w-4 text-[#A5B0B5]" />
            <span>{CONTACT_DATA.email}</span>
          </a>
          <a
            href={`tel:${CONTACT_DATA.phone.replace(/\s+/g, '')}`}
            className="flex items-center gap-2.5 text-[#E9E6DF] hover:text-[#C8F169]"
          >
            <Phone className="h-4 w-4 text-[#A5B0B5]" />
            <span>{CONTACT_DATA.phone}</span>
          </a>
          <div className="flex items-center gap-2.5 text-[#A5B0B5]">
            <MapPin className="h-4 w-4" />
            <span>{CONTACT_DATA.location}</span>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <a href={CONTACT_DATA.linkedin} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="sm">
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            </a>
            <a href={CONTACT_DATA.github} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="sm">
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            </a>
            <a href={CONTACT_DATA.cvPath} download={CONTACT_DATA.cvFileName}>
              <Button size="sm">
                <Download className="h-3.5 w-3.5" />
                <span>Download CV</span>
              </Button>
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          <div>
            <label htmlFor="contact-name" className="block font-mono text-[11px] uppercase text-[#A5B0B5]">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1 w-full rounded-[4px] border border-[#E9E6DF]/18 bg-[#101315] px-3 py-2 text-sm text-[#E9E6DF] focus:border-[#C8F169] focus:outline-none"
              placeholder="Your name"
            />
            {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="contact-email" className="block font-mono text-[11px] uppercase text-[#A5B0B5]">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1 w-full rounded-[4px] border border-[#E9E6DF]/18 bg-[#101315] px-3 py-2 text-sm text-[#E9E6DF] focus:border-[#C8F169] focus:outline-none"
              placeholder="you@example.com"
            />
            {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="contact-subject" className="block font-mono text-[11px] uppercase text-[#A5B0B5]">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="mt-1 w-full rounded-[4px] border border-[#E9E6DF]/18 bg-[#101315] px-3 py-2 text-sm text-[#E9E6DF] focus:border-[#C8F169] focus:outline-none"
              placeholder="Project or opportunity"
            />
            {errors.subject && <p className="mt-1 text-xs text-red-400">{errors.subject}</p>}
          </div>

          <div>
            <label htmlFor="contact-message" className="block font-mono text-[11px] uppercase text-[#A5B0B5]">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={3}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="mt-1 w-full rounded-[4px] border border-[#E9E6DF]/18 bg-[#101315] px-3 py-2 text-sm text-[#E9E6DF] focus:border-[#C8F169] focus:outline-none"
              placeholder="Tell me about your project or role..."
            />
            {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
          </div>

          {statusMessage && (
            <p className="rounded-[4px] border border-[#C8F169]/30 bg-[#C8F169]/10 p-2.5 text-xs text-[#C8F169]">
              {statusMessage}
            </p>
          )}

          <Button type="submit" className="w-full">
            <Send className="h-4 w-4" />
            <span>Compose Email</span>
          </Button>
        </form>
      </div>
    </div>
  );

  if (inline) return content;

  return (
    <div
      ref={trapRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-panel-title"
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <GlassPanel
        enableRefraction
        reducedMotion={reducedMotion}
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto p-6 md:p-8"
      >
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#E9E6DF]/12 pb-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C8F169]">
              Signal Station // East
            </span>
            <h2 id="contact-panel-title" className="mt-1 font-display text-2xl font-bold md:text-3xl">
              Contact Me
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close contact panel"
            className="rounded-[4px] border border-[#E9E6DF]/18 p-2 text-[#A5B0B5] transition-colors hover:border-[#C8F169] hover:text-[#E9E6DF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {content}
      </GlassPanel>
    </div>
  );
}
