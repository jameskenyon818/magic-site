'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const photos = [
  { src: '/images/homepage-hero.webp', alt: 'James Kenyon performing close-up magic as a guest reacts' },
  { src: '/images/untitled-project.webp', alt: 'James Kenyon onstage with an audience volunteer' },
  { src: '/images/img-5401.webp', alt: 'James Kenyon performing card magic for a crowd of event attendees' },
  { src: '/images/edit6.webp', alt: 'James Kenyon entertaining guests at an evening event' },
  { src: '/images/jameskenyon-magic-0092.webp', alt: 'James Kenyon performing close-up magic for two guests' },
  { src: '/images/img-5398.webp', alt: 'Guests gathered around James Kenyon during a magic performance' },
  { src: '/images/edit5.webp', alt: 'James Kenyon sharing a magic trick with guests at a private gathering' },
];

export default function ThankYouPhotoReel({ sizes = '(max-width: 896px) calc(100vw - 32px), 864px' }: { sizes?: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [nearViewport, setNearViewport] = useState(false);
  const reelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reel = reelRef.current;
    if (!reel) return;
    if (!('IntersectionObserver' in window)) {
      setNearViewport(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setNearViewport(entry.isIntersecting);
    }, { rootMargin: '200px 0px' });
    observer.observe(reel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!nearViewport || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const interval = window.setInterval(() => {
      setIndex(current => (current + 1) % photos.length);
    }, 3000);
    return () => window.clearInterval(interval);
  }, [nearViewport, paused]);

  function move(offset: number) {
    setIndex(current => (current + offset + photos.length) % photos.length);
  }

  return (
    <div ref={reelRef} className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/15 bg-neutral-950">
      {photos.map((photo, i) => {
        const next = (index + 1) % photos.length;
        const previous = (index - 1 + photos.length) % photos.length;
        if (i !== index && (!nearViewport || (i !== next && i !== previous))) return null;
        return (
        <Image
          key={photo.src}
          src={photo.src}
          alt={i === index ? photo.alt : ''}
          aria-hidden={i !== index}
          fill
          sizes={sizes}
          loading={nearViewport ? 'eager' : 'lazy'}
          className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${i === index ? 'opacity-100' : 'opacity-0'}`}
        />
      ); })}
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/85 to-transparent p-3 pt-10">
        <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-black/60 text-2xl text-white hover:bg-black">‹</button>
        <div className="flex items-center gap-2" aria-label={`Photo ${index + 1} of ${photos.length}`}>
          {photos.map((photo, i) => (
            <button key={photo.src} type="button" aria-label={`Show photo ${i + 1}`} aria-current={i === index ? 'true' : undefined} onClick={() => setIndex(i)} className={`h-2.5 w-2.5 rounded-full transition-colors ${i === index ? 'bg-white' : 'bg-white/45 hover:bg-white/80'}`} />
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label={paused ? 'Play photo slideshow' : 'Pause photo slideshow'} onClick={() => setPaused(value => !value)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-black/60 text-lg text-white hover:bg-black">{paused ? '▶' : 'Ⅱ'}</button>
          <button type="button" aria-label="Next photo" onClick={() => move(1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-black/60 text-2xl text-white hover:bg-black">›</button>
        </div>
      </div>
    </div>
  );
}
