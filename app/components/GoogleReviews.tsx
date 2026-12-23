'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

import { customerReviewsUrl as reviewsUrl } from '@/lib/google-testimonials';

const reviews = [
  {
    "name": "Chris Huttenhower",
    "quote": "The best magician you can ever hire for a corporate event, he was a hit at our party!"
  },
  {
    "name": "Leif Parcell",
    "quote": "James is incredible! I can’t even explain any of it… is magic real!? I’ve been questioning my entire existence since hiring him for our holiday party. Nobody has stopped talking about it. He’s the best. Hire him for any event and thank me later!"
  },
  {
    "name": "vernon goler",
    "quote": "We hired james for our end of year retreat. Phenomenal! He worked the crowd and hit everyone. Definitely bringing him back next year!"
  },
  {
    "name": "Siro Rajnath",
    "quote": "He was sooooooo amazingly deceptive at my birthday party!! Money well spent!!"
  },
  {
    "name": "Nick Edling",
    "quote": "I hired James at our last corporate event and blew all our employees away. Definitely a higher!!"
  },
  {
    "name": "B Cocherl",
    "quote": "Makes magic real. Incredible magician. Hired for my birthday even and best money ever spent."
  },
  {
    "name": "Tim Schade",
    "quote": "Absolutely incredible well worth it will be hiring again!!"
  },
  {
    "name": "Michael Buttelman",
    "quote": "James is the man. Had him at an event and couldn’t have been happier with his business."
  },
  {
    "name": "Sam Lillie",
    "quote": "Absolutely insane! He pulls the power of the universe into his hands and uses it to blow your mind! Definitely need to hire him"
  },
  {
    "name": "Grant Jenkins",
    "quote": "Saw James at an event, he absolutely blew us away! Book this man if you want your party to be surprised and shocked at magic tricks"
  }
];

export default function GoogleReviews({ wide = false }: { wide?: boolean }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);

  useEffect(() => {
    if (paused || interacting || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setIndex(current => (current + 1) % reviews.length), 7500);
    return () => window.clearInterval(timer);
  }, [paused, interacting]);

  function move(offset: number) {
    setPaused(true);
    setIndex(current => (current + offset + reviews.length) % reviews.length);
  }

  const review = reviews[index];

  return (
    <section id="google-reviews" aria-labelledby="google-reviews-heading" className={wide ? "border-y border-white/10 bg-neutral-900 px-4 py-7 text-white sm:px-8 sm:py-10" : "border-y border-white/10 bg-neutral-950 px-4 py-12 text-white sm:py-16"}>
      <div className={wide ? "mx-auto max-w-7xl text-center" : "mx-auto max-w-3xl text-center"}>
        <h2 id="google-reviews-heading" className="text-3xl font-bold">What guests say on Google</h2>
        <a href={reviewsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-3 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          <Image src="https://www.gstatic.com/images/branding/product/1x/gsa_48dp.png" alt="" width={22} height={22} unoptimized />
          View my Google Business Profile
          <span aria-hidden="true">↗</span>
        </a>
        <div onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} className="mt-6 rounded-2xl border border-white/15 bg-black p-6 sm:p-8">
          <figure aria-live={paused ? 'polite' : 'off'} className="flex min-h-[12rem] flex-col items-center justify-center gap-3">
            <span role="img" aria-label="5 out of 5 stars" className="text-xl tracking-wider text-amber-300">★★★★★</span>
            <blockquote className={wide ? "max-w-3xl break-words text-lg leading-relaxed sm:text-xl" : "max-w-xl break-words text-lg leading-relaxed sm:text-xl"}>&ldquo;{review.quote}&rdquo;</blockquote>
            <figcaption className="text-sm text-neutral-300">{review.name} · Google review</figcaption>
          </figure>
          <p className="mt-3 text-sm text-neutral-400">{index + 1} / {reviews.length}</p>
          <div className="mt-3 flex items-center justify-center gap-3">
            <button type="button" onClick={() => move(-1)} aria-label="Previous review" className="rounded-md border border-white/25 px-3 py-2 hover:bg-white/10">←</button>
            <button type="button" onClick={() => setPaused(value => !value)} className="rounded-md border border-white/25 px-3 py-2 text-sm hover:bg-white/10">{paused ? 'Play' : 'Pause'}</button>
            <button type="button" onClick={() => move(1)} aria-label="Next review" className="rounded-md border border-white/25 px-3 py-2 hover:bg-white/10">→</button>
          </div>
        </div>
        <a href={reviewsUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block font-semibold underline underline-offset-4 hover:text-sky-200">Read all reviews on Google</a>
      </div>
    </section>
  );
}
