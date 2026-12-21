import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import HomepageContactForm from '@/app/components/HomepageContactForm';
import { ClientLogoSection } from '@/app/components/ClientLogos';
import GoogleReviews from '@/app/components/GoogleReviews';
import SilentLoopVideo from '@/app/components/SilentLoopVideo';
import ThankYouPhotoReel from '@/app/components/ThankYouPhotoReel';

export const metadata: Metadata = {
  title: 'Austin Magician for Hire | Get a Quote from James Kenyon',
  description: 'Hire Austin magician James Kenyon for interactive close-up magic at corporate events, cocktail hours, holiday parties, and private celebrations. Get a quote and check your event date.',
  robots: { index: false, follow: true },
};

const clientQuotes = [
  { name: 'HBO Max', logo: 'hbo-max-logo-1.svg', quote: 'Amazing!' },
  { name: 'Hermès', logo: 'hermes-1.svg', quote: 'James blew us away. He worked the crowd and left our guests with their jaws dropped.' },
  { name: 'SXSW', logo: 'sxsw-stack-logo.svg', quote: 'You need James at your event!' },
];
const quoteDescription = 'Request a quote for your Austin event. I’ll get back to you with pricing and availability.';

export default function AustinMagicianQuotePage() {
  return (
    <div className="bg-neutral-950 text-white">
      <section aria-labelledby="austin-quote-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-black">
        <div className="absolute inset-0 -z-20 max-lg:max-h-[36rem]">
          <Image src="/images/homepage-hero.webp" alt="James Kenyon performing close-up magic as a guest reacts" fill sizes="100vw" priority className="object-cover object-[53%_top] sm:object-top" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-black/15 via-black/40 to-black lg:bg-linear-to-t lg:from-black/85 lg:via-black/20 lg:to-black/25" />
        <div className="mx-auto flex w-full max-w-[96rem] justify-end px-4 pt-4 sm:px-8">
          <Link href="/" className="inline-flex min-h-11 items-center rounded-lg border border-white/40 bg-black/65 px-4 text-sm font-semibold text-white hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Home</Link>
        </div>
        <div className="mx-auto grid w-full max-w-[96rem] flex-1 content-end items-end gap-6 px-4 pb-8 pt-[clamp(5rem,24vw,11rem)] sm:px-8 sm:pb-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-10 lg:pt-8">
          <div>
            <p className="mb-2 text-xl font-semibold text-amber-300 sm:text-2xl">James Kenyon</p>
            <h1 id="austin-quote-title" className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl xl:text-5xl">Austin Magician for Hire</h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white sm:text-xl xl:text-2xl">
              Book James Kenyon for interactive, walk-around close-up magic in Austin. James mingles with guests at company parties, cocktail hours, holiday events, and private dinners.
            </p>
          </div>
          <div id="quote" className="w-full lg:ml-auto lg:max-w-xl">
            <HomepageContactForm city="Austin" description={quoteDescription} />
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
          <HomepageContactForm city="Austin" description={quoteDescription} />
          <p className="mt-5 text-center text-sm text-neutral-300">
            Prefer to talk? <a className="underline underline-offset-4" href="tel:+17372354182">737-235-4182</a>
          </p>
        </div>
      </section>
    </div>
  );
}
