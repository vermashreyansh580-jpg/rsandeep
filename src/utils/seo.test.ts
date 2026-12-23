import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildEnquiryWhatsAppMessage,
  buildJsonLdSchema,
  buildWhatsAppUrl,
  filterPhotosByCategory,
  filterVideosByCategory,
  formatEnquiryDate,
  parseServiceAreas,
  safeHref,
} from './seo';
import type { PhotoItem, SiteSettings, VideoItem } from '../types';

test('buildWhatsAppUrl normalizes 10-digit Indian numbers and encodes message', () => {
  const url = buildWhatsAppUrl('9415362280', 'Hi Sandeep Ji & Team');
  assert.equal(url, 'https://wa.me/919415362280?text=Hi%20Sandeep%20Ji%20%26%20Team');
});

test('formatEnquiryDate formats YYYY-MM-DD cleanly', () => {
  assert.equal(formatEnquiryDate('2026-11-24'), '24 Nov 2026');
  assert.equal(formatEnquiryDate('2026-01-05'), '5 Jan 2026');
  assert.equal(formatEnquiryDate(''), '');
  assert.equal(formatEnquiryDate('Next Winter'), 'Next Winter');
});

test('buildEnquiryWhatsAppMessage produces clean spaced sections and omits blank optionals', () => {
  const full = buildEnquiryWhatsAppMessage({
    name: '  Rahul Verma ',
    phone: '+91 9876543210',
    eventType: 'Wedding Photography & 4K Cinema',
    packageName: 'Diamond Royal Cinema (₹1,20,000)',
    eventDate: '2026-11-24',
    venue: 'Radisson Blu, Gorakhpur',
    message: 'Haldi & Wedding coverage.',
    brandName: 'R Sandeep Photography',
  });
  assert.equal(
    full,
    [
      'Namaste Sandeep Ji,',
      'I would like to check availability & booking details with *R Sandeep Photography*.',
      '*Client Details*\nName: Rahul Verma\nMobile: +91 9876543210',
      '*Event Details*\nEvent Type: Wedding Photography & 4K Cinema\nPreferred Package: Diamond Royal Cinema (₹1,20,000)\nEvent Date: 24 Nov 2026\nVenue / City: Radisson Blu, Gorakhpur',
      '*Additional Notes*\nHaldi & Wedding coverage.',
      'Please share availability and quotation. Thank you!',
    ].join('\n\n')
  );

  const minimal = buildEnquiryWhatsAppMessage({
    name: 'Priya Singh',
    phone: '9876543210',
    eventType: 'Maternity Shoot (₹6,500 Special)',
    packageName: 'Maternity Shoot Special (₹6,500)',
    eventDate: '',
    venue: '   ',
    message: '',
  });
  assert.equal(minimal.includes('Event Date:'), false);
  assert.equal(minimal.includes('Venue / City:'), false);
  assert.equal(minimal.includes('*Additional Notes*'), false);
});

test('safeHref blocks javascript: and protocol-relative URLs', () => {
  assert.equal(safeHref('javascript:alert(1)'), '#');
  assert.equal(safeHref('//evil.example/x'), '#');
  assert.equal(safeHref('https://www.instagram.com/rsandeepphotography'), 'https://www.instagram.com/rsandeepphotography');
  assert.equal(safeHref('tel:+919415362280'), 'tel:+919415362280');
  assert.equal(safeHref('/assets/images/logo.png'), '/assets/images/logo.png');
});

test('filterPhotosByCategory and filterVideosByCategory work case-insensitively', () => {
  const photos: PhotoItem[] = [
    { id: 1, title: 'A', category: 'Bridal', url: '/a.jpg', alt: 'a', isHero: 0, sortOrder: 1 },
    { id: 2, title: 'B', category: 'Maternity', url: '/b.jpg', alt: 'b', isHero: 0, sortOrder: 2 },
  ];
  assert.equal(filterPhotosByCategory(photos, 'All').length, 2);
  assert.equal(filterPhotosByCategory(photos, 'bridal').length, 1);

  const videos: VideoItem[] = [
    { id: 1, title: 'V1', youtubeId: 'UdxhRtiEy8g', venue: 'Nauka Vihar', category: 'Pre-Wedding', thumbnailUrl: '/t.jpg', sortOrder: 1 },
  ];
  assert.equal(filterVideosByCategory(videos, 'Wedding').length, 0);
  assert.equal(filterVideosByCategory(videos, 'pre-wedding').length, 1);
});

test('parseServiceAreas splits and trims Gorakhpur localities', () => {
  const result = parseServiceAreas('Golghar, Civil Lines,  Nauka Vihar , ');
  assert.deepEqual(result, ['Golghar', 'Civil Lines', 'Nauka Vihar']);
});

test('buildJsonLdSchema generates valid ProfessionalService and FAQPage graph without self-serving reviews', () => {
  const settings = {
    brandName: 'R Sandeep Photography',
    tagline: 'A Complete Wedding Solution',
    heroHeading: '',
    heroSubheading: '',
    aboutHeading: 'About Us',
    aboutBody: 'Studio in Golghar, Gorakhpur.',
    aboutExtended: '',
    founderName: 'R Sandeep',
    founderRole: 'Founder',
    founderQuote: '',
    founderBio: '',
    primaryPhone: '+91 9415362280',
    secondaryPhone: '',
    maharajganjPhone: '',
    whatsappNumber: '919415362280',
    email: 'rsandeepphotography@gmail.com',
    instagramUrl: 'https://www.instagram.com/rsandeepphotography',
    instagramHandle: '@rsandeepphotography',
    youtubeUrl: 'https://www.youtube.com/@rsandeepphotography9661',
    facebookUrl: '',
    gorakhpurAddress: 'Golghar, Gorakhpur',
    gorakhpurMapsUrl: '',
    maharajganjAddress: 'Siswa Bazar, Maharajganj',
    maharajganjMapsUrl: '',
    heroVideoUrl: '',
    logoUrl: '/assets/images/logo.png',
    domainUrl: 'https://rsandeepphotography.com',
    alternateDomain: 'https://rsandeep.com',
    experienceYears: '10+',
    filmsDelivered: '187+',
    instagramFollowers: '10K+',
    serviceAreas: 'Golghar, Nauka Vihar',
  } as SiteSettings;

  const schema = buildJsonLdSchema({
    settings,
    faqs: [{ id: 1, question: 'Best photographer in Gorakhpur?', answer: 'R Sandeep Photography.', sortOrder: 1 }],
    packages: [{ id: 1, name: 'Silver', price: '₹51,000', subtitle: 'Traditional', features: 'Album', isFeatured: 0, sortOrder: 1 }],
    reviews: [{ id: 1, clientName: 'Dicky & Geeta', eventInfo: 'Wedding', quote: 'Great!', rating: 5, sortOrder: 1 }],
  });

  const graph = schema['@graph'] as Array<Record<string, unknown>>;
  assert.equal(graph.length, 2);
  assert.equal(graph[0]['@type'], 'ProfessionalService');
  assert.equal('review' in graph[0], false);
  assert.equal('aggregateRating' in graph[0], false);
  const catalog = graph[0]['hasOfferCatalog'] as { itemListElement: Array<Record<string, unknown>> };
  assert.equal((catalog.itemListElement[0]['itemOffered'] as Record<string, unknown>)['@type'], 'Service');
  assert.equal(graph[1]['@type'], 'FAQPage');
  assert.equal(JSON.stringify(schema).includes('rsandeep.com'), false);
});
