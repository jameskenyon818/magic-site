import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import HomepageContactForm from '@/app/components/HomepageContactForm';
import { ClientLogoSection } from '@/app/components/ClientLogos';
import GoogleReviews from '@/app/components/GoogleReviews';
import SilentLoopVideo from '@/app/components/SilentLoopVideo';
import ThankYouPhotoReel from '@/app/components/ThankYouPhotoReel';

export function quoteMetadata(city: string): Metadata {
  return {
    title: `${city} Magician for Hire | Get a Quote from James Kenyon`,
    description: `Hire ${city} magician James Kenyon for interactive close-up magic at corporate events, cocktail hours, holiday parties, and private celebrations. Get a quote and check your event date.`,
    robots: { index: false, follow: true },
  };
}

const clientQuotes = [
  { name: 'HBO Max', logo: 'hbo-max-logo-1.svg', quote: 'Amazing!' },
  { name: 'Hermès', logo: 'hermes-1.svg', quote: 'James blew us away. He worked the crowd and left our guests with their jaws dropped.' },
  { name: 'SXSW', logo: 'sxsw-stack-logo.svg', quote: 'You need James at your event!' },
];

export default function CityMagicianQuotePage({ city, homeHref }: { city: string; homeHref: string }) {
  const quoteDescription = `Request a quote for your ${city} event. I’ll get back to you with pricing and availability.`;
  return (
    <div className="bg-neutral-950 text-white">
      <div className="mx-auto flex max-w-[96rem] justify-end px-4 pt-4 sm:px-8">
        <Link href={homeHref} className="inline-flex min-h-11 items-center rounded-lg border border-white/25 px-4 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Home</Link>
      </div>
      <section aria-labelledby="city-quote-title" className="mx-auto max-w-[96rem] px-4 pb-10 pt-2 sm:px-8 sm:pt-4">
        <div className="mb-4 sm:mb-6">
          <p className="mb-2 text-xl font-semibold text-amber-300 sm:text-2xl">James Kenyon</p>
          <h1 id="city-quote-title" className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl xl:text-5xl">{city} Magician for Hire</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:mt-4 sm:text-xl xl:text-2xl">
            Book James Kenyon for interactive, walk-around close-up magic in {city}. James mingles with guests at company parties, cocktail hours, holiday events, and private dinners.
          </p>
        </div>
        <div className="grid gap-3 sm:gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-10">
          <div className="relative h-[clamp(6.5rem,28vw,11rem)] sm:h-auto sm:aspect-[3/2] overflow-hidden rounded-xl lg:col-start-1 lg:row-start-1 lg:aspect-auto">
            <Image src="/images/homepage-hero.webp" alt="James Kenyon performing close-up magic as a guest reacts" fill sizes="(min-width: 1536px) 824px, (min-width: 1024px) 56vw, 100vw" className="object-cover object-center lg:object-top" />
          </div>
          <div id="quote" className="lg:col-start-2 lg:row-start-1">
            <HomepageContactForm city={city} description={quoteDescription} />
          </div>
        </div>
      </section>

      <ClientLogoSection />

      <section aria-label="Client testimonials" className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
        <div className="grid gap-4 md:grid-cols-3">
          {clientQuotes.map(({ name, logo, quote }) => (
            <figure key={name} className="rounded-xl border border-white/15 bg-neutral-900 p-5">
              <figcaption className="mb-4 flex h-20 items-center justify-center rounded-lg bg-white px-5">
                <Image src={`/logos/${logo}`} alt={name} width={160} height={64} unoptimized className={`h-16 w-40 object-contain ${name === 'SXSW' ? 'brightness-0' : ''}`} />
              </figcaption>
              <blockquote className="text-lg leading-relaxed text-neutral-200">&ldquo;{quote}&rdquo;</blockquote>
            </figure>
          ))}
        </div>
      </section>

      <section aria-labelledby="performance-reel-heading" className="mx-auto max-w-6xl px-4 pb-8 sm:px-8 sm:pb-10">
        <h2 id="performance-reel-heading" className="mb-5 text-center text-3xl font-bold tracking-tight">Watch James perform</h2>
        <div className="aspect-video overflow-hidden rounded-xl border border-white/15 bg-black">
          <SilentLoopVideo className="block h-full w-full object-contain" />
        </div>
      </section>

      <GoogleReviews bookingFocused wide />

      <section aria-labelledby="past-events-heading" className="mx-auto max-w-7xl px-4 py-7 sm:px-8 sm:py-10">
        <h2 id="past-events-heading" className="mb-5 text-center text-3xl font-bold tracking-tight">Past Events</h2>
        <ThankYouPhotoReel sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1280px) calc(100vw - 64px), 1216px" />
      </section>

      <section className="border-t border-white/15 bg-neutral-900 px-4 py-7 sm:px-8 sm:py-10">
        <div className="mx-auto max-w-5xl">
          <HomepageContactForm city={city} description={quoteDescription} />
          <p className="mt-5 text-center text-sm text-neutral-300">
            Prefer to talk? <a className="underline underline-offset-4" href="tel:+17372354182">737-235-4182</a>
          </p>
        </div>
      </section>
    </div>
  );
}
