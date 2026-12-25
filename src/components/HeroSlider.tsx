import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { PhotoItem, SiteSettings } from '../types';

interface HeroSliderProps {
  slides: PhotoItem[];
  settings: SiteSettings;
  onExploreClick: () => void;
  onBookClick: () => void;
}

export default function HeroSlider({ slides, settings, onExploreClick, onBookClick }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const safeSlides = slides.length > 0 ? slides : [];

  useEffect(() => {
    if (safeSlides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeSlides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [safeSlides.length]);

  const goPrev = () => {
    if (safeSlides.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + safeSlides.length) % safeSlides.length);
  };

  const goNext = () => {
    if (safeSlides.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % safeSlides.length);
  };

  return (
    <section
      id="home"
      className="relative w-full h-[88vh] min-h-[540px] max-h-[860px] bg-[#140d0e] overflow-hidden"
    >
      {/* Full-bleed cross-fading bridal gallery slides (matching reference hero) */}
      {safeSlides.map((slide, idx) => {
        const isActive = idx === activeIndex % safeSlides.length;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ${
              isActive ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none z-0'
            }`}
          >
            <img
              src={slide.url}
              alt={slide.alt}
              loading={idx === 0 ? 'eager' : 'lazy'}
              fetchPriority={idx === 0 ? 'high' : 'auto'}
              decoding="async"
              className="w-full h-full object-cover object-center md:object-[62%_24%]"
              referrerPolicy="no-referrer"
            />
          </div>
        );
      })}

      {/* Measured contrast scrim so white text is always readable over photography */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/20 z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/30 z-10" />

      {/* Editorial hero copy anchored cleanly on the left */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-5 sm:px-8 flex flex-col justify-end md:justify-center pb-20 md:pb-12 pt-20">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-medium tracking-wide text-amber-200/95 mb-3">
            {settings.brandName} · {settings.tagline} · Gorakhpur &amp; Maharajganj
          </p>
          <h1 className="font-display text-white text-[clamp(2.15rem,4.5vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-balance">
            {/timeless wedding cinema/i.test(settings.heroHeading)
              ? 'Best Wedding Photographer & 4K Cinema in Gorakhpur'
              : settings.heroHeading.replace(/Fine-Art/g, 'Fine\u2011Art')}
          </h1>
          <p className="mt-4 text-sm sm:text-base text-white/90 max-w-xl leading-relaxed">
            Best wedding &amp; candid photography studio in Golghar, Gorakhpur. Capturing unscripted bridal portraits,
            Nauka Vihar pre-wedding films, and ₹6,500 designer maternity shoots with {settings.experienceYears} years
            of experience.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onBookClick}
              className="px-6 py-3 bg-[#9E1B32] hover:bg-[#7A1426] text-white text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              Check Date Availability
            </button>
            <button
              type="button"
              onClick={onExploreClick}
              className="px-5 py-3 bg-white/12 hover:bg-white/20 text-white border border-white/35 text-sm font-medium rounded-md backdrop-blur-xs transition-colors cursor-pointer whitespace-nowrap"
            >
              View Portfolio
            </button>
          </div>
        </div>
      </div>

      {/* Left / Right slider arrows */}
      {safeSlides.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous hero slide"
            className="hidden sm:flex absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 hover:bg-black/60 text-white items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next hero slide"
            className="hidden sm:flex absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 hover:bg-black/60 text-white items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Bottom slide indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
            {safeSlides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                aria-current={idx === activeIndex % safeSlides.length ? 'true' : undefined}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex % safeSlides.length
                    ? 'w-8 bg-white'
                    : 'w-2 bg-white/45 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
