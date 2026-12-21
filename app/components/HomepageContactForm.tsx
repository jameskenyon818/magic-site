'use client';

import { useRef, useState, type FormEvent } from 'react';

export default function HomepageContactForm({ city = "National", heading = "Get a Quote", description }: { city?: string; heading?: string; description?: string }) {
  const busy = useRef(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    data.set('city', city);
    data.set('Source Page', window.location.pathname);
    data.set('Landing Page', window.location.href);
    if (document.referrer) data.set('Referrer Page', document.referrer);

    busy.current = true;
    setSubmitting(true);
    setError('');
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('Inquiry submission failed');
    } catch {
      busy.current = false;
      setSubmitting(false);
      setError('Your inquiry couldn’t be sent. Please try again or call 737-235-4182.');
      return;
    }

    let navigated = false;
    function finish() {
      if (navigated) return;
      navigated = true;
      window.location.assign('/thank-you');
    }
    window.setTimeout(finish, 1200);
    const tagWindow = window as Window & { dataLayer?: Array<Record<string, unknown>> };
    (tagWindow.dataLayer ??= []).push({ event: 'inquiry_submitted', eventCallback: finish, eventTimeout: 1000 });
  }

  const labelClass = 'block min-w-0 text-sm font-medium text-neutral-200';
  const fieldClass = 'mt-1 min-w-0 w-full rounded-lg border border-zinc-700 bg-neutral-950 px-3 py-3 text-base text-white focus:outline-none focus:ring-2 focus:ring-blue-500';

  return (
    <form action="https://formspree.io/f/xvgagbja" method="POST" onSubmit={submit} aria-label="Get a Quote" className="w-full space-y-4 rounded-xl border border-white/20 bg-neutral-900 p-5 text-white sm:p-6 [color-scheme:dark]">
      <h2 className="text-2xl font-semibold sm:text-3xl">{heading}</h2>
      {description && <p className="text-sm leading-relaxed text-neutral-300 sm:text-base">{description}</p>}
      <div className="grid grid-cols-2 gap-3 sm:gap-x-4">
        <label className={labelClass + ' col-span-2'}>
          Name
          <input type="text" name="name" autoComplete="name" required className={fieldClass} />
        </label>
        <label className={labelClass}>
          Email
          <input type="email" name="email" autoComplete="email" required className={fieldClass} />
        </label>
        <label className={labelClass}>
          Phone number
          <input type="tel" name="phone" autoComplete="tel" required className={fieldClass} />
        </label>
        <label className={labelClass}>
          Event type <span className="text-neutral-400">(optional)</span>
          <select name="eventType" className={fieldClass} defaultValue="">
            <option value="">Select one</option>
            <option>Corporate Event</option>
            <option>Wedding</option>
            <option>Private Party</option>
            <option>Other</option>
          </select>
        </label>
        <label className={labelClass}>
          Event date <span className="text-neutral-400">(optional)</span>
          <input type="date" name="eventDate" className={fieldClass} />
        </label>
      </div>
      <label className={labelClass}>
        Tell me about your event <span className="text-neutral-400">(optional)</span>
        <textarea name="message" rows={2} className={fieldClass} />
      </label>
      {error && <p role="alert" className="text-red-300">{error}</p>}
      <button type="submit" disabled={submitting} className="w-full rounded-lg bg-white px-4 py-3.5 text-lg font-semibold text-black transition-colors hover:bg-neutral-200 disabled:opacity-60">
        {submitting ? 'Sending…' : 'Get a Quote'}
      </button>
    </form>
  );
}
