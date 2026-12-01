'use client';

import React, { useId, useState } from 'react';
import { SITE_CONTACT } from '@/data/content';
import { CheckIcon, MailIcon, PhoneIcon } from '@/components/Icons';

const PRESET_TOPICS = [
  'Immediate Survivor Support',
  'Drop-In Center Services',
  'Court Diversion Referral',
  'Volunteer / Mentorship',
  'Partner / Agency Collaboration',
  'Donation / Resource Drives',
  'General Support Inquiry',
] as const;

const CONTACT_METHODS = ['Discreet / Any', 'Email', 'Phone Call', 'Text Message'] as const;

export function ConfidentialContactForm({
  variant = 'compact',
  defaultTopic = 'Immediate Survivor Support',
  embedded = false,
}: {
  variant?: 'compact' | 'full';
  defaultTopic?: string;
  embedded?: boolean;
}) {
  const baseId = useId();
  const nameId = `${baseId}-name`;
  const emailId = `${baseId}-email`;
  const phoneId = `${baseId}-phone`;
  const topicId = `${baseId}-topic`;
  const messageId = `${baseId}-message`;
  const methodGroupId = `${baseId}-method`;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(defaultTopic);
  const [contactMethod, setContactMethod] = useState<string>('Discreet / Any');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const topicOptions = PRESET_TOPICS.includes(defaultTopic as (typeof PRESET_TOPICS)[number])
    ? [...PRESET_TOPICS]
    : [defaultTopic, ...PRESET_TOPICS];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setPhone('');
    setTopic(defaultTopic);
    setContactMethod('Discreet / Any');
    setMessage('');
  };

  const mailtoDirectHref = `${SITE_CONTACT.emailHref}?subject=${encodeURIComponent(
    `${topic} - ${name || 'Confidential Inquiry'}`
  )}&body=${encodeURIComponent(
    `Name / Alias: ${name || 'Not provided'}\nPreferred Contact Method: ${contactMethod}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\n\nMessage:\n${message}`
  )}`;

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`bg-white ${
          embedded
            ? 'p-6 sm:p-8'
            : variant === 'full'
              ? 'rounded-3xl p-8 sm:p-12 shadow-lg border border-forest-950/5'
              : 'rounded-3xl p-6 sm:p-8 shadow-sm border border-forest-950/5'
        } text-center flex flex-col items-center justify-center animate-fadeIn`}
      >
        <div className="h-16 w-16 rounded-full bg-leaf-600/10 text-leaf-600 flex items-center justify-center mb-4">
          <CheckIcon className="h-8 w-8" />
        </div>
        <h3 className="font-display text-2xl sm:text-3xl text-forest-950 mb-2">
          Inquiry Prepared Confidentially
        </h3>
        <p className="text-forest-900/80 leading-relaxed text-sm max-w-md mb-5">
          Thank you, <strong>{name || 'Friend'}</strong>. Because this website preview does not store sensitive survivor messages on a remote server, please connect directly with an RDS advocate below using your preferred channel ({contactMethod}):
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
          <a
            href={SITE_CONTACT.helplineHref}
            className="inline-flex items-center gap-2 rounded-full bg-clay-500 hover:bg-clay-600 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 transition-colors shadow-sm"
          >
            <PhoneIcon className="h-4 w-4" />
            Call 24/7 Helpline: {SITE_CONTACT.helplineDisplay}
          </a>
          <a
            href={mailtoDirectHref}
            className="inline-flex items-center gap-2 rounded-full bg-leaf-600 hover:bg-leaf-700 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 transition-colors shadow-sm"
          >
            <MailIcon className="h-4 w-4" />
            Send via Email App
          </a>
        </div>

        <div className="bg-sand-100 rounded-2xl p-4 sm:p-5 text-xs text-forest-900/80 text-left w-full max-w-md mb-6 space-y-1.5 border border-forest-950/5">
          <p>
            <strong className="text-forest-950">24/7 Crisis Line:</strong>{' '}
            <a href={SITE_CONTACT.helplineHref} className="text-leaf-600 font-semibold hover:underline">
              {SITE_CONTACT.helplineDisplay}
            </a>
          </p>
          <p>
            <strong className="text-forest-950">Office Line:</strong>{' '}
            <a href={SITE_CONTACT.officeHref} className="text-leaf-600 font-semibold hover:underline">
              {SITE_CONTACT.officeDisplay}
            </a>
          </p>
          <p>
            <strong className="text-forest-950">Email:</strong>{' '}
            <a href={SITE_CONTACT.emailHref} className="text-leaf-600 font-semibold hover:underline">
              {SITE_CONTACT.email}
            </a>
          </p>
          <p>
            <strong className="text-forest-950">Drop-In Center:</strong> {SITE_CONTACT.fullAddress}
          </p>
          <p>
            <strong className="text-forest-950">Walk-In Hours:</strong> {SITE_CONTACT.hoursLong}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="rounded-full bg-forest-950 hover:bg-forest-900 text-white text-xs font-semibold px-7 py-3 transition-colors cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white ${
        embedded
          ? 'p-6 sm:p-8 space-y-4'
          : variant === 'full'
            ? 'rounded-3xl p-8 sm:p-10 shadow-lg border border-forest-950/5 space-y-5'
            : 'rounded-3xl p-6 sm:p-8 shadow-sm border border-forest-950/5 space-y-4'
      }`}
    >
      {variant === 'full' && (
        <div className="border-b border-forest-950/10 pb-4 mb-2">
          <h3 className="font-display text-2xl text-forest-950">Confidential Inquiry Form</h3>
          <p className="text-xs text-forest-900/70 mt-1">
            All conversations are handled with care and 100% confidentiality. For immediate crisis help, call{' '}
            <a href={SITE_CONTACT.helplineHref} className="font-bold text-leaf-600 hover:underline">
              {SITE_CONTACT.helplineDisplay}
            </a>
            .
          </p>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={nameId} className="block text-xs font-semibold text-forest-950 mb-1.5">
            Your Name or Alias *
          </label>
          <input
            id={nameId}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Maria or Anonymous"
            className="w-full rounded-xl border border-forest-950/15 px-4 py-2.5 text-sm text-forest-950 outline-none focus:border-leaf-600 bg-sand-50/30"
          />
        </div>
        <div>
          <label htmlFor={emailId} className="block text-xs font-semibold text-forest-950 mb-1.5">
            Email Address *
          </label>
          <input
            id={emailId}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className="w-full rounded-xl border border-forest-950/15 px-4 py-2.5 text-sm text-forest-950 outline-none focus:border-leaf-600 bg-sand-50/30"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={phoneId} className="block text-xs font-semibold text-forest-950 mb-1.5">
            Phone Number (Optional)
          </label>
          <input
            id={phoneId}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(310) 000-0000"
            className="w-full rounded-xl border border-forest-950/15 px-4 py-2.5 text-sm text-forest-950 outline-none focus:border-leaf-600 bg-sand-50/30"
          />
        </div>
        <div>
          <label htmlFor={topicId} className="block text-xs font-semibold text-forest-950 mb-1.5">
            Topic / Reason for Contact
          </label>
          <select
            id={topicId}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full rounded-xl border border-forest-950/15 px-4 py-2.5 text-sm bg-white text-forest-950 outline-none focus:border-leaf-600"
          >
            {topicOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div role="group" aria-labelledby={methodGroupId}>
        <span id={methodGroupId} className="block text-xs font-semibold text-forest-950 mb-1.5">
          Preferred Way to Respond
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {CONTACT_METHODS.map((method) => {
            const selected = contactMethod === method;
            return (
              <button
                key={method}
                type="button"
                aria-pressed={selected}
                onClick={() => setContactMethod(method)}
                className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all text-center cursor-pointer ${
                  selected
                    ? 'bg-leaf-600 text-white border-leaf-600 shadow-sm'
                    : 'bg-sand-50 text-forest-900/75 border-forest-950/10 hover:border-leaf-600'
                }`}
              >
                {method}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor={messageId} className="block text-xs font-semibold text-forest-950 mb-1.5">
          Confidential Message *
        </label>
        <textarea
          id={messageId}
          rows={variant === 'full' ? 5 : 3}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can Restoration Diversion Services support you?"
          className="w-full rounded-xl border border-forest-950/15 px-4 py-2.5 text-sm text-forest-950 outline-none focus:border-leaf-600 bg-sand-50/30"
        />
      </div>

      <button
        type="submit"
        className="w-full py-3.5 rounded-full bg-forest-950 hover:bg-forest-900 text-white font-semibold text-sm transition-colors cursor-pointer shadow-md"
      >
        Send Confidential Message
      </button>
    </form>
  );
}
