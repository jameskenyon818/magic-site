import Image from 'next/image';
import { ClientLogoMarquee } from './ClientLogos';
import Link from 'next/link';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  backgroundImage: string;
  ctaText: string;
  ctaLink: string;
}

export default function HeroSection({
  title,
  subtitle,
  backgroundImage,
  ctaText,
  ctaLink,
}: HeroSectionProps) {
  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage}
          alt={title}
          fill
          className="object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">{title}</h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8">{subtitle}</p>
        <Link
          href={ctaLink}
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-md transition-colors"
        >
          {ctaText}
        </Link>
      </div>
      <div id="clients-hero" className="relative z-10"><ClientLogoMarquee /></div>
    </section>
  );
} 