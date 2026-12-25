import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { SiteSettings } from '../types';

interface HeaderProps {
  settings: SiteSettings;
  onBookClick: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#videos', label: 'Videos' },
  { href: '#faq', label: 'FAQ' },
];

export default function Header({ settings, onBookClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const mobileOpenRef = useRef(mobileOpen);
  mobileOpenRef.current = mobileOpen;

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const FADE_DISTANCE = 180;
    let rafId = 0;

    const applyFrame = () => {
      rafId = 0;
      const y = Math.max(0, window.scrollY);
      const raw = Math.min(1, y / FADE_DISTANCE);
      // Smoothstep easing for weighted, cinema-like motion tied directly to scroll
      const eased = raw * raw * (3 - 2 * raw);

      if (prefersReduced) {
        el.style.opacity = String(1 - eased);
        el.style.transform = 'none';
        el.style.filter = 'none';
      } else {
        const liftY = -eased * 44;
        const scale = 1 - eased * 0.035;
        const blur = eased * 8;
        el.style.opacity = String(Math.max(0, 1 - eased));
        el.style.transform = `translate3d(0, ${liftY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        el.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : 'none';
      }

      const isGone = raw >= 0.99;
      el.style.visibility = isGone ? 'hidden' : 'visible';
      el.style.pointerEvents = raw > 0.35 ? 'none' : 'auto';

      if (y > 40 && mobileOpenRef.current) {
        setMobileOpen(false);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyFrame);
      }
    };

    applyFrame();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-40 origin-top will-change-[transform,opacity,filter] bg-gradient-to-b from-black/70 via-black/35 to-transparent text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: Single brand wordmark with emblem */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E1B32]"
        >
          <img
            src={settings.logoUrl}
            alt="R Sandeep Photography"
            className="w-9 h-9 rounded-full object-cover shrink-0 border border-white/25 transition-transform duration-300 ease-out group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <span className="font-display text-[15px] sm:text-lg md:text-xl font-semibold tracking-tight">
            {settings.brandName || 'R Sandeep Photography'}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 text-white/90 hover:text-white after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-amber-200 after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="px-4 py-2 text-xs font-semibold tracking-wide rounded-md transition-all duration-200 hover:-translate-y-px active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E1B32] bg-[#9E1B32] text-white hover:bg-[#7A1426] shadow-sm hover:shadow-md"
          >
            Book Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden p-2 rounded-md cursor-pointer transition-colors duration-200 text-white hover:bg-white/15"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <nav
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        className={`md:hidden bg-white/95 backdrop-blur-md text-[#181515] border-t border-stone-200/80 px-5 flex flex-col shadow-lg overflow-hidden transition-[max-height,opacity,padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileOpen ? 'max-h-96 py-3 opacity-100' : 'max-h-0 py-0 opacity-0 pointer-events-none border-t-transparent'
        }`}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => setMobileOpen(false)}
            className="py-2.5 px-2 text-sm font-medium text-stone-800 hover:text-[#9E1B32] border-b border-stone-100 last:border-b-0 transition-colors"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
