'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MapPin, ChevronDown, ArrowRight, ExternalLink, Sparkles, HelpCircle } from 'lucide-react';
import { BUSINESS_INFO, HOME_FAQS, SEO_ROUTES, buildFaqSchema } from '@/lib/seo';

export default function GorakhpurLocalSeo() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const faqSchema = buildFaqSchema(HOME_FAQS);

  return (
    <section
      id="gorakhpur-studio"
      aria-label="Best Photographer in Gorakhpur Service Areas and FAQ"
      className="py-24 bg-brand-charcoal border-b border-brand-borderDark relative"
    >
      {/* FAQPage JSON-LD synced 1:1 with visible HTML answers */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-20">
        {/* Local Authority & Purvanchal Service Guides */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-gold/10 border border-brand-gold/30 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
              <span className="text-[10px] font-cinzel text-brand-gold font-bold tracking-widest uppercase">
                GORAKHPUR &amp; PURVANCHAL STUDIO DIRECTORY
              </span>
            </div>

            <h2 className="font-cinzel text-3xl sm:text-4xl font-light text-white leading-snug">
              Best Wedding &amp; Candid Photographer in{' '}
              <span className="text-brand-gold font-serif italic">Gorakhpur &amp; Maharajganj</span>
            </h2>

            <p className="text-sm text-brand-muted leading-relaxed font-sans">
              Headquartered at <strong className="text-brand-ivory">Golghar, Gorakhpur</strong> with a dedicated branch office in{' '}
              <strong className="text-brand-ivory">Siswa Bazar, Maharajganj</strong>, R Sandeep Photography brings 10+ years of award-winning cinema direction, candid bridal portraiture, and studio designer gowns directly to Eastern Uttar Pradesh’s premier wedding venues.
            </p>

            {/* Studio Map Links */}
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={BUSINESS_INFO.headOffice.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-brand-darkCard border border-brand-gold/50 hover:border-brand-gold text-brand-goldLight text-xs font-cinzel rounded-lg transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-brand-gold" />
                Golghar Gorakhpur Maps
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={BUSINESS_INFO.branchOffice.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-brand-darkCard border border-brand-borderDark hover:border-brand-gold text-brand-ivory text-xs font-cinzel rounded-lg transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-brand-gold" />
                Siswa Bazar Maharajganj Maps
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Covered Neighborhoods & Hotels */}
            <div className="pt-4 space-y-3">
              <h3 className="font-cinzel text-xs tracking-widest text-brand-gold uppercase font-bold">
                Areas &amp; Venues Covered in Gorakhpur
              </h3>
              <div className="flex flex-wrap gap-2">
                {BUSINESS_INFO.gorakhpurAreas.slice(0, 10).map((area) => (
                  <span
                    key={area}
                    className="px-2.5 py-1 bg-brand-darkCard border border-brand-borderDark rounded text-[11px] text-brand-ivory/90 font-sans"
                  >
                    {area}
                  </span>
                ))}
                {BUSINESS_INFO.topGorakhpurVenues.slice(0, 4).map((venue) => (
                  <span
                    key={venue}
                    className="px-2.5 py-1 bg-brand-gold/10 border border-brand-gold/30 rounded text-[11px] text-brand-goldLight font-sans"
                  >
                    {venue}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Dedicated SEO Service Guides (Internal Links) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SEO_ROUTES.map((route) => (
              <Link
                key={route.path}
                href={route.path}
                className="bg-brand-darkCard border border-brand-borderDark hover:border-brand-gold rounded-xl p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 group"
              >
                <div>
                  <span className="text-[10px] font-cinzel tracking-widest text-brand-gold uppercase font-bold block mb-2">
                    LOCAL GUIDE
                  </span>
                  <h3 className="font-serif text-lg text-white group-hover:text-brand-goldLight font-medium mb-2">
                    {route.label}
                  </h3>
                  <p className="text-xs text-brand-muted font-sans leading-relaxed mb-4">
                    {route.shortDesc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-cinzel text-brand-gold uppercase tracking-wider font-semibold">
                  Explore Details <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Visible FAQ Accordion (Zero hidden text in DOM: answers stay rendered in DOM for crawlers) */}
        <div className="max-w-4xl mx-auto pt-8 border-t border-brand-borderDark">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 text-brand-gold font-cinzel tracking-[0.3em] uppercase text-xs font-semibold mb-2">
              <HelpCircle className="w-3.5 h-3.5" /> GORAKHPUR STUDIO FAQ
            </span>
            <h2 className="font-cinzel text-2xl sm:text-4xl font-light text-white">
              Frequently Asked Questions
            </h2>
            <div className="w-16 h-[1px] bg-brand-gold mx-auto mt-4" />
          </div>

          <div className="space-y-3">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="bg-brand-darkCard border border-brand-borderDark rounded-xl overflow-hidden transition-colors hover:border-brand-gold/50"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4"
                  >
                    <h3 className="font-serif text-base sm:text-lg text-white font-medium">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`w-5 h-5 text-brand-gold shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`px-6 text-xs sm:text-sm text-brand-muted font-sans leading-relaxed transition-all duration-300 ${
                      isOpen ? 'pb-5 block' : 'hidden'
                    }`}
                  >
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
