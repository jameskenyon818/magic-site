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

function ClientLogoGrid() {
  return (
    <ul
      aria-label="Client logos"
      className="mx-auto flex w-full max-w-[96rem] flex-wrap justify-center gap-3 rounded-2xl border border-stone-200 bg-[#f4f0e8] p-3 sm:gap-3.5 sm:p-6"
    >
      {logos.map(({ name, file, darkOnLight }) => (
        <li
          key={file}
          className="flex min-w-0 basis-[calc(50%_-_0.375rem)] items-center justify-center rounded-xl bg-white px-4 py-4 sm:basis-[calc((100%_-_1.75rem)/3)] lg:basis-[calc((100%_-_2.625rem)/4)] lg:min-h-[128px] lg:px-6"
        >
          <Image
            src={`/logos/${file}`}
            alt={name}
            width={208}
            height={96}
            className={`h-16 w-full max-w-52 object-contain sm:h-20 lg:min-h-[96px]${darkOnLight ? ' brightness-0' : ''}`}
          />
        </li>
      ))}
    </ul>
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
      <ClientLogoGrid />
      {showBookingLink && (
        <Link href="/contact" className="mt-6 inline-block rounded-md border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:border-white/50">
          Contact / Check Availability
        </Link>
      )}
    </section>
  );
}
