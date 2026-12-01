import React from 'react';
import Link from 'next/link';
import {
  MapPin,
  Phone,
  MessageCircle,
  CheckCircle2,
  Crown,
  ArrowLeft,
  ArrowRight,
  Award,
  Camera,
} from 'lucide-react';
import Footer from '@/components/Footer';
import {
  BUSINESS_INFO,
  FaqEntry,
  SEO_ROUTES,
  SITE_URL,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from '@/lib/seo';

export interface SeoHighlight {
  title: string;
  description: string;
}

export interface SeoPackageSummary {
  name: string;
  price: string;
  subtitle: string;
  features: string[];
  recommended?: boolean;
}

export interface SeoSubpageProps {
  path: string;
  breadcrumbLabel: string;
  eyebrow: string;
  h1: string;
  heroSummary: string;
  heroImage: string;
  heroImageAlt: string;
  whatsappText: string;
  sectionTitle: string;
  introParagraphs: string[];
  highlights: SeoHighlight[];
  packages: SeoPackageSummary[];
  localVenuesTitle: string;
  localAreas: string[];
  faqs: FaqEntry[];
}

export default function SeoSubpageShell({
  path,
  breadcrumbLabel,
  eyebrow,
  h1,
  heroSummary,
  heroImage,
  heroImageAlt,
  whatsappText,
  sectionTitle,
  introParagraphs,
  highlights,
  packages,
  localVenuesTitle,
  localAreas,
  faqs,
}: SeoSubpageProps) {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: SITE_URL },
    { name: breadcrumbLabel, url: `${SITE_URL}${path}` },
  ]);
  const faqSchema = buildFaqSchema(faqs);

  const otherPages = SEO_ROUTES.filter((r) => r.path !== path);

  return (
    <div className="min-h-screen bg-brand-charcoal text-brand-ivory">
      {/* Structured Breadcrumb & FAQ JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, faqSchema]),
        }}
      />

      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-brand-charcoal/95 backdrop-blur-md border-b border-brand-borderDark/70">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src="/assets/images/logo-192.png"
              alt="R Sandeep Photography Logo"
              className="w-11 h-11 rounded-full object-contain border border-brand-gold/70 bg-black shadow-lg shrink-0"
            />
            <div>
              <span className="font-cinzel text-lg font-bold tracking-[0.18em] text-white block group-hover:text-brand-gold transition-colors">
                R SANDEEP
              </span>
              <span className="font-cinzel text-[9px] tracking-[0.28em] text-brand-gold uppercase block">
                GORAKHPUR &bull; MAHARAJGANJ
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-xs font-cinzel tracking-wider uppercase text-brand-ivory/80">
            <Link href="/" className="hover:text-brand-gold transition-colors">
              Home
            </Link>
            <Link href="/#portfolio-grid" className="hover:text-brand-gold transition-colors">
              Photos
            </Link>
            <Link href="/#films" className="hover:text-brand-gold transition-colors">
              4K Films
            </Link>
            <Link href="/#pricing" className="hover:text-brand-gold transition-colors">
              Packages
            </Link>
            <Link href="/#contact" className="hover:text-brand-gold transition-colors">
              Book Now
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${BUSINESS_INFO.primaryPhone.replace(/-/g, '')}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-cinzel text-brand-goldLight hover:text-brand-gold"
            >
              <Phone className="w-3.5 h-3.5 text-brand-gold" /> +91 9415362280
            </a>
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-brand-gold text-brand-charcoal hover:bg-brand-goldHover font-cinzel text-xs font-bold uppercase tracking-wider rounded-sm shadow-lg"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-brand-charcoal" /> Book Date
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Breadcrumb Bar */}
        <div className="bg-brand-darkCard/60 border-b border-brand-borderDark/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-sans text-brand-muted">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2">
              <Link href="/" className="hover:text-brand-gold transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-brand-goldLight font-medium">{breadcrumbLabel}</span>
            </nav>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-brand-gold hover:underline font-cinzel text-[11px]"
            >
              <ArrowLeft className="w-3 h-3" /> Back to Main Portfolio
            </Link>
          </div>
        </div>

        {/* Hero Section */}
        <section className="py-16 lg:py-24 border-b border-brand-borderDark bg-gradient-to-b from-brand-darkCard to-brand-charcoal">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-charcoal border border-brand-gold/50 text-brand-gold text-[11px] font-cinzel tracking-[0.2em] uppercase font-bold">
                <Crown className="w-3.5 h-3.5" /> {eyebrow}
              </div>

              <h1 className="font-cinzel text-3xl sm:text-5xl font-bold text-white leading-tight">
                {h1}
              </h1>

              <p className="text-sm sm:text-base text-brand-ivory/90 font-sans leading-relaxed">
                {heroSummary}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs text-brand-goldLight font-sans">
                <span className="inline-flex items-center gap-1.5 bg-brand-darkCard px-3 py-1.5 rounded border border-brand-borderDark">
                  <MapPin className="w-3.5 h-3.5 text-brand-gold" /> Golghar Studio, Gorakhpur
                </span>
                <span className="inline-flex items-center gap-1.5 bg-brand-darkCard px-3 py-1.5 rounded border border-brand-borderDark">
                  <Award className="w-3.5 h-3.5 text-brand-gold" /> State Awardee &amp; Certified
                </span>
                <span className="inline-flex items-center gap-1.5 bg-brand-darkCard px-3 py-1.5 rounded border border-brand-borderDark">
                  <Camera className="w-3.5 h-3.5 text-brand-gold" /> 187+ Films Delivered
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-gold text-brand-charcoal hover:bg-brand-goldHover font-cinzel text-xs font-extrabold uppercase tracking-wider rounded-sm shadow-xl"
                >
                  <MessageCircle className="w-4 h-4 fill-brand-charcoal" /> Check Availability on WhatsApp
                </a>
                <Link
                  href="/#portfolio-grid"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-charcoal font-cinzel text-xs font-bold uppercase tracking-wider rounded-sm transition-colors"
                >
                  View Portfolio Photos <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border-2 border-brand-gold/50 bg-brand-darkCard p-2 shadow-2xl">
                <img
                  src={heroImage}
                  alt={heroImageAlt}
                  className="w-full h-auto max-h-[480px] object-contain rounded-xl bg-black/50"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Local Authority Content */}
        <section className="py-16 lg:py-20 border-b border-brand-borderDark">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <article className="lg:col-span-7 space-y-5">
              <h2 className="font-cinzel text-2xl sm:text-3xl text-white font-light">
                {sectionTitle}
              </h2>
              <div className="w-16 h-[1px] bg-brand-gold" />
              {introParagraphs.map((para, idx) => (
                <p key={idx} className="text-sm sm:text-base text-brand-muted leading-relaxed font-sans">
                  {para}
                </p>
              ))}
            </article>

            <div className="lg:col-span-5 space-y-4">
              {highlights.map((h, idx) => (
                <div
                  key={idx}
                  className="bg-brand-darkCard border border-brand-borderDark rounded-xl p-5 space-y-1.5"
                >
                  <h3 className="font-cinzel text-sm text-brand-gold font-bold uppercase tracking-wider flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0" /> {h.title}
                  </h3>
                  <p className="text-xs text-brand-muted font-sans leading-relaxed">
                    {h.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Packages Summary Section */}
        <section className="py-16 lg:py-20 bg-brand-darkCard/40 border-b border-brand-borderDark">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-brand-gold font-cinzel tracking-[0.3em] uppercase text-xs font-semibold block mb-2">
                TRANSPARENT RATE CARD
              </span>
              <h2 className="font-cinzel text-2xl sm:text-4xl text-white font-light">
                Packages &amp; Guaranteed Deliverables
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.map((pkg, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl p-7 bg-brand-darkCard flex flex-col justify-between ${
                    pkg.recommended
                      ? 'border-2 border-brand-gold shadow-2xl'
                      : 'border border-brand-borderDark'
                  }`}
                >
                  <div>
                    <h3 className="font-serif text-2xl text-white font-medium mb-1">
                      {pkg.name}
                    </h3>
                    <p className="text-xs font-cinzel text-brand-gold uppercase tracking-wider mb-3">
                      {pkg.subtitle}
                    </p>
                    <div className="font-serif text-3xl text-brand-goldLight font-bold mb-5 pb-4 border-b border-brand-borderDark">
                      {pkg.price}
                    </div>
                    <ul className="space-y-2.5 text-xs text-brand-muted font-sans mb-6">
                      {pkg.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2 text-brand-ivory/90">
                          <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                      `Hi Sandeep Ji, I want to book ${pkg.name} (${pkg.price}) from ${breadcrumbLabel}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-brand-gold text-brand-charcoal hover:bg-brand-goldHover font-cinzel text-xs font-bold uppercase tracking-wider rounded text-center block"
                  >
                    Reserve {pkg.name}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Local Neighborhoods & Venues Covered */}
        <section className="py-16 border-b border-brand-borderDark">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-6">
            <h2 className="font-cinzel text-xl sm:text-2xl text-white">
              {localVenuesTitle}
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {localAreas.map((area) => (
                <span
                  key={area}
                  className="px-3.5 py-2 bg-brand-darkCard border border-brand-borderDark rounded-lg text-xs text-brand-ivory font-sans"
                >
                  <MapPin className="w-3 h-3 text-brand-gold inline mr-1.5" />
                  {area}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section (Synced 1:1 with FAQPage JSON-LD) */}
        <section className="py-16 lg:py-20 bg-brand-darkCard/50 border-b border-brand-borderDark">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-10">
              <span className="text-brand-gold font-cinzel tracking-[0.3em] uppercase text-xs font-semibold block mb-2">
                COMMON QUESTIONS
              </span>
              <h2 className="font-cinzel text-2xl sm:text-3xl text-white font-light">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <article
                  key={idx}
                  className="bg-brand-charcoal border border-brand-borderDark rounded-xl p-6 space-y-2"
                >
                  <h3 className="font-serif text-lg sm:text-xl text-brand-goldLight font-medium">
                    {faq.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-muted leading-relaxed font-sans">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Internal Linking Across Dedicated Local Service Pages */}
        <section className="py-14 border-b border-brand-borderDark">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <h2 className="font-cinzel text-sm tracking-[0.25em] text-brand-gold uppercase font-bold mb-6">
              Explore More Photography Services in Gorakhpur &amp; Purvanchal
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherPages.map((page) => (
                <Link
                  key={page.path}
                  href={page.path}
                  className="bg-brand-darkCard border border-brand-borderDark hover:border-brand-gold rounded-xl p-5 transition-colors group"
                >
                  <h3 className="font-serif text-lg text-white group-hover:text-brand-goldLight mb-1">
                    {page.label}
                  </h3>
                  <p className="text-xs text-brand-muted font-sans mb-3">{page.shortDesc}</p>
                  <span className="text-[11px] font-cinzel text-brand-gold uppercase tracking-wider inline-flex items-center gap-1">
                    Read Guide <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
