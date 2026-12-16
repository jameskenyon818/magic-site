import type { Metadata } from 'next';
import PhotoHero from '@/app/components/PhotoHero';
import SilentLoopVideo from '@/app/components/SilentLoopVideo';
import { ClientLogoSection } from '@/app/components/ClientLogos';
import InquiryForm from './InquiryForm';

export const metadata: Metadata = {
  title: 'Austin Magician for Events | James Kenyon Magic',
  description: 'Book James Kenyon for close-up magic, corporate events, private parties, and trade shows in Austin. Check availability and request a quote.',
  alternates: { canonical: '/austin-event-magician' },
  robots: { index: false, follow: true },
};

const reviews = [
  ['James was an absolute crowd pleaser that left people with their jaws dropped.', 'Merra B.'],
  ['He arrived on time, and was great at communicating', 'Lily L.'],
];

export default function AustinEventMagicianPage() {
  return (
    <div className="bg-black text-white">
      <PhotoHero src="/images/edit.png" alt="James Kenyon performing magic for guests" labelledBy="ads-heading" fullHeight shadeCopy showClientLogos={false}>
        <h1 id="ads-heading" className="text-4xl font-bold tracking-tight sm:text-6xl">Austin Magician for Corporate &amp; Private Events</h1>
        <p className="mx-auto max-w-2xl text-base sm:text-lg">Interactive close-up magic, stage shows, and trade show entertainment for your Austin event.</p>
      </PhotoHero>

      <section className="mx-auto max-w-2xl px-5 py-10 sm:px-8">
        <InquiryForm placement="top" />
      </section>

      <section aria-labelledby="ads-reel-heading" className="mx-auto max-w-6xl px-5 pb-12 sm:px-8">
        <h2 id="ads-reel-heading" className="mb-5 text-center text-2xl font-bold sm:text-3xl">Watch James perform</h2>
        <SilentLoopVideo poster="/images/hero.webp" className="block aspect-video w-full rounded-xl bg-neutral-950 object-contain" />
      </section>

      <section aria-labelledby="ads-testimonials-heading" className="border-y border-white/10 bg-neutral-950 py-10">
        <h2 id="ads-testimonials-heading" className="mb-6 px-5 text-center text-2xl font-bold sm:text-3xl">What guests and hosts say</h2>
        <style>{`
          @keyframes ads-review-scroll { to { transform: translateX(-50%); } }
          .ads-review-track { animation: ads-review-scroll 36s linear infinite; }
          .ads-reviews:hover .ads-review-track, .ads-reviews:focus .ads-review-track { animation-play-state: paused; }
          @media (prefers-reduced-motion: reduce) {
            .ads-review-track { animation: none; width: 100%; }
            .ads-review-copy { display: none; }
            .ads-review-original { flex-wrap: wrap; justify-content: center; width: 100%; }
          }
        `}</style>
        <div tabIndex={0} aria-label="Scrolling testimonials. Focus to pause." className="ads-reviews overflow-hidden focus-visible:outline-2 focus-visible:outline-sky-200">
          <div className="ads-review-track flex w-max">
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1 || undefined} className={`flex shrink-0 ${copy === 1 ? 'ads-review-copy' : 'ads-review-original'}`}>
                {reviews.map(([quote, author]) => (
                  <figure key={author} className="mx-3 w-[min(82vw,28rem)] shrink-0 rounded-xl border border-white/15 p-6">
                    <blockquote className="text-lg leading-relaxed">&ldquo;{quote}&rdquo;</blockquote>
                    <figcaption className="mt-4 text-sm text-neutral-400">{author} · The Knot review</figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClientLogoSection />

      <section className="mx-auto max-w-2xl px-5 pb-14 sm:px-8">
        <InquiryForm placement="bottom" />
        <p className="mt-6 text-center text-sm text-neutral-400">James Kenyon Magic · Austin, Texas</p>
      </section>
    </div>
  );
}
