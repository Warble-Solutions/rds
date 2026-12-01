'use client';

import React, { useId, useState } from 'react';
import { CheckIcon } from '@/components/Icons';

export function NewsletterForm({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const inputId = useId();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  if (subscribed) {
    const badgeClass =
      variant === 'dark'
        ? 'bg-leaf-600/20 text-olive-400 border border-leaf-600/40'
        : 'bg-leaf-600/10 text-forest-950 border border-leaf-600/30';

    return (
      <div
        role="status"
        aria-live="polite"
        className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold animate-fadeIn ${badgeClass}`}
      >
        <CheckIcon className="h-5 w-5 flex-shrink-0 text-leaf-600" />
        <span>Thank you! Your email ({email}) is noted for RDS newsletter updates.</span>
      </div>
    );
  }

  const inputClass =
    variant === 'dark'
      ? 'bg-white/10 border border-white/20 text-sand-50 placeholder:text-sand-100/70 focus:border-olive-400'
      : 'bg-white border border-forest-950/15 text-forest-950 placeholder:text-forest-900/60 focus:border-leaf-600';

  const buttonClass =
    variant === 'dark'
      ? 'bg-clay-500 hover:bg-clay-600 text-white'
      : 'bg-leaf-600 hover:bg-leaf-700 text-white';

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row w-full lg:w-auto gap-3">
      <label htmlFor={inputId} className="sr-only">
        Email address for newsletter
      </label>
      <input
        id={inputId}
        type="email"
        required
        aria-label="Email address for newsletter"
        placeholder="Enter your email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={`flex-1 lg:w-80 rounded-full px-5 py-3 text-sm outline-none transition-colors ${inputClass}`}
      />
      <button
        type="submit"
        className={`rounded-full text-sm font-semibold px-7 py-3 transition-colors whitespace-nowrap cursor-pointer shadow-sm ${buttonClass}`}
      >
        Subscribe
      </button>
    </form>
  );
}
