import Link from 'next/link';
import Image from 'next/image';

const logos = [
  { name: 'Hermès', file: 'hermes-1.svg' },
  { name: 'Nike', file: 'nike-11.svg' },
  { name: 'Nissan', file: 'nissan-6.svg' },
  { name: 'P&G', file: 'p-g-2.svg' },
  { name: 'SXSW', file: 'sxsw-stack-logo.svg', darkOnLight: true },
  { name: 'Virgin', file: 'virgin-1.svg' },
  { name: 'HBO Max', file: 'hbo-max-logo-1.svg' },
  { name: 'Fox News', file: 'fox-news-channel-logo-1.svg' },
  { name: 'FedEx', file: 'fedex-express-6.svg' },
  { name: 'Chase', file: 'chase.svg' },
  { name: 'American Express', file: 'american-express-1.svg' },
];

export function ClientLogoMarquee() {
  return (
    <div className="client-logo-marquee relative w-full overflow-hidden bg-transparent py-1 sm:py-2">
      <style>{`
        @keyframes client-logo-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .client-logo-track { animation: client-logo-scroll 38s linear infinite; }
        body:has(#clients-hero) #clients .client-logo-marquee { display: none; }
        .client-logo-marquee:hover .client-logo-track,
        .client-logo-marquee:focus-within .client-logo-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .client-logo-track { animation: none; width: 100%; }
          .client-logo-copy { display: none !important; }
          .client-logo-original { flex-wrap: wrap; justify-content: center; width: 100%; }
        }
      `}</style>
      <div className="client-logo-track flex w-max">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-label={copy === 0 ? 'Client logos' : undefined}
            aria-hidden={copy === 1 ? true : undefined}
            className={`flex shrink-0 items-center ${copy === 0 ? 'client-logo-original' : 'client-logo-copy'}`}
          >
            {logos.map(({ name, file, darkOnLight }) => (
              <li key={file} className="flex h-20 w-40 shrink-0 items-center justify-center px-5 sm:h-24 sm:w-56 sm:px-8">
                <Image
                  src={`/logos/${file}`}
                  alt={copy === 0 ? name : ''}
                  width={208}
                  height={96}
                  className={`h-12 w-full object-contain sm:h-16${darkOnLight ? " brightness-0" : ""}`}
                  style={{ filter: `${darkOnLight ? "brightness(0) " : ""}drop-shadow(0 0 1px rgba(255,255,255,0.95)) drop-shadow(0 0 2px rgba(255,255,255,0.7)) drop-shadow(0 1px 2px rgba(0,0,0,0.65))` }}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function ClientLogoSection({ showBookingLink = false }: { showBookingLink?: boolean }) {
  return (
    <section id="clients" aria-labelledby="clients-heading" className="mx-auto w-full max-w-[98rem] scroll-mt-24 px-4 pt-6 pb-10 text-center sm:pt-8 sm:pb-14">
      <h2 id="clients-heading" className="mb-6 text-2xl font-bold text-white sm:text-3xl">
        {showBookingLink ? 'Trusted by industry leaders' : 'Selected clients'}
      </h2>
      {showBookingLink && (
        <p className="mx-auto mb-6 max-w-2xl text-base text-gray-300 sm:text-lg">
          James has performed for some of the world&apos;s most recognizable brands and at exclusive corporate events.
        </p>
      )}
      <ClientLogoMarquee />
      {showBookingLink && (
        <Link href="/contact" className="mt-6 inline-block rounded-md border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:border-white/50">
          Contact / Check Availability
        </Link>
      )}
    </section>
  );
}
