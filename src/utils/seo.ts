import type { FaqItem, PackageItem, PhotoItem, ReviewItem, SiteSettings, VideoItem } from '../types';

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const digits = phoneDigits.replace(/\D/g, '') || '919415362280';
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export interface EnquiryWhatsAppDetails {
  name: string;
  phone: string;
  eventType: string;
  packageName: string;
  eventDate?: string;
  venue?: string;
  message?: string;
  brandName?: string;
}

export function formatEnquiryDate(rawDate: string): string {
  const trimmed = rawDate.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) return trimmed;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthIdx = Number(match[2]) - 1;
  if (monthIdx < 0 || monthIdx > 11) return trimmed;
  return `${Number(match[3])} ${months[monthIdx]} ${match[1]}`;
}

export function buildEnquiryWhatsAppMessage(details: EnquiryWhatsAppDetails): string {
  const clean = (val?: string) => (val ?? '').replace(/\r\n/g, '\n').trim();
  const name = clean(details.name);
  const phone = clean(details.phone);
  const eventType = clean(details.eventType);
  const packageName = clean(details.packageName);
  const eventDate = formatEnquiryDate(clean(details.eventDate));
  const venue = clean(details.venue);
  const message = clean(details.message);
  const brand = clean(details.brandName) || 'R Sandeep Photography';

  const sections: string[] = [
    'Namaste Sandeep Ji,',
    `I would like to check availability & booking details with *${brand}*.`,
    ['*Client Details*', `Name: ${name}`, `Mobile: ${phone}`].join('\n'),
    [
      '*Event Details*',
      eventType ? `Event Type: ${eventType}` : '',
      packageName ? `Preferred Package: ${packageName}` : '',
      eventDate ? `Event Date: ${eventDate}` : '',
      venue ? `Venue / City: ${venue}` : '',
    ]
      .filter(Boolean)
      .join('\n'),
  ];

  if (message) {
    sections.push(`*Additional Notes*\n${message}`);
  }

  sections.push('Please share availability and quotation. Thank you!');

  return sections.join('\n\n');
}

export function safeHref(url: string): string {
  if (!url) return '#';
  const trimmed = url.trim();
  if (trimmed.startsWith('#') || (trimmed.startsWith('/') && !trimmed.startsWith('//'))) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'tel:' ||
      parsed.protocol === 'mailto:'
    ) {
      return trimmed;
    }
  } catch {
    return '#';
  }
  return '#';
}

export function filterPhotosByCategory(photos: PhotoItem[], category: string): PhotoItem[] {
  if (!category || category === 'All') return photos;
  return photos.filter((p) => p.category.toLowerCase() === category.toLowerCase());
}

export function filterVideosByCategory(videos: VideoItem[], category: string): VideoItem[] {
  if (!category || category === 'All') return videos;
  return videos.filter((v) => v.category.toLowerCase() === category.toLowerCase());
}

export function parseServiceAreas(raw: string): string[] {
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export function buildJsonLdSchema(params: {
  settings: SiteSettings;
  faqs: FaqItem[];
  packages: PackageItem[];
  reviews?: ReviewItem[];
}): Record<string, unknown> {
  const { settings, faqs, packages } = params;
  const canonical = (settings.domainUrl || 'https://rsandeepphotography.com').replace(/\/$/, '');
  const areas = parseServiceAreas(settings.serviceAreas);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${canonical}/#business`,
        name: settings.brandName,
        alternateName: [settings.tagline].filter(Boolean),
        url: `${canonical}/`,
        logo: `${canonical}${settings.logoUrl}`,
        image: `${canonical}/assets/images/real/real_26_studio_frame_6767_16.jpg`,
        description: settings.aboutBody,
        telephone: settings.primaryPhone,
        email: settings.email,
        priceRange: '₹6,500 - ₹1,20,000',
        award: [
          'State Photography & Videography Association UP Awardee',
          'Digitek & Viltrox Certified Cinematographer',
        ],
        knowsAbout: [
          'Wedding Photography in Gorakhpur',
          'Candid Wedding Photography',
          '4K Cinematic Wedding Films',
          'Pre-Wedding Shoot at Nauka Vihar',
          'Maternity Photoshoot',
          'Bridal Editorial Portraits',
        ],
        founder: {
          '@type': 'Person',
          name: settings.founderName,
          jobTitle: settings.founderRole,
        },
        address: [
          {
            '@type': 'PostalAddress',
            streetAddress: 'Shop No. 3, Pratap Market, near Ganesh Chowk, Golghar',
            addressLocality: 'Gorakhpur',
            addressRegion: 'Uttar Pradesh',
            postalCode: '273001',
            addressCountry: 'IN',
          },
          {
            '@type': 'PostalAddress',
            streetAddress: 'Siswa Bazar, Bijapur near Sugar Factory',
            addressLocality: 'Maharajganj',
            addressRegion: 'Uttar Pradesh',
            postalCode: '273163',
            addressCountry: 'IN',
          },
        ],
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 26.7588,
          longitude: 83.3697,
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '09:00',
          closes: '21:00',
        },
        areaServed: areas.map((name) => ({ '@type': 'Place', name })),
        sameAs: [canonical, settings.instagramUrl, settings.youtubeUrl].filter(Boolean),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Wedding & Photography Packages in Gorakhpur',
          itemListElement: packages.map((pkg) => ({
            '@type': 'Offer',
            url: `${canonical}/#packages`,
            price: pkg.price.replace(/[^\d]/g, ''),
            priceCurrency: 'INR',
            itemOffered: {
              '@type': 'Service',
              name: pkg.name,
              description: pkg.subtitle,
              provider: { '@id': `${canonical}/#business` },
            },
          })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonical}/#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      },
    ],
  };
}
