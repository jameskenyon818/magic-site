import type { Metadata } from 'next';
import Link from 'next/link';
import { ClientLogoMarquee } from '@/app/components/ClientLogos';

export const metadata: Metadata = {
  title: 'Booking FAQs | James Kenyon Magic',
  description: 'Find answers to common questions about booking James Kenyon for your event, including fees, availability, technical setup, and the booking process.',
  alternates: { canonical: 'https://www.jameskenyonmagic.com/faq' },
};

export default function BookingFAQPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <header className="mx-auto max-w-3xl px-5 pb-6 pt-24 text-center sm:pt-28">
        <h1 className="text-3xl font-bold sm:text-4xl">Common questions about booking</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-gray-300 sm:text-lg">Find answers to frequently asked questions about James&apos;s performances and booking process.</p>
      </header>

      <section aria-labelledby="faq-clients" className="mx-auto w-full max-w-6xl overflow-hidden pb-6 text-center">
        <h2 id="faq-clients" className="mb-2 px-4 text-xl font-semibold">Trusted by industry leaders</h2>
        <ClientLogoMarquee />
      </section>

      <section aria-label="Booking questions and answers" className="mx-auto max-w-3xl space-y-4 px-4 pb-8 sm:space-y-6">
          <article className="rounded-xl border border-zinc-700 bg-zinc-900 p-5 sm:p-6">
            <h2 className="mb-2 text-lg font-semibold text-white">How far in advance should I book James?</h2>
            <p className="leading-relaxed text-gray-300">For corporate events, we recommend booking 3–6 months in advance to ensure availability, especially for peak seasons (October–December and April–June). However, we occasionally have last-minute availability, so don&apos;t hesitate to inquire about your specific date.</p>
          </article>
          <article className="rounded-xl border border-zinc-700 bg-zinc-900 p-5 sm:p-6">
            <h2 className="mb-2 text-lg font-semibold text-white">What are your fees?</h2>
            <p className="leading-relaxed text-gray-300">Performance fees vary based on the type of event, duration, location, and specific requirements. We provide customized quotes after understanding your event needs. Please contact us for a personalized quote for your event.</p>
          </article>
          <article className="rounded-xl border border-zinc-700 bg-zinc-900 p-5 sm:p-6">
            <h2 className="mb-2 text-lg font-semibold text-white">Do you require any special technical setup?</h2>
            <p className="leading-relaxed text-gray-300">James&apos;s performances are designed to be technically self-contained. For close-up magic, no special requirements are needed. For stage shows, basic lighting and sound (microphone) are typically all that&apos;s required. We&apos;ll provide a detailed technical rider after booking.</p>
          </article>
          <article className="rounded-xl border border-zinc-700 bg-zinc-900 p-5 sm:p-6">
            <h2 className="mb-2 text-lg font-semibold text-white">Can you customize the performance for our company or event theme?</h2>
            <p className="leading-relaxed text-gray-300">James specializes in creating customized magical moments that incorporate your company messaging, products, or event theme. During the consultation process, we&apos;ll discuss ways to personalize the experience for your specific audience.</p>
          </article>
          <article className="rounded-xl border border-zinc-700 bg-zinc-900 p-5 sm:p-6">
            <h2 className="mb-2 text-lg font-semibold text-white">Do you perform internationally?</h2>
            <p className="leading-relaxed text-gray-300">Yes, James performs at corporate events worldwide. International bookings typically require additional lead time for logistics and travel arrangements. Please inquire about specific international locations when contacting us.</p>
          </article>
          <article className="rounded-xl border border-zinc-700 bg-zinc-900 p-5 sm:p-6">
            <h2 className="mb-2 text-lg font-semibold text-white">What happens after I submit an inquiry?</h2>
            <p className="leading-relaxed text-gray-300">After submitting an inquiry, you&apos;ll receive a response within 24 hours. We&apos;ll schedule a consultation call to discuss your event needs, check availability, and provide a customized proposal. The booking is confirmed with a signed agreement and deposit.</p>
          </article>
      </section>

      <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3 px-4 pb-14">
        <Link href="/#contact" className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 font-semibold text-black hover:bg-gray-200">Check availability</Link>
        <Link href="/" className="inline-flex items-center justify-center rounded-md border border-gray-700 px-6 py-3 font-semibold text-white hover:bg-gray-900">Back to homepage</Link>
      </div>
    </main>
  );
}
