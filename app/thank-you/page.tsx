import type { Metadata } from 'next';
import Link from 'next/link';
import SilentLoopVideo from '@/app/components/SilentLoopVideo';
import ThankYouPhotoReel from '@/app/components/ThankYouPhotoReel';
import { ClientLogoMarquee } from '@/app/components/ClientLogos';
import GoogleReviews from '@/app/components/GoogleReviews';

export const metadata: Metadata = {
  title: 'Thank You | James Kenyon Magic',
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <header className="mx-auto max-w-3xl px-5 pb-8 pt-12 text-center sm:pb-10 sm:pt-16">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-white/10" aria-hidden="true">
          <span className="text-3xl">✓</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Thank you for reaching out!</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-neutral-300">
          I&apos;ve received your inquiry and will be in touch shortly to discuss your event.
        </p>
      </header>

      <section aria-label="See James in action" className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-5 px-4 md:grid-cols-2 md:gap-6">
        <div>
          <h2 className="mb-3 text-lg font-semibold">Watch my show reel</h2>
          <div className="aspect-video overflow-hidden rounded-2xl border border-white/15 bg-neutral-950">
            <SilentLoopVideo className="block h-full w-full object-contain" />
          </div>
        </div>
        <div>
          <h2 className="mb-3 text-lg font-semibold">A glimpse of past events</h2>
          <ThankYouPhotoReel />
        </div>
      </section>

      <section aria-labelledby="thank-you-clients" className="mx-auto mt-12 w-full max-w-6xl overflow-hidden pb-8 text-center sm:mt-14">
        <h2 id="thank-you-clients" className="mb-4 px-4 text-2xl font-semibold">Trusted by industry leaders</h2>
        <ClientLogoMarquee />
      </section>

      <GoogleReviews />

      <footer className="px-4 py-10 text-center">
        <Link href="/" className="inline-flex rounded-lg border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10">Back to homepage</Link>
      </footer>
    </main>
  );
}
