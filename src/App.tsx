import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  ChevronDown,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Star,
  Youtube,
} from 'lucide-react';
import AdminModal from './components/AdminModal';
import GallerySection from './components/GallerySection';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import VideosSection from './components/VideosSection';
import { fetchPhotosChunk, fetchStudioContent, submitEnquiryToFirestore } from './services/firestoreStudio';
import type { EntityId, PhotoItem, ServiceItem, StudioContent } from './types';
import { buildEnquiryWhatsAppMessage, buildJsonLdSchema, buildWhatsAppUrl, parseServiceAreas, safeHref } from './utils/seo';

export default function App() {
  const [content, setContent] = useState<StudioContent | null>(null);
  const [loadError, setLoadError] = useState('');
  const [galleryCategory, setGalleryCategory] = useState('Albums');
  const [galleryRefreshToken, setGalleryRefreshToken] = useState(0);
  const [awardsPhotos, setAwardsPhotos] = useState<PhotoItem[]>([]);
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [openFaqId, setOpenFaqId] = useState<EntityId | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);

  // Enquiry Form State
  const [enqName, setEnqName] = useState('');
  const [enqPhone, setEnqPhone] = useState('');
  const [enqEmail, setEnqEmail] = useState('');
  const [enqEventType, setEnqEventType] = useState('Wedding Photography & 4K Cinema');
  const [enqPackage, setEnqPackage] = useState('Diamond Royal Cinema (₹1,20,000)');
  const [enqDate, setEnqDate] = useState('');
  const [enqVenue, setEnqVenue] = useState('');
  const [enqMessage, setEnqMessage] = useState('');
  const [enqSubmitting, setEnqSubmitting] = useState(false);
  const [enqSuccess, setEnqSuccess] = useState('');
  const [enqError, setEnqError] = useState('');
  const [enqWhatsAppUrl, setEnqWhatsAppUrl] = useState('');

  const fetchContent = useCallback(async () => {
    try {
      const data = await fetchStudioContent();
      setContent(data);
      setGalleryRefreshToken((n) => n + 1);
      setLoadError('');
      setOpenFaqId((prev) => (prev === null && data.faqs.length > 0 ? data.faqs[0].id : prev));
      // Load small awards/BTS strip independently so initial load stays fast
      fetchPhotosChunk({
        category: 'Studio & Awards',
        offset: 0,
        limit: 6,
        useSeedFallback: data.source === 'seed',
      })
        .then((chunk) => {
          if (chunk?.photos) setAwardsPhotos(chunk.photos);
        })
        .catch(() => {});
    } catch {
      setLoadError('Unable to load studio content. Please refresh the page.');
    }
  }, []);

  useEffect(() => {
    fetchContent();
  }, [fetchContent]);

  // Inject live Schema.org JSON-LD (ProfessionalService + OfferCatalog + FAQPage) for clean Search Console validation
  useEffect(() => {
    if (!content) return;
    const scriptId = 'rsandeep-live-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(
      buildJsonLdSchema({
        settings: content.settings,
        faqs: content.faqs,
        packages: content.packages,
        reviews: content.reviews,
      })
    );
  }, [content]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleServiceAction = (service: ServiceItem) => {
    setSelectedService(null);
    if (service.categoryLink === 'Films') {
      scrollTo('videos');
    } else {
      setGalleryCategory(service.categoryLink);
      scrollTo('portfolio');
    }
  };

  const handleEnquirySubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!content) return;
    setEnqError('');
    setEnqSuccess('');

    const trimmedName = enqName.trim();
    const trimmedPhone = enqPhone.trim();
    if (!trimmedName || trimmedPhone.replace(/\D/g, '').length < 8) {
      setEnqError('Please enter your name and a valid mobile number.');
      return;
    }

    const waMessage = buildEnquiryWhatsAppMessage({
      name: trimmedName,
      phone: trimmedPhone,
      eventType: enqEventType,
      packageName: enqPackage,
      eventDate: enqDate,
      venue: enqVenue,
      message: enqMessage,
      brandName: content.settings.brandName,
    });
    const waUrl = buildWhatsAppUrl(content.settings.whatsappNumber, waMessage);

    // Open WhatsApp synchronously inside the submit gesture via a safe anchor click
    // (avoids popup blockers and never uses window.open).
    const anchor = document.createElement('a');
    anchor.href = waUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    setEnqSubmitting(true);
    try {
      await submitEnquiryToFirestore({
        name: trimmedName,
        phone: trimmedPhone,
        email: enqEmail,
        eventType: enqEventType,
        packageName: enqPackage,
        eventDate: enqDate,
        venue: enqVenue,
        message: enqMessage,
      });

      setEnqWhatsAppUrl(waUrl);
      setEnqSuccess('Enquiry saved and WhatsApp opened with your details ready to send.');
      setEnqName('');
      setEnqPhone('');
      setEnqEmail('');
      setEnqDate('');
      setEnqVenue('');
      setEnqMessage('');
    } catch {
      setEnqWhatsAppUrl(waUrl);
      setEnqError('Could not save your enquiry to the studio list, but WhatsApp was opened with your details.');
    } finally {
      setEnqSubmitting(false);
    }
  };

  if (loadError) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-white">
        <h1 className="font-display text-2xl font-semibold text-[#181515]">R Sandeep Photography</h1>
        <p className="mt-2 text-sm text-stone-600">{loadError}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-5 px-5 py-2.5 text-sm font-medium bg-[#9E1B32] text-white rounded-md cursor-pointer"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#140d0e] text-white">
        <p className="font-display text-xl tracking-wide">R Sandeep Photography</p>
      </div>
    );
  }

  const { settings, categories, photos, totalPhotoCount, services, videos, packages, reviews, faqs } = content;
  const heroSlides = photos.filter((p) => p.isHero === 1);
  const serviceAreas = parseServiceAreas(settings.serviceAreas);
  const defaultWaUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    'Namaste Sandeep Ji, I want to inquire about wedding photography & dates in Gorakhpur.'
  );

  return (
    <div className="min-h-screen bg-white text-[#181515]">
      <Header settings={settings} onBookClick={() => scrollTo('contact')} />

      <main>
        {/* 1. Full-bleed Hero Slider (matching reference structure) */}
        <HeroSlider
          slides={heroSlides.length > 0 ? heroSlides : photos.slice(0, 5)}
          settings={settings}
          onExploreClick={() => scrollTo('portfolio')}
          onBookClick={() => scrollTo('contact')}
        />

        {/* Key Credentials Strip (single clean row below hero) */}
        <section aria-label="Studio credentials" className="border-b border-stone-200 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-7 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#9E1B32] tabular-nums">
                {settings.experienceYears}
              </p>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">Years Experience</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#181515] tabular-nums">
                {settings.filmsDelivered}
              </p>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">4K Films Delivered</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#181515] tabular-nums">
                {settings.instagramFollowers}
              </p>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">Instagram Community</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#181515]">State Awardee</p>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">Digitek &amp; Viltrox Certified</p>
            </div>
          </div>
        </section>

        {/* 2. About Us (matching reference centered editorial block + rich Gorakhpur context) */}
        <section id="about" className="py-20 md:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#181515]">
              {settings.aboutHeading}
            </h2>
            <div className="w-14 h-0.5 bg-[#9E1B32] mx-auto mt-4 mb-7" />
            <p className="text-stone-700 text-base leading-relaxed">{settings.aboutBody}</p>
            {aboutExpanded && (
              <div className="mt-5 space-y-4 text-left sm:text-center">
                <p className="text-stone-600 text-base leading-relaxed">{settings.aboutExtended}</p>
                <p className="text-stone-600 text-sm leading-relaxed">
                  Serving Golghar, Civil Lines, Nauka Vihar (Ramgarh Tal), Taramandal, Betiahata, Mohaddipur,
                  Gorakhnath, BRD Medical College Road, Siswa Bazar, Maharajganj, Padrauna, Kushinagar, Deoria,
                  Khalilabad, Basti, Ayodhya, Varanasi, and Lucknow across premier venues including Courtyard by
                  Marriott, Radisson Blu, Sarovar Portico, Nirvana Sarovar Portico, and Hotel Le Grand by Savvy.
                </p>
              </div>
            )}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setAboutExpanded((prev) => !prev)}
                className="px-6 py-2.5 text-sm font-medium border border-[#181515] text-[#181515] hover:bg-[#181515] hover:text-white rounded-md transition-colors cursor-pointer"
              >
                {aboutExpanded ? 'Read Less' : 'Read More'}
              </button>
              <a
                href="/about"
                className="px-6 py-2.5 text-sm font-medium bg-[#9E1B32] hover:bg-[#7A1426] text-white rounded-md transition-colors"
              >
                Full About Us Page
              </a>
              <a
                href="/studio-guide"
                className="px-5 py-2.5 text-sm font-medium text-stone-700 hover:text-[#9E1B32] underline underline-offset-4"
              >
                Studio Fact Sheet
              </a>
            </div>
          </div>
        </section>

        {/* 3. Our Services (6 clean editorial service cards) */}
        <section id="services" className="py-20 md:py-24 bg-[#FAF8F5] border-t border-stone-200/70">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#181515]">Our Services</h2>
              <div className="w-14 h-0.5 bg-[#9E1B32] mx-auto mt-4" />
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              <article className="bg-white rounded-lg border border-stone-200 border-t-4 border-t-[#9E1B32] p-6 sm:p-7">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#181515]">
                  Traditional Photography &amp; Traditional Videography
                </h3>
                <div className="w-10 h-0.5 bg-[#9E1B32] mt-3 mb-5" />
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5 text-sm text-stone-700">
                  {[
                    'Wedding Shoot',
                    'Pre-Wedding Shoot',
                    'Engagement / Ring Ceremony Shoot',
                    'Marriage Anniversary Shoot',
                    'Post-Wedding Shoot',
                    'Baby Shoot',
                    'Birthday Ceremony Shoot',
                    'Academy Shoot',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#9E1B32] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="bg-white rounded-lg border border-stone-200 border-t-4 border-t-[#9E1B32] p-6 sm:p-7 flex flex-col">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#181515]">
                  Candid Photo Shoot &amp; Cinematography
                </h3>
                <div className="w-10 h-0.5 bg-[#9E1B32] mt-3 mb-5" />
                <ul className="space-y-2.5 text-sm text-stone-700 flex-1">
                  {[
                    'Fashion Photography',
                    'Dandiya Night Shoot',
                    'New Year Party Shoot',
                    'Corporate, Cultural & Private Events — and more',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#9E1B32] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>

            <div className="mt-6 bg-[#181515] text-white rounded-lg border border-[#181515] px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                  Featured Equipment &amp; Add-Ons
                </p>
                <p className="mt-1 text-sm text-stone-300">
                  Available across Gorakhpur, Maharajganj &amp; destination events
                </p>
              </div>
              <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
                {['Drone Shoot', 'LED Wall', 'Crane LED TV'].map((addon) => (
                  <li key={addon} className="flex items-center gap-2 text-white">
                    <span className="w-2 h-2 rounded-full bg-[#9E1B32] shrink-0" aria-hidden="true" />
                    <span>{addon}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {services.map((service) => (
                <article
                  key={service.id}
                  className="bg-white rounded-lg overflow-hidden border border-stone-200 flex flex-col"
                >
                  <div className="aspect-[4/3] bg-stone-100 overflow-hidden">
                    <img
                      src={service.coverUrl}
                      alt={`${service.title} in Gorakhpur by R Sandeep Photography`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-[50%_28%]"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-xs text-[#9E1B32] font-medium mb-1.5">{service.startingPrice}</p>
                    <h3 className="font-display text-xl font-semibold text-[#181515]">{service.title}</h3>
                    <p className="mt-2.5 text-sm text-stone-600 leading-relaxed flex-1">{service.shortDescription}</p>
                    <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setSelectedService(service)}
                        className="text-sm font-semibold text-[#9E1B32] hover:underline underline-offset-4 cursor-pointer"
                      >
                        View Details
                      </button>
                      <button
                        type="button"
                        onClick={() => handleServiceAction(service)}
                        className="text-xs font-medium text-stone-600 hover:text-[#181515] cursor-pointer"
                      >
                        See Samples →
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Real Portfolio Albums & Uncropped Chunked Gallery */}
        <GallerySection
          categories={categories || []}
          totalPhotoCount={totalPhotoCount ?? 0}
          activeCategory={galleryCategory}
          onCategoryChange={setGalleryCategory}
          refreshToken={galleryRefreshToken}
          isSeedSource={content.source === 'seed'}
        />

        {/* 5. Real YouTube Wedding Films & Videos */}
        <VideosSection videos={videos} settings={settings} />

        {/* 6. Transparent Wedding Packages & Payment Schedule */}
        <section id="packages" className="py-20 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#181515]">
                Wedding &amp; Shoot Packages
              </h2>
              <div className="w-14 h-0.5 bg-[#9E1B32] mx-auto mt-4 mb-5" />
              <p className="text-stone-600 text-sm sm:text-base">
                Transparent pricing for Gorakhpur, Maharajganj, and Purvanchal celebrations. Every wedding package
                includes an album, complete Rasham edited video, pen drive, highlight film, and family photo frame.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {packages.map((pkg) => {
                const featured = pkg.isFeatured === 1;
                return (
                  <div
                    key={pkg.id}
                    className={`rounded-lg p-6 flex flex-col border ${
                      featured
                        ? 'bg-[#181515] text-white border-[#181515]'
                        : 'bg-[#FAF8F5] text-[#181515] border-stone-200'
                    }`}
                  >
                    <p className={`text-xs font-medium ${featured ? 'text-amber-300' : 'text-[#9E1B32]'}`}>
                      {pkg.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-semibold">{pkg.name}</h3>
                    <p className="mt-3 font-display text-3xl font-semibold tabular-nums">{pkg.price}</p>

                    <ul className="mt-6 space-y-2.5 text-sm flex-1">
                      {pkg.features
                        .split('\n')
                        .map((f) => f.trim())
                        .filter(Boolean)
                        .map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <Check
                              className={`w-4 h-4 shrink-0 mt-0.5 ${featured ? 'text-amber-300' : 'text-[#9E1B32]'}`}
                            />
                            <span className={featured ? 'text-stone-200' : 'text-stone-700'}>{feature}</span>
                          </li>
                        ))}
                    </ul>

                    <a
                      href={buildWhatsAppUrl(
                        settings.whatsappNumber,
                        `Namaste Sandeep Ji, I am interested in the ${pkg.name} (${pkg.price}). Please share availability.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-7 w-full text-center py-2.5 text-xs font-semibold rounded-md transition-colors ${
                        featured
                          ? 'bg-[#9E1B32] text-white hover:bg-[#7A1426]'
                          : 'bg-[#181515] text-white hover:bg-[#9E1B32]'
                      }`}
                    >
                      Inquire on WhatsApp
                    </a>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-stone-200 text-center">
              <div>
                <p className="font-display text-2xl font-semibold text-[#9E1B32] tabular-nums">40%</p>
                <p className="text-sm font-medium mt-1">Advance Retainer</p>
                <p className="text-xs text-stone-600 mt-0.5">To lock your wedding dates on our calendar</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#9E1B32] tabular-nums">40%</p>
                <p className="text-sm font-medium mt-1">Shoot Morning Clearance</p>
                <p className="text-xs text-stone-600 mt-0.5">Before camera crew deployment on the event day</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#9E1B32] tabular-nums">20%</p>
                <p className="text-sm font-medium mt-1">Pre-Delivery Balance</p>
                <p className="text-xs text-stone-600 mt-0.5">Prior to album printing &amp; master drive handover</p>
              </div>
            </div>
            <p className="text-center text-xs text-stone-500 mt-5">
              Outstation travel and accommodation are provided or reimbursed separately by the client.
            </p>
          </div>
        </section>

        {/* 7. Founder & Team Credentials (matching reference "Our Team" section) */}
        <section id="team" className="py-20 md:py-24 bg-[#FAF8F5] border-t border-stone-200/70">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#181515]">
                Meet the Lead Artist &amp; Credentials
              </h2>
              <div className="w-14 h-0.5 bg-[#9E1B32] mx-auto mt-4" />
            </div>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-5 rounded-lg overflow-hidden bg-stone-200">
                <img
                  src="/assets/images/founder/sandeep_camera_action.jpg"
                  alt="R Sandeep operating Nikon Z Cinema rig in Gorakhpur"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top min-h-[380px]"
                />
              </div>
              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="text-xs font-semibold text-[#9E1B32] mb-2">{settings.founderRole}</p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#181515] leading-snug">
                  “{settings.founderQuote}”
                </h3>
                <p className="mt-4 text-sm sm:text-base text-stone-700 leading-relaxed">{settings.founderBio}</p>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  {awardsPhotos.slice(1, 4).map((photo) => (
                    <div key={photo.id} className="rounded-md overflow-hidden border border-stone-200 bg-white">
                      <img
                        src={photo.url}
                        alt={photo.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full aspect-square object-cover"
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href={defaultWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#9E1B32] hover:bg-[#7A1426] text-white text-sm font-semibold rounded-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Talk with Sandeep Ji
                  </a>
                  <a
                    href={safeHref(settings.instagramUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-stone-700 hover:text-[#9E1B32]"
                  >
                    <Instagram className="w-4 h-4" />
                    {settings.instagramHandle}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. What Our Clients Say (Testimonials) */}
        <section id="reviews" className="py-20 md:py-24 bg-white border-t border-stone-200/70">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#181515]">
                What Our Clients Say
              </h2>
              <div className="w-14 h-0.5 bg-[#9E1B32] mx-auto mt-4" />
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviews.map((review) => (
                <blockquote
                  key={review.id}
                  className="p-6 sm:p-7 bg-[#FAF8F5] border border-stone-200 rounded-lg flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-1 text-[#A67C00] mb-3" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-stone-700 text-sm sm:text-base leading-relaxed">“{review.quote}”</p>
                  </div>
                  <footer className="mt-5 pt-4 border-t border-stone-200/80">
                    <p className="text-sm font-semibold text-[#181515]">{review.clientName}</p>
                    <p className="text-xs text-stone-500 mt-0.5">{review.eventInfo}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Gorakhpur Local SEO / AEO / GEO Directory & FAQ Accordion */}
        <section id="faq" className="py-20 md:py-24 bg-[#FAF8F5] border-t border-stone-200/70">
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#181515]">
                Frequently Asked Questions
              </h2>
              <div className="w-14 h-0.5 bg-[#9E1B32] mx-auto mt-4 mb-5" />
              <p className="text-stone-600 text-sm sm:text-base">
                Answers to common questions about wedding photography packages, pre-wedding shoots, maternity sessions,
                and studio locations in Gorakhpur and Maharajganj.
              </p>
            </div>

            <div className="mt-10 divide-y divide-stone-200 bg-white border border-stone-200 rounded-lg">
              {faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-stone-50 transition-colors cursor-pointer"
                    >
                      <span className="font-display text-base sm:text-lg font-medium text-[#181515]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-stone-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#9E1B32]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5 text-sm text-stone-700 leading-relaxed">{faq.answer}</div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Clean unboxed local SEO service areas directory */}
            <div className="mt-14 pt-8 border-t border-stone-200 text-center">
              <h3 className="font-display text-xl font-semibold text-[#181515]">
                Areas &amp; Venues Covered Across Gorakhpur &amp; Purvanchal
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-stone-600 leading-relaxed max-w-4xl mx-auto">
                {serviceAreas.join(' · ')}
              </p>
              <nav aria-label="Dedicated photography guides" className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-[#9E1B32]">
                <a href="/wedding-photographer-gorakhpur" className="hover:underline underline-offset-4">Wedding Photography Gorakhpur</a>
                <a href="/pre-wedding-shoot-gorakhpur" className="hover:underline underline-offset-4">Pre-Wedding Shoot Nauka Vihar</a>
                <a href="/maternity-photography-gorakhpur" className="hover:underline underline-offset-4">Maternity Shoot (₹6,500)</a>
                <a href="/maharajganj-wedding-photographer" className="hover:underline underline-offset-4">Maharajganj &amp; Siswa Bazar</a>
                <a href="/gorakhpur-wedding-venues" className="hover:underline underline-offset-4">Gorakhpur Wedding Venues</a>
              </nav>
            </div>
          </div>
        </section>

        {/* 10. Direct Booking Enquiry Form (saved to Firestore + WhatsApp handoff) */}
        <section id="contact" className="py-20 md:py-24 bg-white border-t border-stone-200">
          <div className="max-w-3xl mx-auto px-5 sm:px-8">
            <div className="text-center">
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#181515]">
                Enquire &amp; Reserve Your Dates
              </h2>
              <div className="w-14 h-0.5 bg-[#9E1B32] mx-auto mt-4 mb-5" />
              <p className="text-stone-600 text-sm sm:text-base">
                Share your celebration details below. Our studio team receives every enquiry immediately and replies on
                call or WhatsApp.
              </p>
            </div>

            <form
              onSubmit={handleEnquirySubmit}
              className="mt-10 p-6 sm:p-8 bg-[#FAF8F5] border border-stone-200 rounded-lg space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-stone-700">Full Name *</span>
                  <input
                    type="text"
                    required
                    value={enqName}
                    onChange={(e) => setEnqName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md focus:outline-none focus:border-[#9E1B32]"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-stone-700">Mobile / WhatsApp *</span>
                  <input
                    type="tel"
                    required
                    value={enqPhone}
                    onChange={(e) => setEnqPhone(e.target.value)}
                    placeholder="+91 9876543210"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md focus:outline-none focus:border-[#9E1B32]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-stone-700">Event Type</span>
                  <select
                    value={enqEventType}
                    onChange={(e) => setEnqEventType(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md focus:outline-none focus:border-[#9E1B32]"
                  >
                    <option>Wedding Photography &amp; 4K Cinema</option>
                    <option>Pre-Wedding Shoot (Nauka Vihar / Destination)</option>
                    <option>Maternity Shoot (₹6,500 Special)</option>
                    <option>Engagement / Ring Ceremony</option>
                    <option>25th Anniversary / Family Event</option>
                  </select>
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-stone-700">Preferred Package</span>
                  <select
                    value={enqPackage}
                    onChange={(e) => setEnqPackage(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md focus:outline-none focus:border-[#9E1B32]"
                  >
                    {packages.map((p) => (
                      <option key={p.id} value={`${p.name} (${p.price})`}>
                        {p.name} ({p.price})
                      </option>
                    ))}
                    <option value="Custom Event Proposal">Custom Event Proposal</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-stone-700">Event Date</span>
                  <input
                    type="date"
                    value={enqDate}
                    onChange={(e) => setEnqDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md focus:outline-none focus:border-[#9E1B32]"
                  />
                </label>
                <label className="block space-y-1.5 sm:col-span-2">
                  <span className="text-xs font-medium text-stone-700">Venue / City</span>
                  <input
                    type="text"
                    value={enqVenue}
                    onChange={(e) => setEnqVenue(e.target.value)}
                    placeholder="e.g. Sarovar Portico, Golghar, Gorakhpur"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md focus:outline-none focus:border-[#9E1B32]"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-stone-700">Message / Requirements</span>
                <textarea
                  rows={3}
                  value={enqMessage}
                  onChange={(e) => setEnqMessage(e.target.value)}
                  placeholder="Tell us about your functions, dates, or special requests..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md focus:outline-none focus:border-[#9E1B32]"
                />
              </label>

              {enqError && (
                <p role="alert" className="text-xs font-medium text-[#9E1B32] bg-red-50 border border-red-200 px-3 py-2 rounded-md">
                  {enqError}
                </p>
              )}

              {enqSuccess && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-md space-y-2.5">
                  <p className="text-sm font-medium text-emerald-900">{enqSuccess}</p>
                  {enqWhatsAppUrl && (
                    <a
                      href={enqWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-950"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Open WhatsApp again if it didn&apos;t launch
                    </a>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  disabled={enqSubmitting}
                  className="px-7 py-3 bg-[#9E1B32] hover:bg-[#7A1426] disabled:opacity-60 text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
                >
                  {enqSubmitting ? 'Submitting...' : 'Submit Enquiry'}
                </button>
                <p className="text-xs text-stone-500">
                  Redirects directly to WhatsApp with your formatted details.
                </p>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* Footer matching reference layout + discreet hidden Admin entry at the very bottom */}
      <footer className="bg-[#181515] text-stone-300 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            <div>
              <div className="flex items-center gap-3">
                <img
                  src={settings.logoUrl}
                  alt="R Sandeep Photography logo"
                  className="w-11 h-11 rounded-full object-cover border border-white/20"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className="font-display text-lg font-semibold text-white">{settings.brandName}</p>
                  <p className="text-xs text-stone-400">{settings.tagline}</p>
                </div>
              </div>
              <p className="mt-4 text-xs text-stone-400 leading-relaxed">
                Premier wedding photography, 4K candid cinema, pre-wedding storytelling &amp; maternity studio serving
                Gorakhpur, Maharajganj, and Purvanchal.
              </p>
              <div className="mt-5 flex items-center gap-3">
                <a
                  href={safeHref(settings.instagramUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#9E1B32] text-white flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={safeHref(settings.youtubeUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#9E1B32] text-white flex items-center justify-center transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href={defaultWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-emerald-700 text-white flex items-center justify-center transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${settings.email}`}
                  aria-label="Email"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#9E1B32] text-white flex items-center justify-center transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-display text-base font-semibold text-white mb-4">Gorakhpur Head Office</h4>
              <p className="text-xs text-stone-400 leading-relaxed flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <span>{settings.gorakhpurAddress}</span>
              </p>
              <p className="mt-3 text-xs flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-300" />
                <a href={`tel:${settings.primaryPhone.replace(/\s+/g, '')}`} className="hover:text-white">
                  {settings.primaryPhone}
                </a>
              </p>
              <p className="mt-1.5 text-xs text-stone-400 pl-5">
                Alt:{' '}
                <a href={`tel:${settings.secondaryPhone.replace(/\s+/g, '')}`} className="hover:text-white">
                  {settings.secondaryPhone}
                </a>
              </p>
              <a
                href={safeHref(settings.gorakhpurMapsUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 text-xs text-amber-200 hover:underline underline-offset-4"
              >
                Open in Google Maps →
              </a>
            </div>

            <div>
              <h4 className="font-display text-base font-semibold text-white mb-4">Maharajganj Branch</h4>
              <p className="text-xs text-stone-400 leading-relaxed flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <span>{settings.maharajganjAddress}</span>
              </p>
              <p className="mt-3 text-xs flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-300" />
                <a href={`tel:${settings.maharajganjPhone.replace(/\s+/g, '')}`} className="hover:text-white">
                  {settings.maharajganjPhone}
                </a>
              </p>
              <p className="mt-1.5 text-xs text-stone-400 pl-5 truncate">{settings.email}</p>
              <a
                href={safeHref(settings.maharajganjMapsUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 text-xs text-amber-200 hover:underline underline-offset-4"
              >
                Open in Google Maps →
              </a>
            </div>

            <div>
              <h4 className="font-display text-base font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="/wedding-photographer-gorakhpur" className="hover:text-white">Wedding Photographer Gorakhpur</a></li>
                <li><a href="/pre-wedding-shoot-gorakhpur" className="hover:text-white">Pre-Wedding Shoot Gorakhpur</a></li>
                <li><a href="/maternity-photography-gorakhpur" className="hover:text-white">Maternity Shoot (₹6,500)</a></li>
                <li><a href="/maharajganj-wedding-photographer" className="hover:text-white">Maharajganj &amp; Siswa Bazar</a></li>
                <li><a href="/gorakhpur-wedding-venues" className="hover:text-white">Gorakhpur Wedding Venues</a></li>
                <li><a href="/about" className="hover:text-white">About Us Page</a></li>
                <li><a href="/studio-guide" className="hover:text-white">Studio Fact Sheet</a></li>
                <li><a href="/sitemap.xml" className="hover:text-white">Sitemap</a></li>
                <li><a href="/llms.txt" className="hover:text-white">llms.txt</a></li>
              </ul>
            </div>
          </div>

          {/* Very bottom bar — includes subtle hidden Admin button */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
            <p>
              © {new Date().getFullYear()} {settings.brandName} · Gorakhpur &amp; Maharajganj. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="/image-sitemap.xml" className="hover:text-stone-300">
                Image Sitemap
              </a>
              <button
                type="button"
                onClick={() => setAdminOpen(true)}
                aria-label="Open studio admin panel"
                className="text-stone-600 hover:text-stone-300 transition-colors cursor-pointer"
              >
                Admin
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedService.title}
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="max-w-xl w-full bg-white rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedService.coverUrl}
              alt={selectedService.title}
              className="w-full h-56 object-cover object-top"
              referrerPolicy="no-referrer"
            />
            <div className="p-6">
              <p className="text-xs font-medium text-[#9E1B32]">{selectedService.startingPrice}</p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#181515]">{selectedService.title}</h3>
              <p className="mt-3 text-sm text-stone-700 leading-relaxed">{selectedService.fullDescription}</p>
              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-4 py-2 text-xs font-medium border border-stone-300 rounded-md cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleServiceAction(selectedService)}
                  className="px-4 py-2 text-xs font-semibold bg-[#9E1B32] text-white rounded-md hover:bg-[#7A1426] cursor-pointer"
                >
                  View Related Samples
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Bottom-Right Quick Call & WhatsApp (matching reference site, compact <= 15% mobile height) */}
      <div className="fixed bottom-4 right-4 z-30 flex flex-col gap-2.5">
        <a
          href={defaultWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp R Sandeep Photography"
          className="w-11 h-11 rounded-full bg-[#25D366] hover:bg-[#1da851] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
        <a
          href={`tel:${settings.primaryPhone.replace(/\s+/g, '')}`}
          aria-label="Call R Sandeep Photography"
          className="w-11 h-11 rounded-full bg-[#9E1B32] hover:bg-[#7A1426] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105"
        >
          <Phone className="w-5 h-5" />
        </a>
      </div>

      {/* Hidden Password-Only Admin Panel Modal */}
      <AdminModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        content={content}
        onContentChange={fetchContent}
      />
    </div>
  );
}
