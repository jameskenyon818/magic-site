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
      <header className="mx-auto max-w-3xl px-5 pb-3 pt-20 text-center sm:pb-4">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Thank you for reaching out!</h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
          I&apos;ve received your inquiry and will be in touch shortly to discuss your event.
        </p>
      </header>

      <section aria-label="James Kenyon show reel" className="mx-auto w-full px-3 sm:px-6">
        <div className="mx-auto aspect-video w-full overflow-hidden rounded-2xl border border-white/15 bg-neutral-950" style={{ maxWidth: 'clamp(16rem, calc(177.778svh - 39.111rem), 64rem)' }}>
          <SilentLoopVideo className="block h-full w-full object-contain" />
        </div>
      </section>

      <section aria-labelledby="thank-you-clients" className="mx-auto mt-3 w-full max-w-6xl overflow-hidden pb-4 text-center">
        <h2 id="thank-you-clients" className="mb-1 px-4 text-lg font-semibold">Trusted by industry leaders</h2>
        <ClientLogoMarquee />
      </section>

      <GoogleReviews />

      <section aria-labelledby="thank-you-photos" className="mx-auto my-10 w-full max-w-4xl px-4 sm:my-12">
        <h2 id="thank-you-photos" className="mb-4 text-center text-2xl font-semibold">A glimpse of past events</h2>
        <ThankYouPhotoReel />
      </section>

      <footer className="px-4 py-10 text-center">
        <Link href="/" className="inline-flex rounded-lg border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10">Back to homepage</Link>
      </footer>
    </main>
  );
}
