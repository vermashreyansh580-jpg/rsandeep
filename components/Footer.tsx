'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Instagram, Youtube, MessageCircle, MapPin, ShieldCheck, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO, SEO_ROUTES } from '@/lib/seo';

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal text-brand-muted py-16 border-t border-brand-borderDark">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img
              src="/assets/images/logo-192.png"
              alt="R Sandeep Photography Logo"
              className="w-14 h-14 rounded-full object-contain border border-brand-gold/60 bg-black shadow-lg shrink-0"
            />
            <div>
              <span className="font-cinzel text-lg font-bold tracking-widest text-white block">
                R SANDEEP
              </span>
              <span className="font-cinzel text-[8px] tracking-[0.3em] text-brand-gold uppercase block">
                PHOTOGRAPHY &amp; CINEMA
              </span>
            </div>
          </div>
          <p className="text-xs font-sans leading-relaxed">
            A Complete Wedding Solution. Premier candid cinematography, 4K wedding films, pre-wedding shoots &amp; maternity photography across Gorakhpur, Maharajganj, and Purvanchal.
          </p>
          <div className="flex items-center gap-4 text-brand-gold pt-2">
            <a
              href={BUSINESS_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram — R Sandeep Photography"
              className="hover:text-brand-goldLight transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href={BUSINESS_INFO.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube — R Sandeep Photography"
              className="hover:text-brand-goldLight transition-colors"
            >
              <Youtube className="w-5 h-5 text-red-500" />
            </a>
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp — R Sandeep Photography"
              className="hover:text-brand-goldLight transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Studio 1: Gorakhpur Head Office */}
        <div className="space-y-3">
          <h4 className="font-cinzel text-xs tracking-widest text-brand-gold uppercase font-bold flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 shrink-0" /> GORAKHPUR STUDIO (HEAD OFFICE)
          </h4>
          <p className="text-xs font-sans leading-relaxed text-brand-ivory">
            {BUSINESS_INFO.headOffice.streetAddress}, {BUSINESS_INFO.headOffice.addressLocality},{' '}
            {BUSINESS_INFO.headOffice.addressRegion} {BUSINESS_INFO.headOffice.postalCode}
          </p>
          <div className="text-xs font-sans space-y-1">
            <span className="block">
              <strong className="text-brand-gold">Call / WhatsApp:</strong>{' '}
              <a href="tel:+919415362280" className="hover:text-white transition-colors">
                +91 9415362280
              </a>
            </span>
            <span className="block">
              <strong className="text-brand-gold">Alternate:</strong>{' '}
              <a href="tel:+919936814197" className="hover:text-white transition-colors">
                +91 9936814197
              </a>
            </span>
            <a
              href={BUSINESS_INFO.headOffice.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-brand-goldLight hover:underline pt-1"
            >
              <Phone className="w-3 h-3 hidden" /> View Golghar Studio on Maps <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Studio 2: Maharajganj Branch */}
        <div className="space-y-3">
          <h4 className="font-cinzel text-xs tracking-widest text-brand-gold uppercase font-bold flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 shrink-0" /> MAHARAJGANJ BRANCH OFFICE
          </h4>
          <p className="text-xs font-sans leading-relaxed text-brand-ivory">
            {BUSINESS_INFO.branchOffice.streetAddress}, {BUSINESS_INFO.branchOffice.addressLocality},{' '}
            {BUSINESS_INFO.branchOffice.addressRegion} {BUSINESS_INFO.branchOffice.postalCode}
          </p>
          <div className="text-xs font-sans space-y-1">
            <span className="block">
              <strong className="text-brand-gold">Call / WhatsApp:</strong>{' '}
              <a href="tel:+9195513561713" className="hover:text-white transition-colors">
                +91 95513561713
              </a>
            </span>
            <span className="block">
              <strong className="text-brand-gold">Email:</strong>{' '}
              <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white transition-colors">
                {BUSINESS_INFO.email}
              </a>
            </span>
            <a
              href={BUSINESS_INFO.branchOffice.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-brand-goldLight hover:underline pt-1"
            >
              View Siswa Bazar Studio on Maps <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Local SEO Service Guides */}
        <div className="space-y-3">
          <h4 className="font-cinzel text-xs tracking-widest text-brand-gold uppercase font-bold">
            GORAKHPUR &amp; PURVANCHAL GUIDES
          </h4>
          <ul className="space-y-2 text-xs font-sans">
            {SEO_ROUTES.map((route) => (
              <li key={route.path}>
                <Link
                  href={route.path}
                  className="text-brand-ivory/85 hover:text-brand-gold transition-colors"
                >
                  {route.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-12 pt-6 border-t border-brand-borderDark/50 flex flex-wrap items-center justify-between gap-4 text-xs">
        <p>&copy; 2026 R Sandeep Photography &bull; Gorakhpur &amp; Maharajganj. All Rights Reserved.</p>
        <div className="flex flex-wrap items-center gap-5">
          <a href="/llms.txt" target="_blank" rel="noopener noreferrer" className="text-brand-gold hover:underline">
            LLMs.txt
          </a>
          <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="text-brand-gold hover:underline">
            Sitemap
          </a>
          <a href="/image-sitemap.xml" target="_blank" rel="noopener noreferrer" className="text-brand-gold hover:underline">
            Image Sitemap
          </a>
          <span className="text-brand-muted/60 flex items-center gap-1 text-[11px]">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" /> Certified UP Photo Association
          </span>
        </div>
      </div>
    </footer>
  );
}
