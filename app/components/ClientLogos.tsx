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

export default function ClientLogoGrid() {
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

export function ClientLogoSection({ id = 'client-logos' }: { id?: string }) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="mx-auto w-full max-w-[98rem] px-4 py-10 sm:py-14">
      <h2 id={headingId} className="mb-6 text-center text-2xl font-bold text-white sm:text-3xl">
        Selected clients
      </h2>
      <ClientLogoGrid />
    </section>
  );
}
