'use client';

import { useId, useRef, useState, type FormEvent } from 'react';

export default function InlineContactForm() {
  const formId = useId();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const submissionInFlight = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionInFlight.current) return;

    const form = event.currentTarget;
    submissionInFlight.current = true;
    setIsSubmitting(true);
    setSubmissionError('');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('Formspree rejected the inquiry');
    } catch {
      submissionInFlight.current = false;
      setIsSubmitting(false);
      setSubmissionError('Your inquiry couldn’t be sent. Please try again or call 737-235-4182.');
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
    (tagWindow.dataLayer ??= []).push({
      event: 'inquiry_submitted',
      eventCallback: finish,
      eventTimeout: 1000,
    });
  }


  return (
    <form 
      className="mx-auto my-6 grid w-full max-w-2xl grid-cols-1 gap-4 rounded-xl border border-white/20 bg-neutral-950 p-4 text-left text-white md:grid-cols-2 sm:p-6"
      action="https://formspree.io/f/xvgagbja"
      method="POST"
      onSubmit={handleSubmit}
    >
      <div>
        <label htmlFor={`${formId}-name`} className="block text-sm font-medium text-white mb-1">Name *</label>
        <input
          type="text"
          id={`${formId}-name`}
          name="name"
          required
          className="w-full px-3 py-2 border border-white/30 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white backdrop-blur-sm"
        />
      </div>
      <div>
        <label htmlFor={`${formId}-company`} className="block text-sm font-medium text-white mb-1">Company</label>
        <input
          type="text"
          id={`${formId}-company`}
          name="company"
          className="w-full px-3 py-2 border border-white/30 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white backdrop-blur-sm"
        />
      </div>
      <div>
        <label htmlFor={`${formId}-email`} className="block text-sm font-medium text-white mb-1">Email *</label>
        <input
          type="email"
          id={`${formId}-email`}
          name="email"
          required
          className="w-full px-3 py-2 border border-white/30 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white backdrop-blur-sm"
        />
      </div>
      <div>
        <label htmlFor={`${formId}-phone`} className="block text-sm font-medium text-white mb-1">Phone *</label>
        <input
          type="tel"
          id={`${formId}-phone`}
          name="phone"
          required
          className="w-full px-3 py-2 border border-white/30 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white backdrop-blur-sm"
        />
      </div>
      <div>
        <label htmlFor={`${formId}-eventDate`} className="block text-sm font-medium text-white mb-1">Event Date</label>
        <input
          type="date"
          id={`${formId}-eventDate`}
          name="eventDate"
          className="w-full px-3 py-2 border border-white/30 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white backdrop-blur-sm"
        />
      </div>
      <div>
        <label htmlFor={`${formId}-eventType`} className="block text-sm font-medium text-white mb-1">Event Type</label>
        <select
          id={`${formId}-eventType`}
          name="eventType"
          className="w-full px-3 py-2 border border-white/30 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white backdrop-blur-sm"
        >
          <option className="bg-neutral-950" value="">Select an event type</option>
          <option className="bg-neutral-950" value="Trade Show">Trade Show</option>
          <option className="bg-neutral-950" value="Corporate Function">Corporate Function</option>
          <option className="bg-neutral-950" value="Gala">Gala</option>
          <option className="bg-neutral-950" value="Company Party">Company Party</option>
          <option className="bg-neutral-950" value="Private Dinner">Private Dinner</option>
          <option className="bg-neutral-950" value="Holiday Event">Holiday Event</option>
          <option className="bg-neutral-950" value="Awards Ceremony">Awards Ceremony</option>
          <option className="bg-neutral-950" value="Team-Building Event">Team-Building Event</option>
          <option className="bg-neutral-950" value="VIP Client Event">VIP Client Event</option>
          <option className="bg-neutral-950" value="Conference Afterparty">Conference Afterparty</option>
        </select>
      </div>
      <div>
        <label htmlFor={`${formId}-budgetRange`} className="block text-sm font-medium text-white mb-1">Budget Range</label>
        <select
          id={`${formId}-budgetRange`}
          name="budgetRange"
          className="w-full px-3 py-2 border border-white/30 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white backdrop-blur-sm"
        >
          <option className="bg-neutral-950" value="">Select a budget range</option>
          <option className="bg-neutral-950" value="$1,000 – $2,500">$1,000 – $2,500</option>
          <option className="bg-neutral-950" value="$2,500 – $5,000">$2,500 – $5,000</option>
          <option className="bg-neutral-950" value="$5,000 – $7,500">$5,000 – $7,500</option>
        </select>
      </div>
      <div>
        <label htmlFor={`${formId}-guestCount`} className="block text-sm font-medium text-white mb-1">Number of Guests</label>
        <select
          id={`${formId}-guestCount`}
          name="guestCount"
          className="w-full px-3 py-2 border border-white/30 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white backdrop-blur-sm"
        >
          <option className="bg-neutral-950" value="">Select number of guests</option>
          <option className="bg-neutral-950" value="1–25">1–25</option>
          <option className="bg-neutral-950" value="26–50">26–50</option>
          <option className="bg-neutral-950" value="51–100">51–100</option>
          <option className="bg-neutral-950" value="100+">100+</option>
        </select>
      </div>
      <div className="md:col-span-2">
        <label htmlFor={`${formId}-additionalDetails`} className="block text-sm font-medium text-white mb-1">Additional Details</label>
        <textarea
          id={`${formId}-additionalDetails`}
          name="additionalDetails"
          rows={4}
          className="w-full px-3 py-2 border border-white/30 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white backdrop-blur-sm"
        ></textarea>
      </div>
      <div className="md:col-span-2 text-center">
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-8 py-3 bg-white/10 text-white font-semibold rounded-md hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/30 focus:ring-offset-2 transition-colors border border-white/30 backdrop-blur-sm"
        >
          {isSubmitting ? 'Sending…' : 'Submit'}
        </button>
      </div>
      {submissionError && <p role="alert" className="md:col-span-2">{submissionError}</p>}
    </form>
  );
}
