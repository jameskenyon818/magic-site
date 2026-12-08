'use client';

import Image from 'next/image';
import { useRef, useState, type FormEvent } from 'react';

const leadDestination = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_DESTINATION;

type SubmissionStatus = 'idle' | 'sending' | 'sent' | 'error';

function recordBookingLead() {
  if (!leadDestination || !/^AW-\d+\/[A-Za-z0-9_-]+$/.test(leadDestination)) return;

  const googleTag = (window as Window & {
    gtag?: (command: 'event', eventName: 'conversion', parameters: { send_to: string }) => void;
  }).gtag;
  googleTag?.('event', 'conversion', { send_to: leadDestination });
}

export default function BottomContactSection() {
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const submissionLocked = useRef(false);

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionLocked.current) return;

    const form = event.currentTarget;
    submissionLocked.current = true;
    setStatus('sending');

    try {
      const data = new FormData(form);
      // The enhanced form displays the confirmation on this page.
      data.delete('_next');
      data.delete('_redirect');
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });

      if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
        throw new Error('Formspree did not confirm the submission');
      }
    } catch {
      submissionLocked.current = false;
      setStatus('error');
      return;
    }

    setStatus('sent');
    recordBookingLead();
  }

  return (
    <>
      <section id="contact" className="relative isolate w-full overflow-hidden bg-black px-4 pb-12 pt-[max(40%,6rem)] sm:pb-20">
        <div className="absolute inset-x-0 top-0 aspect-[3/2]">
          <Image
            src="/images/IMG_5400.JPG"
            alt="James Kenyon performing card magic for a group of guests"
            fill
            className="object-cover object-top"
            sizes="100vw"
            priority
          />
        </div>
        <div className="relative z-10 mx-auto max-w-5xl text-center [paint-order:stroke_fill]">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 [-webkit-text-stroke:3px_#101010] sm:mb-4">Ready to amaze your guests?</h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-8 sm:mb-16 max-w-2xl mx-auto [-webkit-text-stroke:2px_#101010]">
            Contact us today to check availability for your upcoming corporate event and discover how James can create an unforgettable experience.
          </p>
          <div className="text-2xl font-bold text-white mb-8 [-webkit-text-stroke:2px_#101010]">737-235-4182</div>
          <div className="max-w-2xl mx-auto">
            {status === 'sent' && (
              <p role="status" className="text-lg font-semibold text-white">
                Thank you! Your message has been sent. I&apos;ll be in touch shortly.
              </p>
            )}
            <form
              className={status === 'sent' ? 'hidden' : 'grid grid-cols-1 md:grid-cols-2 gap-6'}
              onSubmit={submitInquiry}
              hidden={status === 'sent'}
              action="https://formspree.io/f/xvgagbja"
              method="POST"
            >
              <input type="hidden" name="_redirect" value="https://www.jameskenyonmagic.com/thank-you" />
              <input type="hidden" name="_next" value="https://www.jameskenyonmagic.com/thank-you" />
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-white mb-1">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-3 py-2 border border-white/30 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white backdrop-blur-sm"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-medium text-white mb-1">Company</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  className="w-full px-3 py-2 border border-white/30 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white backdrop-blur-sm"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-white mb-1">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-3 py-2 border border-white/30 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white backdrop-blur-sm"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-white mb-1">Phone *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  className="w-full px-3 py-2 border border-white/30 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white backdrop-blur-sm"
                />
              </div>

              <div>
                <label htmlFor="eventDate" className="block text-sm font-medium text-white mb-1">Event Date</label>
                <input
                  type="date"
                  id="eventDate"
                  name="eventDate"
                  className="w-full px-3 py-2 border border-white/30 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white backdrop-blur-sm"
                />
              </div>

              <div>
                <label htmlFor="eventType" className="block text-sm font-medium text-white mb-1">Event Type</label>
                <select
                  id="eventType"
                  name="eventType"
                  className="w-full px-3 py-2 border border-white/30 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white backdrop-blur-sm"
                >
                  <option value="">Select an event type</option>
                  <option value="Trade Show">Trade Show</option>
                  <option value="Corporate Function">Corporate Function</option>
                  <option value="Gala">Gala</option>
                  <option value="Company Party">Company Party</option>
                  <option value="Private Dinner">Private Dinner</option>
                  <option value="Holiday Event">Holiday Event</option>
                  <option value="Awards Ceremony">Awards Ceremony</option>
                  <option value="Team-Building Event">Team-Building Event</option>
                  <option value="VIP Client Event">VIP Client Event</option>
                  <option value="Conference Afterparty">Conference Afterparty</option>
                </select>
              </div>

              <div>
                <label htmlFor="budgetRange" className="block text-sm font-medium text-white mb-1">Budget Range</label>
                <select
                  id="budgetRange"
                  name="budgetRange"
                  className="w-full px-3 py-2 border border-white/30 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white backdrop-blur-sm"
                >
                  <option value="">Select a budget range</option>
                  <option value="$1,000 – $2,500">$1,000 – $2,500</option>
                  <option value="$2,500 – $5,000">$2,500 – $5,000</option>
                  <option value="$5,000 – $7,500">$5,000 – $7,500</option>
                </select>
              </div>

              <div>
                <label htmlFor="guestCount" className="block text-sm font-medium text-white mb-1">Number of Guests</label>
                <select
                  id="guestCount"
                  name="guestCount"
                  className="w-full px-3 py-2 border border-white/30 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white backdrop-blur-sm"
                >
                  <option value="">Select number of guests</option>
                  <option value="1–25">1–25</option>
                  <option value="26–50">26–50</option>
                  <option value="51–100">51–100</option>
                  <option value="100+">100+</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label htmlFor="additionalDetails" className="block text-sm font-medium text-white mb-1">Additional Details</label>
                <textarea
                  id="additionalDetails"
                  name="additionalDetails"
                  rows={4}
                  className="w-full px-3 py-2 border border-white/30 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/10 text-white backdrop-blur-sm"
                ></textarea>
              </div>

              <div className="md:col-span-2 text-center">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="px-8 py-3 bg-white/10 text-white font-semibold rounded-md hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/30 focus:ring-offset-2 transition-colors border border-white/30 backdrop-blur-sm"
                >
                  {status === 'sending' ? 'Sending…' : 'Submit'}
                </button>
                {status === 'error' && (
                  <p role="alert" className="mt-3 text-sm text-white">
                    We couldn&apos;t confirm your inquiry. Please try again or call 737-235-4182.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
