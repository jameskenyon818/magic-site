'use client';

import { useRef, useState, type FormEvent } from 'react';

export default function HomepageContactForm() {
  const busy = useRef(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    data.set('city', 'National');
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
    <form action="https://formspree.io/f/xvgagbja" method="POST" onSubmit={submit} className="space-y-6 border border-white/10 rounded-2xl bg-black/90 p-5 sm:p-8 w-full max-w-lg mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" name="name" aria-label="Name" placeholder="Name *" required className="bg-zinc-900 text-white rounded-lg p-3 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  <input type="text" name="company" aria-label="Company" placeholder="Company" className="bg-zinc-900 text-white rounded-lg p-3 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  <input type="email" name="email" aria-label="Email" placeholder="Email *" required className="bg-zinc-900 text-white rounded-lg p-3 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  <input type="tel" name="phone" aria-label="Phone" placeholder="Phone *" required className="bg-zinc-900 text-white rounded-lg p-3 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  <input type="date" name="eventDate" aria-label="Event Date" placeholder="Event Date" required className="bg-zinc-900 text-white rounded-lg p-3 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  <select name="eventType" aria-label="Event Type" required className="bg-zinc-900 text-white rounded-lg p-3 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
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
                  <select name="budget" aria-label="Budget Range" required className="bg-zinc-900 text-white rounded-lg p-3 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">Budget Range</option>
                    <option>$1,000–$2,500</option>
                    <option>$2,500–$5,000</option>
                    <option>$5,000–$7,500</option>
                    <option>$7,500+</option>
                  </select>
                  <select name="guests" aria-label="Number of Guests" className="bg-zinc-900 text-white rounded-lg p-3 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">Number of Guests</option>
                    <option>1-25</option>
                    <option>26-50</option>
                    <option>51-100</option>
                    <option>101-250</option>
                    <option>251-500</option>
                    <option>500+</option>
                  </select>
                </div>
                <textarea name="message" aria-label="Additional Details" placeholder="Additional Details" rows={4} className="bg-zinc-900 text-white rounded-lg p-3 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"></textarea>
                {error && <p role="alert" className="text-red-300">{error}</p>}
                <button type="submit" disabled={submitting} className="w-full bg-black hover:bg-gray-900 text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-lg border border-gray-700 text-lg" >{submitting ? 'Sending…' : 'Check Availability'}</button>
              </form>
  );
}
