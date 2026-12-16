'use client';

import { useRef, useState, type FormEvent } from 'react';

const inputClass = 'mt-1 w-full rounded-lg border border-neutral-500 bg-neutral-950 px-3 py-2.5 text-base text-white focus-visible:outline-2 focus-visible:outline-sky-200';

export default function InquiryForm({ placement }: { placement: 'top' | 'bottom' }) {
  const busy = useRef(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    data.set('city', 'Austin');
    data.set('Source Page', window.location.pathname);
    data.set('Landing Page', window.location.href);
    data.set('Form Placement', placement);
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

  return (
    <form aria-labelledby={`inquiry-${placement}`} action="https://formspree.io/f/xvgagbja" method="post" onSubmit={submit} className="rounded-2xl border border-white/20 bg-neutral-900 p-5 sm:p-7">
      <h2 id={`inquiry-${placement}`} className="text-2xl font-bold">Check Availability &amp; Get a Quote</h2>
      <p className="mb-5 mt-2 text-sm text-neutral-300">Tell me a little about your event and I’ll get back to you with availability and pricing.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-medium">Name
          <input name="name" autoComplete="name" required className={inputClass} />
        </label>
        <label className="text-sm font-medium">Phone number
          <input name="phone" type="tel" autoComplete="tel" required className={inputClass} />
        </label>
        <label className="text-sm font-medium">Date of event
          <input name="eventDate" type="date" required className={inputClass} />
        </label>
        <label className="text-sm font-medium">Price range
          <select name="budget" defaultValue="" required className={inputClass}>
            <option value="" disabled>Select a price range</option>
            <option>$1,000–$2,500</option>
            <option>$2,500–$5,000</option>
            <option>$5,000–$10,000</option>
            <option>$10,000+</option>
          </select>
        </label>
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-red-300">{error}</p>}
      <button type="submit" disabled={submitting} className="mt-4 w-full rounded-lg bg-white px-4 py-3 font-semibold text-black hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:opacity-60">
        {submitting ? 'Sending…' : 'Request My Quote'}
      </button>
    </form>
  );
}
