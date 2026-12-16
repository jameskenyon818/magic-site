import type { Metadata } from 'next';
import Image from 'next/image';
import PerformanceVideo from '@/app/components/PerformanceVideo';
import InquiryForm from './InquiryForm';

export const metadata: Metadata = {
  title: 'Austin Magician for Events | James Kenyon Magic',
  description: 'Book James Kenyon for close-up magic, corporate events, private parties, and trade shows in Austin. Check availability and request a quote.',
  alternates: { canonical: '/austin-event-magician' },
  robots: { index: false, follow: true },
};

const services = [
  ['Corporate events', 'Give guests something to talk about at receptions, client dinners, and company celebrations.'],
  ['Private parties', 'Bring interactive close-up magic to your home, dinner party, or celebration.'],
  ['Trade shows', 'Give attendees a reason to stop at your booth and start a conversation with your team.'],
];

const reviews = [
  ['James was an absolute crowd pleaser that left people with their jaws dropped.', 'Merra B.'],
  ['He arrived on time, and was great at communicating', 'Lily L.'],
];

export default function AustinEventMagicianPage() {
  return (
    <div className="bg-black text-white">
      <section className="mx-auto grid max-w-7xl items-start gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:py-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-200">James Kenyon Magic</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">Austin Magician for Corporate &amp; Private Events</h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">Interactive close-up magic, stage shows, and trade show entertainment tailored to your guests and your event.</p>
          <div className="relative mt-8 hidden aspect-[16/9] overflow-hidden rounded-2xl border border-white/15 sm:block">
            <Image src="/images/IMG_5400.JPG" alt="James Kenyon performing close-up magic for guests" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-top" preload />
          </div>
        </div>
        <InquiryForm placement="top" />
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:hidden">
          <Image src="/images/IMG_5400.JPG" alt="James Kenyon performing close-up magic for guests" fill sizes="100vw" className="object-cover object-top" />
        </div>
      </section>

      <PerformanceVideo />

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <h2 className="text-3xl font-bold">Find the right magic for your event</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {services.map(([title, copy]) => (
            <article key={title} className="rounded-2xl border border-white/15 p-6">
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-neutral-300">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-neutral-950">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <h2 className="text-3xl font-bold">What guests and hosts say</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {reviews.map(([quote, author]) => (
              <figure key={author} className="rounded-2xl border border-white/15 p-6">
                <blockquote className="text-lg leading-relaxed">&ldquo;{quote}&rdquo;</blockquote>
                <figcaption className="mt-4 text-sm text-neutral-400">{author} · The Knot review</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-5 py-14 sm:px-8">
        <InquiryForm placement="bottom" />
        <p className="mt-6 text-center text-sm text-neutral-400">James Kenyon Magic · Austin, Texas</p>
      </section>
    </div>
  );
}
