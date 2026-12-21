import type { Metadata } from 'next';
import Image from 'next/image';
import HomepageContactForm from '@/app/components/HomepageContactForm';
import { ClientLogoSection } from '@/app/components/ClientLogos';
import { customerTestimonials } from '@/lib/google-testimonials';

export const metadata: Metadata = {
  title: 'Austin Magician for Hire | Get a Quote from James Kenyon',
  description: 'Hire Austin magician James Kenyon for corporate events, weddings, and private parties. Get a quote for strolling close-up magic or an interactive stage show.',
  robots: { index: false, follow: true },
};

const services = [
  { title: 'Corporate events', description: 'Give guests something to talk about at your reception, company party, or client dinner. James can mingle during cocktails or perform for the whole room.' },
  { title: 'Weddings', description: 'Keep guests entertained during cocktail hour while you take photos. James moves between small groups so guests can keep mingling.' },
  { title: 'Private parties', description: 'Bring close-up magic to a dinner or celebration. For a shared moment, book an interactive show with your guests involved.' },
];

const reviews = customerTestimonials.slice(0, 3);
const quoteDescription = 'Tell me about your event and I’ll get back to you with pricing and availability.';

export default function AustinMagicianQuotePage() {
  return (
    <div className="bg-neutral-950 text-white">
      <section className="mx-auto grid max-w-7xl items-start gap-x-12 gap-y-5 px-4 pb-10 pt-6 sm:px-8 sm:pt-10 lg:grid-cols-[1.12fr_1fr]">
        <div>
          <p className="mb-2 text-sm font-semibold text-amber-300">James Kenyon Magic</p>
          <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl xl:text-6xl">Austin Magician for Hire</h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            Interactive close-up magic and stage shows for corporate events, weddings, and private parties in Austin.
          </p>
        </div>
        <div id="quote" className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <HomepageContactForm city="Austin" description={quoteDescription} />
        </div>
        <div className="relative aspect-[3/2] overflow-hidden rounded-xl lg:col-start-1">
          <Image src="/images/img-5400.webp" alt="James Kenyon performing close-up card magic for guests" fill sizes="(min-width: 1280px) 625px, (min-width: 1024px) 52vw, 100vw" className="object-cover object-top" />
        </div>
      </section>

      <ClientLogoSection />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16">
        <h2 className="mb-6 text-3xl font-bold tracking-tight">Magic for your Austin event</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {services.map(service => (
            <article key={service.title} className="rounded-xl border border-white/15 bg-neutral-900 p-5">
              <h3 className="mb-2 text-xl font-semibold">{service.title}</h3>
              <p className="leading-relaxed text-neutral-300">{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-12 sm:px-8 sm:pb-16">
        <h2 className="mb-5 text-center text-3xl font-bold tracking-tight">Watch James perform</h2>
        <video controls playsInline preload="none" poster="/images/performance-video-poster.webp" className="aspect-video w-full rounded-xl bg-black">
          <source src="/videos/performance-loop.mp4" type="video/mp4" />
        </video>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-8 sm:pb-16">
        <h2 className="mb-6 text-center text-3xl font-bold tracking-tight">What clients say</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {reviews.map(review => (
            <figure key={review.name} className="rounded-xl border border-white/15 bg-neutral-900 p-5">
              <p className="mb-3 text-amber-300" aria-label="5 out of 5 stars">★★★★★</p>
              <blockquote className="leading-relaxed text-neutral-200">“{review.quote}”</blockquote>
              <figcaption className="mt-4 text-sm font-semibold">{review.name} <span className="font-normal text-neutral-400">· Google review</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="border-t border-white/15 bg-black px-4 py-10 sm:px-8 sm:py-14">
        <div className="mx-auto max-w-xl">
          <HomepageContactForm city="Austin" description={quoteDescription} />
          <p className="mt-5 text-center text-sm text-neutral-300">
            Prefer to talk? <a className="underline underline-offset-4" href="tel:+17372354182">737-235-4182</a>
          </p>
        </div>
      </section>
    </div>
  );
}
