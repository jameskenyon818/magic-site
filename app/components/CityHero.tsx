import Navigation from './Navigation';
import Link from 'next/link';
import PhotoHero from './PhotoHero';
import type { FC } from 'react';

interface CityHeroProps {
  cityName: string;
  heroImage: string;
}

const texts: { [key: string]: string } = {
  'Austin': "James Kenyon is Austin's leading corporate magician, delivering interactive magic that energizes meetings, conferences, and company events.",
  'Dallas': "Looking for a corporate magician in Dallas? James Kenyon brings high-impact magic to business events, trade shows, and corporate celebrations.",
  'Houston': "James Kenyon brings high-energy magic to Houston corporate events, private parties, weddings, and trade shows. As Houston's most sought-after magician, he creates unforgettable experiences that leave lasting impressions. Whether you're planning an event in downtown Houston or the surrounding areas, James delivers world-class entertainment that elevates any occasion. Trust Houston's premier magician to make your next event truly magical.",
  'San Antonio': "From executive retreats to company parties, James Kenyon brings professional corporate magic to San Antonio's most important events.",
  'Orlando': "James Kenyon is the go-to corporate magician in Orlando, helping businesses stand out at trade shows and energize team events.",
  'Miami': "Add world-class magic to your next Miami corporate function. James Kenyon delivers tailored performances that elevate business events.",
  'Tampa': "Make your Tampa corporate event unforgettable. James Kenyon's polished magic is perfect for company parties, client mixers, and brand activations.",
  'Los Angeles': "In LA's competitive event scene, James Kenyon stands out with corporate magic that captivates professional audiences.",
  'San Diego': "James Kenyon brings dynamic corporate magic to San Diego businesses, perfect for conferences, team-building, and trade shows.",
  'Chicago': "Trusted by top Chicago companies, James Kenyon delivers clean, clever corporate magic that energizes events and builds buzz.",
  'New York': "New York firms rely on James Kenyon for unforgettable corporate magic that impresses clients, executives, and event guests.",
  'Phoenix': "James Kenyon performs elite corporate magic across Phoenix, helping businesses break the ice and wow their audiences.",
  'Atlanta': "Elevate your Atlanta corporate event with James Kenyon — a magician known for energizing company parties and trade show booths.",
  'Denver': "James Kenyon is Denver's go-to magician for corporate events, offering engaging entertainment that makes business gatherings memorable."
};

const CityHero: FC<CityHeroProps> = ({ cityName, heroImage }) => {
  const defaultText = `James Kenyon brings high-energy magic to ${cityName} corporate events, private parties, weddings, and trade shows. As ${cityName}'s most sought-after magician, he creates unforgettable experiences that leave lasting impressions. Whether you're planning an event in downtown ${cityName} or the surrounding areas, James delivers world-class entertainment that elevates any occasion. Trust ${cityName}'s premier magician to make your next event truly magical.`;
  return (
    <>
      <Navigation />
      <PhotoHero
        src={heroImage}
        alt="James Kenyon performing close-up magic as a guest reacts"
        labelledBy="city-hero-title"
        fullHeight
      >
        <Link href="/corporate-magician" className="inline-flex items-center rounded-full bg-black/40 px-3 py-1 text-xs font-medium transition hover:bg-black/60 sm:text-sm">
          {cityName} Magician
        </Link>
        <h1 id="city-hero-title" className="text-2xl font-bold leading-tight [-webkit-text-stroke:3px_#101010] sm:text-[clamp(2rem,3.1vw,3.5rem)]">
          Hire a Corporate Magician in {cityName}
        </h1>
        <p className="mx-auto max-w-3xl text-sm leading-relaxed text-white [-webkit-text-stroke:2px_#101010] sm:text-base lg:text-lg">
          {texts[cityName] || defaultText}
        </p>
        <div>
          <Link href="/contact" className="inline-block rounded-lg border border-white/50 bg-black/30 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-black/60 sm:px-8 sm:text-base">
            Check Availability
          </Link>
        </div>
        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-white [-webkit-text-stroke:2px_#101010] sm:gap-x-6">
          <div className="flex items-center space-x-2">
            <span className="text-xl sm:text-2xl">✨</span>
            <span className="text-sm sm:text-base">10+ Years Experience</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-xl sm:text-2xl">🏢</span>
            <span className="text-sm sm:text-base">Fortune 500 Clients</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-xl sm:text-2xl">🌍</span>
            <span className="text-sm sm:text-base">International Performer</span>
          </div>
        </div>
      </PhotoHero>
    </>
  );
};

export default CityHero;
