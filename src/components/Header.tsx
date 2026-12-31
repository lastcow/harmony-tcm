'use client';

import BookingEmbed from '@/components/BookingEmbed';
import Link from 'next/link';
import Wordmark from './Wordmark';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const navigation = [
  { href: '/what-we-treat', label: 'What We Treat' },
  { href: '/services', label: 'Clinic Service' },
  { href: '/about', label: 'Meet Dr. Lau' },
  { href: '/fee', label: 'Fees & Insurance' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOutside);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOutside);
    };
  }, [menuOpen]);

  return (
    <>
      <a href="#main-content" className="clinic-skip">Skip to main content</a>
      <header className="clinic-header" ref={header}>
        <div className="clinic-container clinic-header-row">
          <Wordmark onClick={() => setMenuOpen(false)} />
          <nav className="clinic-desktop-nav" aria-label="Main navigation">
            {navigation.map(({ href, label }) => (
              <Link key={href} href={href} aria-current={pathname === href || pathname.startsWith(`${href}/`) ? 'page' : undefined}>{label}</Link>
            ))}
          </nav>
          <div className="clinic-header-actions">
            <BookingEmbed />
            <button ref={menuButton} type="button" className="clinic-menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="clinic-mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>
              <span className="clinic-menu-label">{menuOpen ? 'Close' : 'Menu'}</span><span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
            </button>
          </div>
        </div>
        <nav id="clinic-mobile-nav" className="clinic-mobile-nav" aria-label="Mobile navigation" hidden={!menuOpen}>
          {navigation.map(({ href, label }) => <Link key={href} href={href} aria-current={pathname === href || pathname.startsWith(href + '/') ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{label}<span aria-hidden="true">↗</span></Link>)}
          <a href="tel:+17174905991">(717) 490-5991</a>
        </nav>
      </header>
    </>
  );
}
