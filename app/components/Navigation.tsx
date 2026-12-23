'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { ContactJames } from './BookingInquiry';
import type { FC, MouseEvent } from 'react';
import { usePathname } from 'next/navigation';

const menuItemClassName = 'flex min-h-11 items-center rounded-md px-4 py-2 text-left font-medium text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white';

const Navigation: FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!isMenuOpen) return;
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) setIsMenuOpen(false);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [isMenuOpen]);

  function navigateToSection(event: MouseEvent<HTMLAnchorElement>, section: 'testimonials' | 'clients') {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setIsMenuOpen(false);

    const target = section === 'clients'
      ? document.getElementById('clients-hero') ?? document.querySelector('#clients .client-logo-marquee')
      : document.getElementById('testimonials');

    if (!target) return;
    event.preventDefault();

    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    if (section === 'clients') {
      const bounds = target.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + bounds.top + (bounds.height - window.innerHeight) / 2, behavior });
    } else {
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior });
    }
  }

  if (/^\/(?:austin|san-antonio|houston|dallas)-magician-quote$/.test(pathname ?? '')) return null;

  const citySlug = pathname?.match(/^\/cities\/([^/]+)-magician(?:\/|$)/)?.[1];
  const cityName = citySlug
    ? citySlug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
    : 'Austin';
  const homePath = citySlug ? `/cities/${citySlug}-magician` : '/';
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav ref={navRef} aria-label="Main navigation" className="fixed top-0 left-0 right-0 z-50 bg-transparent py-3 text-white [text-shadow:0_1px_3px_rgba(0,0,0,.8)]">
      <div className="container relative mx-auto flex items-center justify-between gap-4 px-4">
        <Link href={homePath} onClick={closeMenu} className="transition hover:text-gray-300">
          <div className="text-base font-bold leading-tight sm:text-xl">
            James Kenyon | {cityName} Magician
          </div>
        </Link>
        <button
          ref={buttonRef}
          type="button"
          className="flex min-h-11 min-w-11 items-center justify-center rounded-lg bg-black/35 p-2 transition hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-white"
          onClick={() => setIsMenuOpen(open => !open)}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls={menuId}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-7 w-7" aria-hidden="true">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <div id={menuId} hidden={!isMenuOpen} className="absolute right-4 top-full mt-2 w-[min(21rem,calc(100vw-2rem))] max-h-[calc(100svh-5rem)] overflow-y-auto rounded-xl border border-white/15 bg-black/95 p-3 shadow-xl [text-shadow:none]">
          <div className="flex flex-col gap-1">
            <Link href="/" onClick={closeMenu} className={menuItemClassName}>Home</Link>
            <Link href="/about" onClick={closeMenu} className={menuItemClassName}>About</Link>
            <Link href="/blog" onClick={closeMenu} className={menuItemClassName}>Blog</Link>
            <Link href="/#testimonials" onClick={event => navigateToSection(event, 'testimonials')} className={menuItemClassName}>Testimonials</Link>
            <Link href="/#clients-hero" onClick={event => navigateToSection(event, 'clients')} className={menuItemClassName}>Clients</Link>
            <Link href="/faq" onClick={closeMenu} className={menuItemClassName}>Booking FAQs</Link>
            {pathname === '/' ? (
              <Link href="/#contact" onClick={closeMenu} className="mt-2 flex min-h-11 items-center justify-center rounded-lg bg-white px-4 py-2 font-semibold text-black hover:bg-neutral-200">Contact James</Link>
            ) : (
              <ContactJames label="Contact James" onClick={closeMenu} className="mt-2 rounded-lg px-4 py-2 font-semibold" />
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
