import Image from 'next/image';
import { ClientLogoMarquee } from './ClientLogos';
import type { ReactNode } from 'react';

type Props = {
  src: string;
  alt: string;
  labelledBy: string;
  fullHeight?: boolean;
  shadeCopy?: boolean;
  children: ReactNode;
};

export default function PhotoHero({ src, alt, labelledBy, fullHeight = false, shadeCopy = false, children }: Props) {
  const layout = fullHeight
    ? 'min-h-[100svh] pb-6 pt-[max(53svh,35vw)] max-sm:pt-[clamp(100vw,53svh,105vw)] sm:px-8 sm:pb-8'
    : 'min-h-[66vw] pb-5 pt-[38vw] md:min-h-[min(80svh,57vw)] md:pb-10';
  const photoFrame = fullHeight ? 'absolute inset-0 max-sm:max-h-[195vw]' : 'absolute inset-0';
  const photoPosition = fullHeight ? 'object-cover object-[53%_top] sm:object-top' : 'object-cover object-top';

  return (
    <section
      aria-labelledby={labelledBy}
      className={`relative isolate flex flex-col justify-end overflow-hidden bg-black px-4 text-center text-white ${layout}`}
    >
      <div className={photoFrame}>
        <Image src={src} alt={alt} fill sizes="100vw" className={photoPosition} priority={src === "/images/edit.png"} loading={src === "/images/edit.png" ? undefined : "eager"} quality={100} />
      </div>
      <div className="relative isolate mx-auto w-full max-w-6xl space-y-3 [paint-order:stroke_fill] sm:space-y-4">
        {shadeCopy && (
          <div aria-hidden="true" className="pointer-events-none absolute -inset-x-8 -inset-y-10 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,.55)_0%,rgba(0,0,0,.3)_45%,transparent_76%)] sm:-inset-x-24 sm:-inset-y-16" />
        )}
        {children}
      </div>
      <div id="clients-hero" className="scroll-mt-[calc(50svh-2rem)] relative z-10 -mx-4 mt-5 sm:mt-7 sm:-mx-8">
        <ClientLogoMarquee />
      </div>
    </section>
  );
}
