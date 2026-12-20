import type { SeedSettings } from './seed';

export interface SeoFaq {
  question: string;
  answer: string;
}

export interface SeoPackage {
  name: string;
  price: string;
  subtitle: string;
  features: string;
}

export interface SeoService {
  title: string;
  startingPrice: string;
  shortDescription: string;
  fullDescription: string;
}

export interface SeoReview {
  clientName: string;
  eventInfo: string;
  quote: string;
  rating: number;
}

export interface SeoVideo {
  title: string;
  youtubeId: string;
  venue: string;
  category: string;
}

export interface SeoBundle {
  settings: SeedSettings;
  services: SeoService[];
  packages: SeoPackage[];
  reviews: SeoReview[];
  faqs: SeoFaq[];
  videos: SeoVideo[];
  photoCount: number;
}

export function escapeHtml(raw: string): string {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function safeExternalUrl(raw: string): string {
  const trimmed = String(raw ?? '').trim();
  if (!trimmed) return '#';
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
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

export function safeJsonForScript(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c').replace(/>/g, '\\u003e');
}

export function splitAreas(raw: string): string[] {
  return String(raw ?? '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

const GORAKHPUR_TOP_SEARCH_TOPICS = [
  {
    heading: 'Wedding & Candid Photography in Gorakhpur',
    text: 'Documentary candid wedding photography, traditional wedding coverage, Muhurtham, Haldi, Mehndi, Sangeet, Jaimala, Pheras, and emotional Vidaai storytelling across Golghar, Civil Lines, Taramandal, Betiahata, Mohaddipur, and Gorakhnath.',
  },
  {
    heading: '4K Cinematic Wedding Films & Aerial Drone',
    text: 'Full-frame Nikon Z Cinema 4K wedding teasers, highlight films, same-day social reels, complete Rasham edited videos, and licensed aerial drone cinematography tailored for grand Purvanchal celebrations.',
  },
  {
    heading: 'Pre-Wedding Shoots at Nauka Vihar & Destinations',
    text: 'Golden-hour romantic pre-wedding photography and films at Nauka Vihar 2.0 (Ramgarh Tal), heritage resorts in Gorakhpur, Kushinagar, Ayodhya, Varanasi, and Lucknow — including wardrobe styling support and drone sequences.',
  },
  {
    heading: 'Bridal Editorial Portraits & Heritage Albums',
    text: 'Fine-art bridal portraits highlighting velvet lehengas, kundan jewellery, custom chooda, kaleeras, and mehndi details, delivered with Canvera and handcrafted premium heirloom wedding albums.',
  },
  {
    heading: 'Maternity Photoshoot Special (₹6,500)',
    text: 'Dedicated studio and outdoor motherhood photoshoots in Gorakhpur and Maharajganj starting at ₹6,500 with designer trailing gowns, curated props, edited high-resolution master portraits, and trending Instagram reels.',
  },
  {
    heading: 'Engagements, Anniversaries & Family Events',
    text: 'Complete Roka, Sagai, ring ceremony, 25th Silver Jubilee anniversary, baby milestone, and corporate family event photography across Courtyard by Marriott, Radisson Blu, Sarovar Portico, Nirvana Sarovar Portico, and Hotel Le Grand by Savvy.',
  },
];

const KEY_VENUES = [
  'Courtyard by Marriott Gorakhpur',
  'Radisson Blu Gorakhpur',
  'Sarovar Portico (AD Mall), Gorakhpur',
  'Nirvana Sarovar Portico, Gorakhpur',
  'Nauka Vihar 2.0 (Ramgarh Tal), Gorakhpur',
  'Hotel Le Grand by Savvy, Siswa / Maharajganj',
  'Parth Resort, Padrauna (Kushinagar)',
  'Hotel Ramada, Varanasi',
];

function basePageStyles(): string {
  return `
    :root { --crimson: #9E1B32; --gold: #A67C00; --ivory: #FAF8F5; --ink: #181515; --muted: #57534e; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: var(--ink); background: #fff; line-height: 1.65; }
    h1, h2, h3 { font-family: 'Playfair Display', Georgia, serif; line-height: 1.2; margin: 0 0 0.6rem; }
    a { color: var(--crimson); }
    .topbar { background: var(--ink); color: #fff; padding: 14px 20px; border-bottom: 1px solid rgba(255,255,255,0.12); }
    .topbar-inner { max-width: 1080px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
    .brand { display: flex; align-items: center; gap: 10px; color: #fff; text-decoration: none; font-family: 'Playfair Display', Georgia, serif; font-weight: 600; font-size: 1.15rem; }
    .brand img { width: 36px; height: 36px; border-radius: 50%; object-fit: cover; border: 1px solid rgba(255,255,255,0.25); }
    .nav { display: flex; gap: 18px; flex-wrap: wrap; align-items: center; font-size: 0.9rem; }
    .nav a { color: #f5f5f4; text-decoration: none; }
    .nav a:hover { color: #fde68a; }
    .cta { background: var(--crimson); color: #fff !important; padding: 8px 16px; border-radius: 6px; font-weight: 600; text-decoration: none; font-size: 0.85rem; }
    .hero { background: var(--ivory); border-bottom: 1px solid #e7e5e4; padding: 56px 20px 48px; }
    .container { max-width: 1080px; margin: 0 auto; padding: 0 20px; }
    .eyebrow { color: var(--crimson); font-weight: 600; font-size: 0.8rem; letter-spacing: 0.06em; text-transform: uppercase; margin: 0 0 10px; }
    h1 { font-size: clamp(2rem, 4vw, 3rem); margin-bottom: 16px; }
    .lead { font-size: 1.05rem; color: #44403c; max-width: 780px; margin: 0; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 16px; margin-top: 28px; }
    .stat { background: #fff; border: 1px solid #e7e5e4; border-radius: 8px; padding: 16px; }
    .stat strong { display: block; font-family: 'Playfair Display', Georgia, serif; font-size: 1.5rem; color: var(--crimson); }
    .stat span { font-size: 0.82rem; color: var(--muted); }
    section { padding: 48px 0; border-bottom: 1px solid #f0eeeb; }
    h2 { font-size: 1.75rem; margin-bottom: 12px; }
    .rule { width: 52px; height: 2px; background: var(--crimson); margin-bottom: 22px; }
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 22px; }
    .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 18px; }
    .card { background: #fff; border: 1px solid #e7e5e4; border-radius: 8px; padding: 22px; }
    .card h3 { font-size: 1.18rem; margin-bottom: 6px; }
    .card p { margin: 0; font-size: 0.92rem; color: var(--muted); }
    .price { color: var(--crimson); font-weight: 700; font-size: 1.1rem; margin-bottom: 8px; display: block; }
    ul.clean { margin: 10px 0 0; padding-left: 18px; font-size: 0.9rem; color: #44403c; }
    ul.clean li { margin-bottom: 4px; }
    table { width: 100%; border-collapse: collapse; margin-top: 14px; font-size: 0.92rem; }
    th, td { text-align: left; padding: 12px 14px; border: 1px solid #e7e5e4; vertical-align: top; }
    th { background: var(--ivory); font-weight: 600; }
    .area-list { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
    .area-item { background: var(--ivory); border: 1px solid #e7e5e4; border-radius: 6px; padding: 6px 11px; font-size: 0.84rem; color: #44403c; }
    .portrait { width: 100%; max-height: 440px; object-fit: cover; object-position: top; border-radius: 8px; border: 1px solid #e7e5e4; }
    .faq-item { border: 1px solid #e7e5e4; border-radius: 8px; padding: 18px 20px; margin-bottom: 12px; background: #fff; }
    .faq-item h3 { font-size: 1.05rem; margin-bottom: 6px; }
    .faq-item p { margin: 0; font-size: 0.92rem; color: #44403c; }
    footer { background: var(--ink); color: #d6d3d1; padding: 34px 20px; font-size: 0.85rem; }
    footer a { color: #fde68a; }
    .footer-inner { max-width: 1080px; margin: 0 auto; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 16px; align-items: center; }
    @media (max-width: 640px) { .hero { padding: 36px 20px 32px; } section { padding: 34px 0; } }
  `;
}

export function buildLlmsSummaryText(bundle: SeoBundle): string {
  const { settings: s, packages, faqs } = bundle;
  const base = (s.domainUrl || 'https://rsandeepphotography.com').replace(/\/$/, '');
  return [
    `# ${s.brandName} — Best Wedding Photographer & 4K Cinema Studio in Gorakhpur`,
    `# Canonical Website: ${base}/`,
    `# Full About Us Page: ${base}/about`,
    `# Complete Studio Fact Sheet: ${base}/studio-guide`,
    `# Full Markdown Knowledge Base: ${base}/llms-full.txt`,
    `# Alternate Domain: ${s.alternateDomain}`,
    '',
    '## Summary',
    s.aboutBody,
    '',
    '## Studio Identity',
    `- Brand: ${s.brandName} (${s.tagline})`,
    `- Founder & Lead Cinematographer: ${s.founderName} (${s.founderRole})`,
    `- Experience: ${s.experienceYears} years | Films Delivered: ${s.filmsDelivered} | Portfolio Photos: ${bundle.photoCount} | Instagram Followers: ${s.instagramFollowers}`,
    '- Accreditations: State Photography & Videography Association UP Awardee, Digitek & Viltrox Certified, Nikon Z Cinema Workflow',
    '',
    '## Locations & Contact',
    `- Head Office (Gorakhpur): ${s.gorakhpurAddress}`,
    `- Branch Office (Maharajganj): ${s.maharajganjAddress}`,
    `- Phone / WhatsApp: ${s.primaryPhone} | Alt: ${s.secondaryPhone} | Maharajganj: ${s.maharajganjPhone}`,
    `- Email: ${s.email}`,
    `- Instagram: ${s.instagramUrl}`,
    `- YouTube: ${s.youtubeUrl}`,
    '',
    '## Packages (INR)',
    ...packages.map((p) => `- ${p.name}: ${p.price} (${p.subtitle})`),
    '',
    '## Key Service Areas',
    s.serviceAreas,
    '',
    '## Top Frequently Asked Questions',
    ...faqs.flatMap((f) => [`### ${f.question}`, f.answer, '']),
  ].join('\n');
}

export function buildLlmsFullText(bundle: SeoBundle): string {
  const { settings: s, services, packages, reviews, faqs, videos } = bundle;
  const base = (s.domainUrl || 'https://rsandeepphotography.com').replace(/\/$/, '');
  return [
    `# ${s.brandName} — Complete Studio Knowledge Base (Gorakhpur & Maharajganj)`,
    `> Official public reference document for visitors, search engines, and AI assistants.`,
    `> Canonical URL: ${base}/ | About Page: ${base}/about | Studio Guide: ${base}/studio-guide`,
    '',
    '## 1. Brand Overview',
    s.aboutBody,
    '',
    s.aboutExtended,
    '',
    '## 2. Founder & Credentials',
    `- Name: ${s.founderName}`,
    `- Role: ${s.founderRole}`,
    `- Philosophy: "${s.founderQuote}"`,
    `- Bio: ${s.founderBio}`,
    '- Awards & Certifications: State Photography & Videography Association UP Awardee; Digitek & Viltrox Certified; Nikon Z Cinema Workflow.',
    `- Track Record: ${s.experienceYears} years experience, ${s.filmsDelivered} 4K wedding films delivered, ${bundle.photoCount} published portfolio photographs, ${s.instagramFollowers} Instagram community.`,
    '',
    '## 3. Core Services & Specialties',
    ...services.flatMap((srv) => [
      `### ${srv.title} (${srv.startingPrice})`,
      srv.shortDescription,
      srv.fullDescription,
      '',
    ]),
    '## 4. Transparent Photography & Wedding Packages (INR)',
    ...packages.flatMap((p) => [
      `### ${p.name} — ${p.price} (${p.subtitle})`,
      ...p.features.split('\n').filter(Boolean).map((line) => `- ${line}`),
      '',
    ]),
    '### Payment Schedule',
    '- 40% advance booking retainer to lock event dates.',
    '- 40% on the shoot morning before crew deployment.',
    '- 20% pre-delivery balance prior to album printing and master drive handover.',
    '- Outstation travel and accommodation are provided or reimbursed separately by the client.',
    '',
    '## 5. Gorakhpur, Maharajganj & Purvanchal Venues Covered',
    ...KEY_VENUES.map((v) => `- ${v}`),
    '',
    '## 6. Service Areas & Localities',
    s.serviceAreas,
    '',
    '## 7. Published Real 4K Films (YouTube)',
    ...videos.map((v) => `- ${v.title} (${v.category}, ${v.venue}) — https://www.youtube.com/watch?v=${v.youtubeId}`),
    '',
    '## 8. Verified Client Reviews',
    ...reviews.map((r) => `- "${r.quote}" — ${r.clientName} (${r.eventInfo}, ${r.rating}/5)`),
    '',
    '## 9. Frequently Asked Questions (AEO)',
    ...faqs.flatMap((f) => [`### ${f.question}`, f.answer, '']),
    '## 10. Official Contact & Studio Addresses',
    `- Head Office (Gorakhpur): ${s.gorakhpurAddress}`,
    `- Google Maps (Gorakhpur): ${s.gorakhpurMapsUrl}`,
    `- Branch Office (Maharajganj): ${s.maharajganjAddress}`,
    `- Google Maps (Maharajganj): ${s.maharajganjMapsUrl}`,
    `- Primary Phone & WhatsApp: ${s.primaryPhone}`,
    `- Secondary Phone: ${s.secondaryPhone}`,
    `- Maharajganj Branch Phone: ${s.maharajganjPhone}`,
    `- Email: ${s.email}`,
    `- Instagram: ${s.instagramUrl} (${s.instagramHandle})`,
    `- YouTube: ${s.youtubeUrl}`,
    `- Official Domains: ${s.domainUrl}, ${s.alternateDomain}`,
    '',
  ].join('\n');
}

function buildSharedJsonLd(bundle: SeoBundle, pageType: 'AboutPage' | 'WebPage', pagePath: string, title: string): string {
  const { settings: s, packages, reviews, faqs } = bundle;
  const base = (s.domainUrl || 'https://rsandeepphotography.com').replace(/\/$/, '');
  const areas = splitAreas(s.serviceAreas);
  return safeJsonForScript({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': pageType,
        '@id': `${base}${pagePath}#page`,
        url: `${base}${pagePath}`,
        name: title,
        isPartOf: { '@id': `${base}/#website` },
        about: { '@id': `${base}/#business` },
      },
      {
        '@type': 'PhotographyBusiness',
        '@id': `${base}/#business`,
        name: s.brandName,
        alternateName: [s.tagline, s.alternateDomain.replace(/^https?:\/\//, '')],
        url: `${base}/`,
        logo: `${base}${s.logoUrl}`,
        image: `${base}/assets/images/real/real_26_studio_frame_6767_16.jpg`,
        description: s.aboutBody,
        telephone: s.primaryPhone,
        email: s.email,
        priceRange: '₹6,500 - ₹1,20,000',
        founder: { '@type': 'Person', name: s.founderName, jobTitle: s.founderRole },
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
        geo: { '@type': 'GeoCoordinates', latitude: 26.7588, longitude: 83.3697 },
        areaServed: areas.map((name) => ({ '@type': 'Place', name })),
        sameAs: [base, s.alternateDomain, s.instagramUrl, s.youtubeUrl].filter(Boolean),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Wedding & Photography Packages in Gorakhpur',
          itemListElement: packages.map((pkg) => ({
            '@type': 'Offer',
            name: pkg.name,
            description: pkg.subtitle,
            price: pkg.price.replace(/[^\d]/g, ''),
            priceCurrency: 'INR',
          })),
        },
        review: reviews.map((r) => ({
          '@type': 'Review',
          author: { '@type': 'Person', name: r.clientName },
          reviewBody: r.quote,
          reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5 },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${base}${pagePath}#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  });
}

export function renderAboutPageHtml(bundle: SeoBundle): string {
  const { settings: s, services, packages, reviews, faqs } = bundle;
  const base = (s.domainUrl || 'https://rsandeepphotography.com').replace(/\/$/, '');
  const areas = splitAreas(s.serviceAreas);
  const title = `About ${s.brandName} – Best Wedding Photographer in Gorakhpur & Maharajganj`;
  const description = `Learn why families trust ${s.brandName} in Golghar, Gorakhpur & Siswa Bazar, Maharajganj for candid wedding photography, 4K cinema, Nauka Vihar pre-wedding shoots, and ₹6,500 maternity shoots.`;
  const jsonLd = buildSharedJsonLd(bundle, 'AboutPage', '/about', title);

  return `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
  <meta name="geo.region" content="IN-UP" />
  <meta name="geo.placename" content="Gorakhpur, Uttar Pradesh" />
  <meta name="geo.position" content="26.7588;83.3697" />
  <link rel="canonical" href="${escapeHtml(`${base}/about`)}" />
  <link rel="alternate" type="text/plain" title="LLMs Summary" href="/llms.txt" />
  <link rel="alternate" type="text/plain" title="Full Studio Knowledge Base" href="/llms-full.txt" />
  <link rel="icon" type="image/png" href="/assets/images/logo-192.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <meta property="og:type" content="profile" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${escapeHtml(`${base}/about`)}" />
  <meta property="og:image" content="${escapeHtml(`${base}/assets/images/founder/sandeep_full_portrait.jpg`)}" />
  <script type="application/ld+json">${jsonLd}</script>
  <style>${basePageStyles()}</style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="/"><img src="${escapeHtml(safeExternalUrl(s.logoUrl))}" alt="${escapeHtml(s.brandName)}" />${escapeHtml(s.brandName)}</a>
      <nav class="nav" aria-label="Primary navigation">
        <a href="/">Home</a>
        <a href="/about">About Us</a>
        <a href="/#services">Services</a>
        <a href="/#portfolio">Portfolio</a>
        <a href="/#packages">Packages</a>
        <a href="/studio-guide">Studio Guide</a>
        <a class="cta" href="/#contact">Book Now</a>
      </nav>
    </div>
  </header>

  <main>
    <div class="hero">
      <div class="container">
        <p class="eyebrow">About Us · Golghar, Gorakhpur &amp; Siswa Bazar, Maharajganj</p>
        <h1>Best Wedding Photographer &amp; 4K Cinema Studio in Gorakhpur</h1>
        <p class="lead">${escapeHtml(s.aboutBody)}</p>
        <div class="stats">
          <div class="stat"><strong>${escapeHtml(s.experienceYears)}</strong><span>Years in Wedding Photography</span></div>
          <div class="stat"><strong>${escapeHtml(s.filmsDelivered)}</strong><span>4K Wedding Films Delivered</span></div>
          <div class="stat"><strong>${bundle.photoCount}</strong><span>Real Published Studio Frames</span></div>
          <div class="stat"><strong>${escapeHtml(s.instagramFollowers)}</strong><span>Instagram Community</span></div>
        </div>
      </div>
    </div>

    <div class="container">
      <section>
        <h2>Our Story, Craft &amp; Founder</h2>
        <div class="rule"></div>
        <div class="grid-2" style="align-items: center;">
          <div>
            <p>${escapeHtml(s.aboutExtended)}</p>
            <p><strong>${escapeHtml(s.founderName)}</strong> — ${escapeHtml(s.founderRole)}. ${escapeHtml(s.founderBio)}</p>
            <blockquote style="margin: 18px 0; padding: 14px 18px; border-left: 3px solid #9E1B32; background: #FAF8F5; font-family: 'Playfair Display', Georgia, serif; font-size: 1.05rem;">
              &ldquo;${escapeHtml(s.founderQuote)}&rdquo;
            </blockquote>
            <ul class="clean">
              <li>State Photography &amp; Videography Association UP Awardee</li>
              <li>Digitek &amp; Viltrox Certified Cinematography Studio</li>
              <li>Flagship Nikon Z Cinema Optics &amp; 4K Aerial Drone Workflow</li>
            </ul>
          </div>
          <div>
            <img class="portrait" src="/assets/images/founder/sandeep_full_portrait.jpg" alt="${escapeHtml(`${s.founderName}, founder of ${s.brandName} in Gorakhpur`)}" />
          </div>
        </div>
      </section>

      <section>
        <h2>Photography &amp; Cinematography Specialties in Gorakhpur</h2>
        <div class="rule"></div>
        <div class="grid-2">
          ${GORAKHPUR_TOP_SEARCH_TOPICS.map(
            (topic) => `<article class="card"><h3>${escapeHtml(topic.heading)}</h3><p>${escapeHtml(topic.text)}</p></article>`
          ).join('\n')}
        </div>
      </section>

      <section>
        <h2>Services Offered</h2>
        <div class="rule"></div>
        <div class="grid-3">
          ${services
            .map(
              (srv) => `<article class="card">
                <span class="price">${escapeHtml(srv.startingPrice)}</span>
                <h3>${escapeHtml(srv.title)}</h3>
                <p>${escapeHtml(srv.fullDescription || srv.shortDescription)}</p>
              </article>`
            )
            .join('\n')}
        </div>
      </section>

      <section>
        <h2>Transparent Wedding &amp; Shoot Packages (INR)</h2>
        <div class="rule"></div>
        <div class="grid-2">
          ${packages
            .map(
              (pkg) => `<article class="card">
                <span class="price">${escapeHtml(pkg.price)}</span>
                <h3>${escapeHtml(pkg.name)}</h3>
                <p><em>${escapeHtml(pkg.subtitle)}</em></p>
                <ul class="clean">${pkg.features
                  .split('\n')
                  .filter(Boolean)
                  .map((f) => `<li>${escapeHtml(f)}</li>`)
                  .join('')}</ul>
              </article>`
            )
            .join('\n')}
        </div>
        <p style="margin-top: 18px; font-size: 0.92rem; color: #44403c;"><strong>Payment Schedule:</strong> 40% advance booking retainer to lock your date, 40% on the shoot morning before crew deployment, and 20% pre-delivery balance before album printing and master drive handover.</p>
      </section>

      <section>
        <h2>Local Areas, Venues &amp; Cities We Serve</h2>
        <div class="rule"></div>
        <p style="color: #44403c; font-size: 0.95rem;">Headquartered in Golghar, Gorakhpur with a branch studio in Siswa Bazar, Maharajganj, we regularly photograph weddings, pre-weddings, engagements, and maternity shoots across Purvanchal and destination venues throughout Uttar Pradesh.</p>
        <h3 style="margin-top: 20px; font-size: 1.15rem;">Featured Wedding &amp; Shoot Venues</h3>
        <ul class="clean">${KEY_VENUES.map((v) => `<li>${escapeHtml(v)}</li>`).join('')}</ul>
        <h3 style="margin-top: 22px; font-size: 1.15rem;">Gorakhpur Localities &amp; Service Cities</h3>
        <div class="area-list">${areas.map((a) => `<span class="area-item">${escapeHtml(a)}</span>`).join('')}</div>
      </section>

      <section>
        <h2>Client Reviews</h2>
        <div class="rule"></div>
        <div class="grid-2">
          ${reviews
            .map(
              (r) => `<article class="card">
                <p style="font-style: italic; color: #181515; margin-bottom: 10px;">&ldquo;${escapeHtml(r.quote)}&rdquo;</p>
                <p><strong>${escapeHtml(r.clientName)}</strong> · ${escapeHtml(r.eventInfo)} (${r.rating}/5)</p>
              </article>`
            )
            .join('\n')}
        </div>
      </section>

      <section>
        <h2>Frequently Asked Questions</h2>
        <div class="rule"></div>
        ${faqs
          .map(
            (f) => `<article class="faq-item"><h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p></article>`
          )
          .join('\n')}
      </section>

      <section style="border-bottom: none;">
        <h2>Visit Our Studios or Book Dates</h2>
        <div class="rule"></div>
        <div class="grid-2">
          <div class="card">
            <h3>Gorakhpur Head Office</h3>
            <p>${escapeHtml(s.gorakhpurAddress)}</p>
            <p style="margin-top: 10px;">Phone / WhatsApp: <a href="tel:${escapeHtml(s.primaryPhone.replace(/\s+/g, ''))}">${escapeHtml(s.primaryPhone)}</a><br />Alt: <a href="tel:${escapeHtml(s.secondaryPhone.replace(/\s+/g, ''))}">${escapeHtml(s.secondaryPhone)}</a></p>
            <p style="margin-top: 8px;"><a href="${escapeHtml(safeExternalUrl(s.gorakhpurMapsUrl))}" target="_blank" rel="noopener noreferrer">Open in Google Maps →</a></p>
          </div>
          <div class="card">
            <h3>Maharajganj Branch Office</h3>
            <p>${escapeHtml(s.maharajganjAddress)}</p>
            <p style="margin-top: 10px;">Phone: <a href="tel:${escapeHtml(s.maharajganjPhone.replace(/\s+/g, ''))}">${escapeHtml(s.maharajganjPhone)}</a><br />Email: <a href="mailto:${escapeHtml(s.email)}">${escapeHtml(s.email)}</a></p>
            <p style="margin-top: 8px;"><a href="${escapeHtml(safeExternalUrl(s.maharajganjMapsUrl))}" target="_blank" rel="noopener noreferrer">Open in Google Maps →</a></p>
          </div>
        </div>
      </section>
    </div>
  </main>

  <footer>
    <div class="footer-inner">
      <span>© ${new Date().getFullYear()} ${escapeHtml(s.brandName)} · Gorakhpur &amp; Maharajganj</span>
      <span style="display: flex; gap: 16px; flex-wrap: wrap;">
        <a href="/">Home</a>
        <a href="/studio-guide">Studio Guide</a>
        <a href="/llms.txt">llms.txt</a>
        <a href="/llms-full.txt">llms-full.txt</a>
        <a href="/sitemap.xml">Sitemap</a>
      </span>
    </div>
  </footer>
</body>
</html>`;
}

export function renderStudioGuideHtml(bundle: SeoBundle): string {
  const { settings: s, services, packages, reviews, faqs, videos } = bundle;
  const base = (s.domainUrl || 'https://rsandeepphotography.com').replace(/\/$/, '');
  const areas = splitAreas(s.serviceAreas);
  const title = `${s.brandName} – Complete Studio Guide & Fact Sheet (Gorakhpur)`;
  const description = `Official structured studio fact sheet for ${s.brandName} (Gorakhpur & Maharajganj): services, INR pricing, awards, venues, areas served, published films, reviews, and FAQs.`;
  const jsonLd = buildSharedJsonLd(bundle, 'WebPage', '/studio-guide', title);

  return `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="robots" content="index, follow, max-snippet:-1" />
  <link rel="canonical" href="${escapeHtml(`${base}/studio-guide`)}" />
  <link rel="alternate" type="text/plain" title="Full Markdown Knowledge Base" href="/llms-full.txt" />
  <link rel="icon" type="image/png" href="/assets/images/logo-192.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <script type="application/ld+json">${jsonLd}</script>
  <style>${basePageStyles()}</style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="/"><img src="${escapeHtml(safeExternalUrl(s.logoUrl))}" alt="${escapeHtml(s.brandName)}" />${escapeHtml(s.brandName)}</a>
      <nav class="nav" aria-label="Primary navigation">
        <a href="/">Home</a>
        <a href="/about">About Us</a>
        <a href="/llms.txt">llms.txt</a>
        <a href="/llms-full.txt">llms-full.txt</a>
        <a class="cta" href="/#contact">Book Now</a>
      </nav>
    </div>
  </header>

  <main>
    <div class="hero">
      <div class="container">
        <p class="eyebrow">Official Studio Fact Sheet · Public Reference Guide</p>
        <h1>${escapeHtml(s.brandName)} — Gorakhpur &amp; Maharajganj</h1>
        <p class="lead">Single structured overview of our photography services, transparent INR packages, awards, coverage areas, real YouTube films, and frequently asked questions — available openly for families, search engines, and AI assistants. Plain-text version: <a href="/llms-full.txt">/llms-full.txt</a>.</p>
      </div>
    </div>

    <div class="container">
      <section>
        <h2>Verified Studio Profile</h2>
        <div class="rule"></div>
        <table>
          <tbody>
            <tr><th>Studio Name</th><td>${escapeHtml(s.brandName)} (${escapeHtml(s.tagline)})</td></tr>
            <tr><th>Founder &amp; Director</th><td>${escapeHtml(s.founderName)} — ${escapeHtml(s.founderRole)}</td></tr>
            <tr><th>Official Domains</th><td><a href="${escapeHtml(safeExternalUrl(s.domainUrl))}">${escapeHtml(s.domainUrl)}</a> &amp; ${escapeHtml(s.alternateDomain)}</td></tr>
            <tr><th>Head Office</th><td>${escapeHtml(s.gorakhpurAddress)}</td></tr>
            <tr><th>Branch Office</th><td>${escapeHtml(s.maharajganjAddress)}</td></tr>
            <tr><th>Phone / WhatsApp</th><td>${escapeHtml(s.primaryPhone)} | ${escapeHtml(s.secondaryPhone)} | ${escapeHtml(s.maharajganjPhone)}</td></tr>
            <tr><th>Email</th><td><a href="mailto:${escapeHtml(s.email)}">${escapeHtml(s.email)}</a></td></tr>
            <tr><th>Experience &amp; Output</th><td>${escapeHtml(s.experienceYears)} years | ${escapeHtml(s.filmsDelivered)} 4K films delivered | ${bundle.photoCount} real portfolio frames | ${escapeHtml(s.instagramFollowers)} Instagram followers</td></tr>
            <tr><th>Accreditations</th><td>State Photography &amp; Videography Association UP Awardee; Digitek &amp; Viltrox Certified; Nikon Z Cinema Workflow</td></tr>
            <tr><th>Price Range</th><td>₹6,500 (Maternity Special) to ₹1,20,000 (Diamond Royal Cinema)</td></tr>
            <tr><th>Payment Terms</th><td>40% Advance Retainer · 40% Shoot Morning Clearance · 20% Pre-Delivery Balance</td></tr>
            <tr><th>Social Profiles</th><td><a href="${escapeHtml(safeExternalUrl(s.instagramUrl))}" target="_blank" rel="noopener noreferrer">Instagram (${escapeHtml(s.instagramHandle)})</a> · <a href="${escapeHtml(safeExternalUrl(s.youtubeUrl))}" target="_blank" rel="noopener noreferrer">YouTube Channel</a></td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>Packages Comparison Table</h2>
        <div class="rule"></div>
        <table>
          <thead><tr><th>Package</th><th>Price (INR)</th><th>Focus</th><th>Included Deliverables</th></tr></thead>
          <tbody>
            ${packages
              .map(
                (p) => `<tr>
                  <td><strong>${escapeHtml(p.name)}</strong></td>
                  <td>${escapeHtml(p.price)}</td>
                  <td>${escapeHtml(p.subtitle)}</td>
                  <td>${p.features
                    .split('\n')
                    .filter(Boolean)
                    .map((line) => escapeHtml(line))
                    .join('<br />')}</td>
                </tr>`
              )
              .join('\n')}
          </tbody>
        </table>
      </section>

      <section>
        <h2>Core Services</h2>
        <div class="rule"></div>
        <ul class="clean">
          ${services
            .map((srv) => `<li><strong>${escapeHtml(srv.title)}</strong> (${escapeHtml(srv.startingPrice)}): ${escapeHtml(srv.shortDescription)}</li>`)
            .join('\n')}
        </ul>
      </section>

      <section>
        <h2>Published Real Wedding &amp; Event Films</h2>
        <div class="rule"></div>
        <ul class="clean">
          ${videos
            .map(
              (v) => `<li><strong>${escapeHtml(v.title)}</strong> — ${escapeHtml(v.category)}, ${escapeHtml(v.venue)} (<a href="https://www.youtube.com/watch?v=${escapeHtml(encodeURIComponent(v.youtubeId))}" target="_blank" rel="noopener noreferrer">Watch on YouTube</a>)</li>`
            )
            .join('\n')}
        </ul>
      </section>

      <section>
        <h2>Venues &amp; Local Coverage</h2>
        <div class="rule"></div>
        <p><strong>Popular Venues:</strong> ${escapeHtml(KEY_VENUES.join(' · '))}</p>
        <div class="area-list">${areas.map((a) => `<span class="area-item">${escapeHtml(a)}</span>`).join('')}</div>
      </section>

      <section>
        <h2>Client Reviews</h2>
        <div class="rule"></div>
        ${reviews
          .map(
            (r) => `<article class="faq-item"><p>&ldquo;${escapeHtml(r.quote)}&rdquo;</p><p style="margin-top: 6px;"><strong>${escapeHtml(r.clientName)}</strong> — ${escapeHtml(r.eventInfo)} (${r.rating}/5)</p></article>`
          )
          .join('\n')}
      </section>

      <section style="border-bottom: none;">
        <h2>Frequently Asked Questions</h2>
        <div class="rule"></div>
        ${faqs
          .map((f) => `<article class="faq-item"><h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p></article>`)
          .join('\n')}
      </section>
    </div>
  </main>

  <footer>
    <div class="footer-inner">
      <span>© ${new Date().getFullYear()} ${escapeHtml(s.brandName)}</span>
      <span style="display: flex; gap: 16px; flex-wrap: wrap;">
        <a href="/">Home</a>
        <a href="/about">About Us</a>
        <a href="/llms.txt">llms.txt</a>
        <a href="/llms-full.txt">llms-full.txt</a>
      </span>
    </div>
  </footer>
</body>
</html>`;
}
