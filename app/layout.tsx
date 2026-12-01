import type { Metadata } from 'next';
import { Cinzel, Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import {
  SITE_URL,
  BUSINESS_INFO,
  buildLocalBusinessSchema,
  buildWebSiteSchema,
  buildVideoListSchema,
} from '@/lib/seo';

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Best Photographer in Gorakhpur | R Sandeep Photography — Luxury Wedding & Candid Studio',
    template: '%s | R Sandeep Photography',
  },
  description:
    'Looking for the best photographer in Gorakhpur? R Sandeep Photography in Golghar delivers 4K wedding cinema, candid bridal photography, Nauka Vihar pre-wedding shoots, and ₹6,500 maternity shoots with gowns & reels across Gorakhpur, Maharajganj, Siswa Bazar & Purvanchal.',
  keywords: [
    'Best Photographer in Gorakhpur',
    'Best Wedding Photographer in Gorakhpur',
    'Top Photographer in Gorakhpur',
    'R Sandeep Photography Gorakhpur',
    'Candid Photographer in Gorakhpur',
    'Wedding Videography Gorakhpur',
    'Photographer in Golghar Gorakhpur',
    'Pre Wedding Shoot Nauka Vihar Gorakhpur',
    'Pre Wedding Photographer Gorakhpur',
    'Maternity Photoshoot in Gorakhpur',
    'Best Photographer Near Me Gorakhpur',
    'Wedding Photography Price Gorakhpur',
    'Best Photographer in Maharajganj',
    'Photographer in Siswa Bazar',
    'Wedding Photographer Kushinagar Padrauna',
    'Drone Wedding Cinematography Gorakhpur',
    'Bridal Portrait Photographer Gorakhpur',
  ],
  authors: [{ name: 'R Sandeep', url: SITE_URL }],
  creator: 'R Sandeep Photography',
  publisher: 'R Sandeep Photography',
  category: 'Wedding Photography & Cinematography',
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Best Photographer in Gorakhpur | R Sandeep Photography — 4K Wedding Cinema',
    description:
      'State Awardee R Sandeep Photography (Golghar, Gorakhpur & Siswa Bazar). Luxury 4K wedding films, candid photography, Nauka Vihar pre-weddings & ₹6,500 maternity shoots.',
    url: SITE_URL,
    siteName: BUSINESS_INFO.name,
    images: [
      {
        url: '/assets/images/founder/sandeep_camera_action.jpg',
        width: 1200,
        height: 630,
        alt: 'R Sandeep — Best Wedding Photographer and Cinematographer in Gorakhpur',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Photographer in Gorakhpur | R Sandeep Photography',
    description:
      'Award-winning 4K wedding cinema, candid portraits, Nauka Vihar pre-weddings & maternity shoots in Gorakhpur.',
    images: ['/assets/images/founder/sandeep_camera_action.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
      }
    : undefined,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const localBusinessJsonLd = buildLocalBusinessSchema();
  const websiteJsonLd = buildWebSiteSchema();
  const videoListJsonLd = buildVideoListSchema();

  return (
    <html lang="en-IN" className="scroll-smooth">
      <head>
        {/* Geo & Local Search Meta Tags for Gorakhpur & Purvanchal */}
        <meta name="geo.region" content="IN-UP" />
        <meta name="geo.placename" content="Gorakhpur, Golghar, Maharajganj, Siswa Bazar, Uttar Pradesh" />
        <meta name="geo.position" content="26.7606;83.3732" />
        <meta name="ICBM" content="26.7606, 83.3732" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="AI Knowledge Profile" />

        {/* Structured JSON-LD Schema for Google Local Search, Rich Snippets & AI Engines */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([localBusinessJsonLd, websiteJsonLd, videoListJsonLd]),
          }}
        />
      </head>
      <body
        className={`${cinzel.variable} ${cormorant.variable} ${jakarta.variable} bg-brand-charcoal text-brand-ivory font-sans antialiased selection:bg-brand-gold selection:text-brand-charcoal overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
