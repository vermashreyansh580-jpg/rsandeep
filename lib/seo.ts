import type { Metadata } from 'next';

/**
 * Centralized SEO & Local Entity Configuration for R Sandeep Photography.
 * Single source of truth for metadata, NAP (Name, Address, Phone), packages,
 * Gorakhpur local service areas, FAQs, and Schema.org JSON-LD builders.
 */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '') || 'https://rsandeepphotography.com';

export const BUSINESS_INFO = {
  name: 'R Sandeep Photography',
  tagline: 'A Complete Wedding Solution',
  founder: 'R Sandeep',
  email: 'rsandeepphotography@gmail.com',
  primaryPhone: '+91-9415362280',
  secondaryPhone: '+91-9936814197',
  maharajganjPhone: '+91-95513561713',
  whatsappNumber: '919415362280',
  instagram: 'https://www.instagram.com/rsandeepphotography',
  youtube: 'https://www.youtube.com/@rsandeepphotography9661',
  defaultOgImage: `${SITE_URL}/assets/images/founder/sandeep_camera_action.jpg`,
  priceRange: '₹6,500 - ₹1,20,000',
  awards: [
    'State Level Photography & Videography Association Recognition Awardee',
    'Certified by Digitek & Viltrox',
  ],
  headOffice: {
    name: 'R Sandeep Photography — Gorakhpur Head Office (Golghar)',
    streetAddress: 'Shop No. 3, Pratap Market near Ganesh Chowk, Golghar',
    addressLocality: 'Gorakhpur',
    addressRegion: 'Uttar Pradesh',
    postalCode: '273001',
    addressCountry: 'IN',
    latitude: 26.7606,
    longitude: 83.3732,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pratap+Market+Ganesh+Chowk+Golghar+Gorakhpur+273001',
  },
  branchOffice: {
    name: 'R Sandeep Photography — Maharajganj Branch Office (Siswa Bazar)',
    streetAddress: 'Siswa Bazar, Bijapur near Sugar Factory',
    addressLocality: 'Maharajganj',
    addressRegion: 'Uttar Pradesh',
    postalCode: '273163',
    addressCountry: 'IN',
    latitude: 27.1436,
    longitude: 83.7586,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Siswa+Bazar+Bijapur+Maharajganj+273163',
  },
  gorakhpurAreas: [
    'Golghar',
    'Civil Lines',
    'Nauka Vihar (Ramgarh Tal)',
    'Taramandal',
    'Betiahata',
    'Mohaddipur',
    'Rustampur',
    'Gorakhnath',
    'Shahpur',
    'Medical College Road (BRD)',
    'Khorabar',
    'Kunraghat',
    'Rapti Nagar',
    'Chargawan',
  ],
  purvanchalCities: [
    'Gorakhpur',
    'Maharajganj',
    'Siswa Bazar',
    'Padrauna',
    'Kushinagar',
    'Deoria',
    'Khalilabad (Sant Kabir Nagar)',
    'Basti',
    'Varanasi',
    'Lucknow',
    'Ayodhya',
  ],
  topGorakhpurVenues: [
    'Nauka Vihar 2.0 & Ramgarh Tal',
    'Courtyard by Marriott Gorakhpur',
    'Radisson Blu Gorakhpur',
    'Sarovar Portico (AD Mall)',
    'Nirvana Sarovar Portico',
    'Ramada Varanasi & Heritage Venues',
    'Hotel Le Grand by Savvy (Siswa / Maharajganj)',
    'Parth Resort (Padrauna, Kushinagar)',
  ],
};

export interface FaqEntry {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqEntry[] = [
  {
    question: 'Who is the best wedding photographer in Gorakhpur?',
    answer:
      'R Sandeep Photography (located at Shop No. 3, Pratap Market near Ganesh Chowk, Golghar, Gorakhpur) is one of the highest-rated luxury wedding photography and 4K cinema studios in Gorakhpur. Led personally by State Photography Association Awardee and Digitek & Viltrox certified cinematographer R Sandeep with 10+ years of experience and 187+ wedding films delivered.',
  },
  {
    question: 'What are the wedding photography package prices in Gorakhpur?',
    answer:
      'R Sandeep Photography offers 3 transparent wedding tiers: Silver Traditional Package at ₹51,000, Gold Candid or Cinematic Package at ₹91,000, and Diamond Royal Cinema Package at ₹1,20,000 (with Canvera + Premium Album, Aerial Drone, Reels, Teaser, and 4K Highlight). Every wedding package guarantees Sheet’s Standard Album, 1 Complete Rasham Edited Video, 1 Pen Drive, 1 Traditional Highlight, and 1 Family Photo Frame.',
  },
  {
    question: 'Do you provide pre-wedding shoots at Nauka Vihar Gorakhpur with gowns & dresses?',
    answer:
      'Yes! R Sandeep Photography specializes in cinematic 4K pre-wedding shoots and drone reels at Nauka Vihar 2.0 (Ramgarh Tal), Kushinagar, and heritage resorts. Clients also get access to designer trailing gowns and creative shoot props right at our Golghar and Siswa Bazar studios.',
  },
  {
    question: 'How much does a maternity photoshoot cost in Gorakhpur?',
    answer:
      'Our exclusive Maternity Shoot Special in Gorakhpur is priced at ₹6,500 only. It includes candid & cinematic direction, high-end edited master photos, trending Instagram reels, and studio designer maternity gowns and props.',
  },
  {
    question: 'Where is R Sandeep Photography studio located in Gorakhpur and Maharajganj?',
    answer:
      'Our Head Office is in central Gorakhpur at Shop No. 3, Pratap Market near Ganesh Chowk, Golghar, Gorakhpur, UP 273001 (+91 9415362280). Our Branch Office is at Siswa Bazar, Bijapur near Sugar Factory, Maharajganj, UP 273163.',
  },
  {
    question: 'Do you cover destination weddings outside Gorakhpur like Varanasi, Lucknow, or Padrauna?',
    answer:
      'Yes, our crew covers weddings across Padrauna, Kushinagar, Deoria, Khalilabad, Basti, Varanasi, Lucknow, Ayodhya, and destination venues across India. Outstation travel and accommodation are borne or reimbursed by the client separately.',
  },
];

export const FEATURED_FILMS = [
  {
    id: 'UdxhRtiEy8g',
    title: '2026 Gorakhpur Latest Pre-Wedding Film — Nauka Vihar 2.0',
    location: 'Nauka Vihar 2.0, Gorakhpur',
    description:
      '4K cinematic pre-wedding love story filmed at Nauka Vihar 2.0, Ramgarh Tal, Gorakhpur by R Sandeep Photography.',
  },
  {
    id: 'VJqBy_wZiEI',
    title: 'Ultra-Luxury Wedding Teaser & Highlight — Dicky + Geeta',
    location: 'Gorakhpur, Uttar Pradesh',
    description:
      'Candid wedding cinema and royal varmala highlight filmed and color-graded in Gorakhpur by R Sandeep.',
  },
  {
    id: 'xn1_rnwPODE',
    title: 'Latest Haldi & Wedding Highlight Film — Khalilabad',
    location: 'Khalilabad, Sant Kabir Nagar',
    description:
      'Vibrant haldi rituals and bridal moments captured in 4K near Gorakhpur by R Sandeep Photography.',
  },
  {
    id: 'E2cEnVJx-_c',
    title: 'Grand Wedding Film — Parth Resort Padrauna',
    location: 'Parth Resort, Padrauna (Kushinagar)',
    description:
      'Full destination resort wedding film and aerial drone cinematography in Padrauna, Kushinagar.',
  },
  {
    id: 'Jrbe2VRFr24',
    title: 'Maharajganj Engagement Cinema Highlight — Hotel Le Grand',
    location: 'Hotel Le Grand by Savvy, Siswa / Maharajganj',
    description:
      'Ring ceremony cinematic highlight filmed in Siswa Bazar, Maharajganj by R Sandeep Photography.',
  },
  {
    id: '4GYjG1hqFWU',
    title: 'Destination Ring Ceremony — Hotel Ramada Varanasi',
    location: 'Hotel Ramada, Varanasi',
    description:
      '4K engagement and destination celebration coverage in Varanasi by R Sandeep Photography crew.',
  },
  {
    id: 'R3nSsMxtzpQ',
    title: '25th Silver Jubilee Anniversary Teaser — Sarovar Portico Gorakhpur',
    location: 'Sarovar Portico (AD Mall), Gorakhpur',
    description:
      '25th wedding anniversary celebration film shot at Sarovar Portico, Golghar, Gorakhpur.',
  },
];

export const SEO_ROUTES = [
  {
    path: '/best-wedding-photographer-gorakhpur',
    label: 'Best Wedding Photographer in Gorakhpur',
    shortDesc: '4K Cinema, Candid & Traditional packages starting ₹51,000 in Golghar, Gorakhpur.',
  },
  {
    path: '/pre-wedding-shoot-gorakhpur',
    label: 'Pre-Wedding Shoot at Nauka Vihar Gorakhpur',
    shortDesc: 'Sunset lakeside cinema, drone shots & trailing gowns at Ramgarh Tal.',
  },
  {
    path: '/maternity-photoshoot-gorakhpur',
    label: 'Maternity Photoshoot in Gorakhpur (₹6,500)',
    shortDesc: 'Studio & outdoor maternity photography with designer gowns, edited photos & reels.',
  },
  {
    path: '/maharajganj-siswa-bazar-photographer',
    label: 'Best Photographer in Maharajganj & Siswa Bazar',
    shortDesc: 'Serving Siswa Bazar, Padrauna, Kushinagar & Deoria from our Bijapur branch.',
  },
];

export function buildLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'PhotographyStudio',
    '@id': `${SITE_URL}/#organization`,
    name: BUSINESS_INFO.name,
    alternateName: [
      'R Sandeep Photography Gorakhpur',
      'R Sandeep Photography - A Complete Wedding Solution',
      'Best Photographer in Gorakhpur - R Sandeep',
    ],
    description:
      'Top-rated luxury wedding photographer, candid cinematographer, pre-wedding film director, and maternity shoot studio in Golghar, Gorakhpur and Siswa Bazar, Maharajganj, Uttar Pradesh.',
    url: SITE_URL,
    image: [
      `${SITE_URL}/assets/images/founder/sandeep_camera_action.jpg`,
      `${SITE_URL}/assets/images/founder/sandeep_full_portrait.jpg`,
      `${SITE_URL}/assets/images/founder/sandeep_award_trophy.jpg`,
      `${SITE_URL}/assets/images/founder/sandeep_nikon_cinema.jpg`,
    ],
    logo: `${SITE_URL}/assets/images/logo.png`,
    telephone: [
      BUSINESS_INFO.primaryPhone,
      BUSINESS_INFO.secondaryPhone,
      BUSINESS_INFO.maharajganjPhone,
    ],
    email: BUSINESS_INFO.email,
    priceRange: BUSINESS_INFO.priceRange,
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, UPI, Bank Transfer',
    founder: {
      '@type': 'Person',
      name: BUSINESS_INFO.founder,
      jobTitle: 'Founder, Lead Cinematographer & Wedding Film Director',
      image: `${SITE_URL}/assets/images/founder/sandeep_full_portrait.jpg`,
      award: BUSINESS_INFO.awards,
      knowsAbout: [
        'Wedding Photography in Gorakhpur',
        'Candid Photography',
        '4K Wedding Cinematography',
        'Pre-Wedding Shoot at Nauka Vihar',
        'Maternity Photography',
        'Aerial Drone Videography',
      ],
    },
    award: BUSINESS_INFO.awards,
    knowsAbout: [
      'Wedding Photography',
      'Candid Wedding Photography',
      '4K Wedding Cinema',
      'Pre-Wedding Shoot',
      'Maternity Photoshoot',
      'Bridal Portraits',
      'Aerial Drone Videography',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS_INFO.headOffice.streetAddress,
      addressLocality: BUSINESS_INFO.headOffice.addressLocality,
      addressRegion: BUSINESS_INFO.headOffice.addressRegion,
      postalCode: BUSINESS_INFO.headOffice.postalCode,
      addressCountry: BUSINESS_INFO.headOffice.addressCountry,
    },
    location: [
      {
        '@type': 'Place',
        name: BUSINESS_INFO.headOffice.name,
        hasMap: BUSINESS_INFO.headOffice.mapsUrl,
        address: {
          '@type': 'PostalAddress',
          streetAddress: BUSINESS_INFO.headOffice.streetAddress,
          addressLocality: BUSINESS_INFO.headOffice.addressLocality,
          addressRegion: BUSINESS_INFO.headOffice.addressRegion,
          postalCode: BUSINESS_INFO.headOffice.postalCode,
          addressCountry: BUSINESS_INFO.headOffice.addressCountry,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: BUSINESS_INFO.headOffice.latitude,
          longitude: BUSINESS_INFO.headOffice.longitude,
        },
      },
      {
        '@type': 'Place',
        name: BUSINESS_INFO.branchOffice.name,
        hasMap: BUSINESS_INFO.branchOffice.mapsUrl,
        address: {
          '@type': 'PostalAddress',
          streetAddress: BUSINESS_INFO.branchOffice.streetAddress,
          addressLocality: BUSINESS_INFO.branchOffice.addressLocality,
          addressRegion: BUSINESS_INFO.branchOffice.addressRegion,
          postalCode: BUSINESS_INFO.branchOffice.postalCode,
          addressCountry: BUSINESS_INFO.branchOffice.addressCountry,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: BUSINESS_INFO.branchOffice.latitude,
          longitude: BUSINESS_INFO.branchOffice.longitude,
        },
      },
    ],
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS_INFO.headOffice.latitude,
      longitude: BUSINESS_INFO.headOffice.longitude,
    },
    hasMap: BUSINESS_INFO.headOffice.mapsUrl,
    areaServed: BUSINESS_INFO.purvanchalCities.map((city) => ({
      '@type': 'City',
      name: city,
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Wedding, Pre-Wedding & Maternity Photography Packages in Gorakhpur',
      itemListElement: [
        {
          '@type': 'Offer',
          name: 'Silver Traditional Wedding Package',
          description:
            'Only Traditional Photography & Videography with Sheet Standard Album, 1 Complete Rasham Edited Video, 1 Pen Drive, 1 Traditional Highlight & 1 Family Photo Frame.',
          price: '51000',
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: `${SITE_URL}/#pricing`,
        },
        {
          '@type': 'Offer',
          name: 'Gold Candid or Cinematic Wedding Package',
          description:
            'Candid or Cinematic photography with album as per choice plus Sheet Standard Album, 1 Complete Rasham Edited Video, 1 Pen Drive, 1 Traditional Highlight & 1 Family Photo Frame.',
          price: '91000',
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: `${SITE_URL}/#pricing`,
        },
        {
          '@type': 'Offer',
          name: 'Diamond Royal Cinema Wedding Package',
          description:
            'Full Cinematic & Candid photography with Canvera Album + Premium Handcrafted Album, Aerial Drone, Reels, Teaser, 4K Highlight, Complete Rasham Video, Pen Drive & Family Photo Frame.',
          price: '120000',
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: `${SITE_URL}/#pricing`,
        },
        {
          '@type': 'Offer',
          name: 'Maternity Shoot Special Package in Gorakhpur',
          description:
            'Candid & cinematic baby bump session including studio designer gown & props, edited master photos, and trending Instagram reels.',
          price: '6500',
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: `${SITE_URL}/maternity-photoshoot-gorakhpur`,
        },
      ],
    },
    sameAs: [BUSINESS_INFO.instagram, BUSINESS_INFO.youtube],
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: 'R Sandeep Photography — Best Photographer in Gorakhpur',
    description:
      'Best wedding, candid, pre-wedding, and maternity photographer in Gorakhpur & Maharajganj, Uttar Pradesh.',
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    inLanguage: 'en-IN',
  };
}

export function buildFaqSchema(faqs: FaqEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildVideoListSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'R Sandeep Photography 4K Wedding & Pre-Wedding Cinema Films in Gorakhpur',
    itemListElement: FEATURED_FILMS.map((video, idx) => ({
      '@type': 'VideoObject',
      position: idx + 1,
      name: video.title,
      description: video.description,
      thumbnailUrl: `https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`,
      embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
      contentUrl: `https://www.youtube.com/watch?v=${video.id}`,
      uploadDate: '2026-11-01T00:00:00+05:30',
      publisher: {
        '@type': 'Organization',
        name: BUSINESS_INFO.name,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/assets/images/founder/sandeep_camera_action.jpg`,
        },
      },
    })),
  };
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: BUSINESS_INFO.name,
      images: [
        {
          url: '/assets/images/founder/sandeep_camera_action.jpg',
          width: 1200,
          height: 630,
          alt: `${BUSINESS_INFO.name} — Best Photographer in Gorakhpur`,
        },
      ],
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/assets/images/founder/sandeep_camera_action.jpg'],
    },
  };
}
