'use client';

import { useRef, useState, type FormEvent } from 'react';

export default function HomepageContactForm({ city = "National", heading = "Check Availability", description }: { city?: string; heading?: string; description?: string }) {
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

  return (
    <form action="https://formspree.io/f/xvgagbja" method="POST" onSubmit={submit} aria-label="Check Availability" className="w-full space-y-4 rounded-xl border border-white/20 bg-neutral-900 p-5 text-white sm:p-6 [color-scheme:dark]">
      <h2 className="text-2xl font-semibold sm:text-3xl">{heading}</h2>
      {description && <p className="text-sm leading-relaxed text-neutral-300 sm:text-base">{description}</p>}
                <div className="grid grid-cols-2 gap-x-3 gap-y-3 sm:gap-x-4">
                  <label className="block min-w-0 text-sm font-medium text-neutral-200">
                    Name
                    <input type="text" name="name" aria-label="Name" placeholder="Name *" required className="mt-1 min-w-0 w-full bg-neutral-950 text-white rounded-lg px-3 py-3 text-base border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </label>
                  <label className="block min-w-0 text-sm font-medium text-neutral-200">
                    Company
                    <input type="text" name="company" aria-label="Company" placeholder="Company" className="mt-1 min-w-0 w-full bg-neutral-950 text-white rounded-lg px-3 py-3 text-base border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </label>
                  <label className="block min-w-0 text-sm font-medium text-neutral-200">
                    Email
                    <input type="email" name="email" aria-label="Email" placeholder="Email *" required className="mt-1 min-w-0 w-full bg-neutral-950 text-white rounded-lg px-3 py-3 text-base border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </label>
                  <label className="block min-w-0 text-sm font-medium text-neutral-200">
                    Phone
                    <input type="tel" name="phone" aria-label="Phone" placeholder="Phone *" required className="mt-1 min-w-0 w-full bg-neutral-950 text-white rounded-lg px-3 py-3 text-base border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </label>
                  <label className="block min-w-0 text-sm font-medium text-neutral-200">
                    Event Date
                    <input type="date" name="eventDate" aria-label="Event Date" placeholder="Event Date" required className="mt-1 min-w-0 w-full bg-neutral-950 text-white rounded-lg px-3 py-3 text-base border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </label>
                  <label className="block min-w-0 text-sm font-medium text-neutral-200">
                    Event Type
                    <select name="eventType" aria-label="Event Type" required className="mt-1 min-w-0 w-full bg-neutral-950 text-white rounded-lg px-3 py-3 text-base border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">Event Type</option>
                    <option>Trade Show</option>
                    <option>Corporate Function</option>
                    <option>Gala</option>
                    <option>Product Launch</option>
                    <option>Conference</option>
                    <option>Holiday Party</option>
                    <option>VIP Dinner</option>
                    <option>Fundraiser</option>
                    <option>Employee Appreciation</option>
                    <option>Private Party</option>
                  </select>
                  </label>
                  <label className="block min-w-0 text-sm font-medium text-neutral-200">
                    Budget Range
                    <select name="budget" aria-label="Budget Range" required className="mt-1 min-w-0 w-full bg-neutral-950 text-white rounded-lg px-3 py-3 text-base border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">Budget Range</option>
                    <option>$1,000–$2,500</option>
                    <option>$2,500–$5,000</option>
                    <option>$5,000–$7,500</option>
                    <option>$7,500+</option>
                  </select>
                  </label>
                  <label className="block min-w-0 text-sm font-medium text-neutral-200">
                    Number of Guests
                    <select name="guests" aria-label="Number of Guests" className="mt-1 min-w-0 w-full bg-neutral-950 text-white rounded-lg px-3 py-3 text-base border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">Number of Guests</option>
                    <option>1-25</option>
                    <option>26-50</option>
                    <option>51-100</option>
                    <option>101-250</option>
                    <option>251-500</option>
                    <option>500+</option>
                  </select>
                  </label>
                </div>
                <label className="block min-w-0 text-sm font-medium text-neutral-200">
                  Additional Details
                  <textarea name="message" aria-label="Additional Details" placeholder="Additional Details" rows={3} className="mt-1 min-w-0 w-full bg-neutral-950 text-white rounded-lg px-3 py-3 text-base border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"></textarea>
                </label>
                {error && <p role="alert" className="text-red-300">{error}</p>}
                <button type="submit" disabled={submitting} className="w-full rounded-lg bg-white px-4 py-3.5 text-lg font-semibold text-black transition-colors hover:bg-neutral-200 disabled:opacity-60" >{submitting ? 'Sending…' : 'Check Availability'}</button>
              </form>
  );
}
