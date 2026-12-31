import type { SeedPhoto } from './seed';
import { escapeHtml, safeExternalUrl, safeJsonForScript, splitAreas, type SeoBundle } from './seoPages';

export type ServiceLandingSlug =
  | 'wedding-photographer-gorakhpur'
  | 'pre-wedding-shoot-gorakhpur'
  | 'maternity-photography-gorakhpur'
  | 'maharajganj-wedding-photographer'
  | 'gorakhpur-wedding-venues';

export const SERVICE_LANDING_SLUGS: ServiceLandingSlug[] = [
  'wedding-photographer-gorakhpur',
  'pre-wedding-shoot-gorakhpur',
  'maternity-photography-gorakhpur',
  'maharajganj-wedding-photographer',
  'gorakhpur-wedding-venues',
];

export const SEO_REDIRECTS: Array<{ source: string; destination: string }> = [
  { source: '/best-wedding-photographer-gorakhpur', destination: '/wedding-photographer-gorakhpur' },
  { source: '/best-wedding-photographer-in-gorakhpur', destination: '/wedding-photographer-gorakhpur' },
  { source: '/best-photographer-gorakhpur', destination: '/wedding-photographer-gorakhpur' },
  { source: '/best-photographer-in-gorakhpur', destination: '/wedding-photographer-gorakhpur' },
  { source: '/wedding-photography-gorakhpur', destination: '/wedding-photographer-gorakhpur' },
  { source: '/wedding-photography', destination: '/wedding-photographer-gorakhpur' },
  { source: '/pre-wedding-shoot', destination: '/pre-wedding-shoot-gorakhpur' },
  { source: '/pre-wedding-photography-gorakhpur', destination: '/pre-wedding-shoot-gorakhpur' },
  { source: '/pre-wedding-photographer-gorakhpur', destination: '/pre-wedding-shoot-gorakhpur' },
  { source: '/maternity-shoot', destination: '/maternity-photography-gorakhpur' },
  { source: '/maternity-shoot-gorakhpur', destination: '/maternity-photography-gorakhpur' },
  { source: '/maternity-photographer-gorakhpur', destination: '/maternity-photography-gorakhpur' },
  { source: '/maharajganj-photographer', destination: '/maharajganj-wedding-photographer' },
  { source: '/siswa-bazar-wedding-photographer', destination: '/maharajganj-wedding-photographer' },
  { source: '/wedding-venues-gorakhpur', destination: '/gorakhpur-wedding-venues' },
  { source: '/about-us', destination: '/about' },
  { source: '/home', destination: '/' },
];

export const SEO_SITEMAP_ROUTES: Array<{ path: string; changefreq: string; priority: string }> = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/wedding-photographer-gorakhpur', changefreq: 'monthly', priority: '0.95' },
  { path: '/pre-wedding-shoot-gorakhpur', changefreq: 'monthly', priority: '0.92' },
  { path: '/maternity-photography-gorakhpur', changefreq: 'monthly', priority: '0.92' },
  { path: '/maharajganj-wedding-photographer', changefreq: 'monthly', priority: '0.90' },
  { path: '/gorakhpur-wedding-venues', changefreq: 'monthly', priority: '0.88' },
  { path: '/about', changefreq: 'monthly', priority: '0.88' },
  { path: '/studio-guide', changefreq: 'monthly', priority: '0.85' },
  { path: '/llms.txt', changefreq: 'monthly', priority: '0.70' },
  { path: '/llms-full.txt', changefreq: 'monthly', priority: '0.75' },
];

export const SEO_GUIDE_LINKS: Array<{ href: string; label: string }> = [
  { href: '/wedding-photographer-gorakhpur', label: 'Wedding Photographer Gorakhpur' },
  { href: '/pre-wedding-shoot-gorakhpur', label: 'Pre-Wedding Shoot Gorakhpur' },
  { href: '/maternity-photography-gorakhpur', label: 'Maternity Shoot (₹6,500)' },
  { href: '/maharajganj-wedding-photographer', label: 'Maharajganj & Siswa Bazar' },
  { href: '/gorakhpur-wedding-venues', label: 'Gorakhpur Wedding Venues' },
  { href: '/about', label: 'About Us' },
  { href: '/studio-guide', label: 'Studio Fact Sheet' },
];

interface LandingPageSpec {
  slug: ServiceLandingSlug;
  navLabel: string;
  title: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  serviceName: string;
  priceRange: string;
  heroImage: string;
  heroAlt: string;
  photoCategory: 'Bridal' | 'Maternity';
  highlightsHeading: string;
  highlights: Array<{ title: string; text: string }>;
  locationsHeading: string;
  locations: string[];
  faqs: Array<{ q: string; a: string }>;
  whatsappMsg: string;
}

const LANDING_SPECS: Record<ServiceLandingSlug, LandingPageSpec> = {
  'wedding-photographer-gorakhpur': {
    slug: 'wedding-photographer-gorakhpur',
    navLabel: 'Wedding Photography',
    title: 'Best Wedding Photographer in Gorakhpur | R Sandeep Photography',
    metaDescription:
      'Hire R Sandeep Photography in Golghar, Gorakhpur for candid wedding photography, 4K films, drone coverage & heirloom albums. Packages from ₹51,000. Call +91 94153 62280.',
    eyebrow: 'Golghar, Gorakhpur · 10+ Years · 187+ Films Delivered',
    h1: 'Best Wedding Photographer in Gorakhpur for Candid & 4K Cinema',
    lead: 'R Sandeep Photography delivers complete wedding photography, candid bridal storytelling, traditional video coverage, drone aerials, and heirloom Canvera albums across Golghar, Civil Lines, Taramandal, and all premier venues in Gorakhpur & Purvanchal.',
    serviceName: 'Wedding Photography & 4K Candid Cinematography in Gorakhpur',
    priceRange: '₹51,000 - ₹1,20,000',
    heroImage: '/assets/images/real/real_26_studio_frame_6767_16.jpg',
    heroAlt: 'Royal bride portrait captured in Gorakhpur by R Sandeep Photography',
    photoCategory: 'Bridal',
    highlightsHeading: 'Why Gorakhpur Families Choose R Sandeep Photography',
    highlights: [
      {
        title: 'Candid & Traditional Dual Coverage',
        text: 'We document every ritual — Haldi, Mehndi, Sangeet, Jaimala, Pheras, and emotional Vidaai — pairing unscripted candid emotion with complete family group coverage.',
      },
      {
        title: '4K Nikon Z Cinema & Drone Films',
        text: 'Full-frame cinema optics, stabilized gimbal movement, licensed aerial drone shots, custom color grading, 4K highlight teasers, and complete Rasham edited videos.',
      },
      {
        title: 'State Awardee Lead Direction',
        text: 'Every major celebration is personally directed by founder R Sandeep — State Photography & Videography Association UP Awardee and Digitek & Viltrox certified cinematographer.',
      },
      {
        title: 'Transparent Deliverables & Albums',
        text: 'Clear written inclusions across Silver, Gold, Platinum, and Diamond packages with heirloom albums, master pen drives, highlight films, and family photo frames.',
      },
    ],
    locationsHeading: 'Gorakhpur Localities & Hotels Covered',
    locations: [
      'Golghar',
      'Civil Lines',
      'Taramandal',
      'Nauka Vihar (Ramgarh Tal)',
      'Betiahata',
      'Mohaddipur',
      'Gorakhnath',
      'Shahpur',
      'BRD Medical College Road',
      'Courtyard by Marriott Gorakhpur',
      'Radisson Blu Gorakhpur',
      'Sarovar Portico (AD Mall)',
      'Nirvana Sarovar Portico',
    ],
    faqs: [
      {
        q: 'What is the cost of wedding photography in Gorakhpur?',
        a: 'Wedding photography packages at R Sandeep Photography start at ₹51,000 (Silver) and scale up to ₹1,20,000 (Diamond Royal Cinema) including candid photography, 4K cinematic highlights, complete traditional Rasham edited video, drone shots (in higher tiers), album, pen drive, and family frame.',
      },
      {
        q: 'How far in advance should we book for peak Gorakhpur wedding dates?',
        a: 'For peak November–February and April–May wedding dates in Gorakhpur and Maharajganj, reserve 2 to 6 months ahead with a 40% advance booking retainer.',
      },
      {
        q: 'Do you cover outstation weddings from Gorakhpur?',
        a: 'Yes. We travel across Maharajganj, Siswa Bazar, Deoria, Kushinagar, Padrauna, Basti, Khalilabad, Ayodhya, Varanasi, and Lucknow for destination weddings.',
      },
    ],
    whatsappMsg: 'Namaste Sandeep Ji, I want wedding photography package details and availability in Gorakhpur.',
  },
  'pre-wedding-shoot-gorakhpur': {
    slug: 'pre-wedding-shoot-gorakhpur',
    navLabel: 'Pre-Wedding Shoots',
    title: 'Pre-Wedding Shoot in Gorakhpur & Nauka Vihar | R Sandeep Photography',
    metaDescription:
      'Romantic pre-wedding shoots & 4K couple films at Nauka Vihar (Ramgarh Tal), Gorakhpur, Kushinagar & Ayodhya with drone shots & styling guidance. Book +91 94153 62280.',
    eyebrow: 'Nauka Vihar · Ramgarh Tal · Destination Couple Films',
    h1: 'Pre-Wedding Shoot & 4K Couple Films in Gorakhpur',
    lead: 'Capture your love story at golden hour along Nauka Vihar 2.0 (Ramgarh Tal), heritage resorts around Gorakhpur, or destination locations in Kushinagar, Ayodhya, Varanasi, and Lucknow with cinematic music-video storytelling.',
    serviceName: 'Pre-Wedding Photography & 4K Couple Films in Gorakhpur',
    priceRange: '₹25,000 - ₹55,000',
    heroImage: '/assets/images/real/real_25_studio_frame_6766_10.jpg',
    heroAlt: 'Candid couple and bridal storytelling photography in Gorakhpur by R Sandeep Photography',
    photoCategory: 'Bridal',
    highlightsHeading: 'What Is Included in Our Pre-Wedding Experience',
    highlights: [
      {
        title: 'Location Scouting & Golden-Hour Planning',
        text: 'We schedule shoots around soft sunrise and sunset light at Nauka Vihar, Ramgarh Tal, resorts, and heritage lawns to avoid crowds and harsh midday shadows.',
      },
      {
        title: '4K Cinematic Song Film & Reels',
        text: 'Receive a graded 4K pre-wedding song film alongside vertical Instagram teaser reels optimized for WhatsApp save-the-date sharing.',
      },
      {
        title: 'Drone Aerial Storytelling',
        text: 'Sweeping aerial lakeside and resort sequences add cinema-scale production value to your pre-wedding highlight film.',
      },
      {
        title: 'Wardrobe & Pose Guidance',
        text: 'Relaxed, unforced posing direction plus color-palette recommendations so outfits pop cleanly against Gorakhpur lakeside and green backdrops.',
      },
    ],
    locationsHeading: 'Popular Pre-Wedding Locations Around Gorakhpur',
    locations: [
      'Nauka Vihar 2.0 (Ramgarh Tal)',
      'Courtyard by Marriott Lawns',
      'Radisson Blu Gorakhpur',
      'Kushinagar Heritage Park',
      'Sohagi Barwa Greens (Maharajganj)',
      'Hotel Le Grand by Savvy (Siswa)',
      'Ayodhya Ghats & Resorts',
      'Varanasi Ghats (Destination)',
      'Lucknow Heritage Sites',
    ],
    faqs: [
      {
        q: 'Which is the best location for a pre-wedding shoot in Gorakhpur?',
        a: 'Nauka Vihar 2.0 (Ramgarh Tal) is the top lakeside spot for sunrise and sunset pre-wedding films, while resorts like Courtyard by Marriott, Radisson Blu, and nearby Kushinagar heritage lawns work beautifully for luxury royal themes.',
      },
      {
        q: 'Do you include Instagram reels and drone shots in pre-wedding shoots?',
        a: 'Yes. Drone aerial footage, edited high-resolution couple portraits, a 4K cinematic teaser, and vertical Instagram reels can all be included in your customized pre-wedding plan.',
      },
      {
        q: 'How many hours does a pre-wedding shoot take?',
        a: 'Most local Gorakhpur pre-wedding sessions run half a day to a full day (sunrise through sunset) with 2 to 4 outfit changes.',
      },
    ],
    whatsappMsg: 'Namaste Sandeep Ji, I want to enquire about a pre-wedding shoot at Nauka Vihar / Gorakhpur.',
  },
  'maternity-photography-gorakhpur': {
    slug: 'maternity-photography-gorakhpur',
    navLabel: 'Maternity Shoot',
    title: 'Maternity Photoshoot in Gorakhpur ₹6,500 | R Sandeep Photography',
    metaDescription:
      'Designer maternity photoshoot in Gorakhpur & Maharajganj starting at ₹6,500 with trailing gowns, studio or outdoor setups, edited photos & reels. Call +91 94153 62280.',
    eyebrow: 'Special Offer · Designer Gowns & Props Included',
    h1: 'Maternity Photoshoot in Gorakhpur Starting at ₹6,500',
    lead: 'Celebrate motherhood with comfortable, private studio lighting or breezy golden-hour outdoor portraits in Gorakhpur and Maharajganj. Our ₹6,500 Maternity Special delivers timeless editorial frames, curated trailing gowns, and share-ready Instagram reels.',
    serviceName: 'Maternity & Baby Milestone Photography in Gorakhpur',
    priceRange: '₹6,500',
    heroImage: '/assets/images/real/real_01_studio_frame_7932_12.jpg',
    heroAlt: 'Outdoor maternity photoshoot in white ruffle gown by R Sandeep Photography Gorakhpur',
    photoCategory: 'Maternity',
    highlightsHeading: 'Inside the ₹6,500 Maternity Photoshoot Special',
    highlights: [
      {
        title: 'Designer Maternity Gowns & Props',
        text: 'Choose from flowing ruffle and trailing maternity gowns paired with floral crowns, baby shoes, sonogram props, and clean minimal backdrops.',
      },
      {
        title: 'Comfortable Studio & Outdoor Options',
        text: 'Sessions are paced gently around expectant mothers with seating breaks, private changing convenience, and flattering softbox or golden-hour natural light.',
      },
      {
        title: 'Edited Portraits & Trending Reel',
        text: 'Receive professionally retouched high-resolution photographs ready for framing plus a short cinematic Instagram reel.',
      },
      {
        title: 'Couple & Family Frames Welcome',
        text: 'Include partners, siblings, and grandparents at no stress so your maternity shoot captures the full family excitement.',
      },
    ],
    locationsHeading: 'Available Across Gorakhpur & Maharajganj',
    locations: [
      'Golghar Studio (Gorakhpur)',
      'Siswa Bazar Studio (Maharajganj)',
      'Ramgarh Tal Outdoor Spots',
      'Home Comfort Sessions (Gorakhpur)',
      'Baby Shower & Godh Bharai',
      'Newborn & 1st Birthday Milestones',
    ],
    faqs: [
      {
        q: 'What is included in the ₹6,500 maternity photoshoot in Gorakhpur?',
        a: 'Our ₹6,500 Maternity Photoshoot Special includes curated props, studio or nearby outdoor portrait setups, access to designer gown styling options, professionally edited high-resolution photos, and a trending Instagram reel.',
      },
      {
        q: 'Which month is best for booking a maternity shoot?',
        a: 'Between 28 and 34 weeks (7th to 8th month) is ideal because the baby bump photographs beautifully while you still feel comfortable posing and moving.',
      },
      {
        q: 'Can we book a maternity shoot in Maharajganj or Siswa Bazar?',
        a: 'Yes. We run a dedicated branch office in Siswa Bazar, Maharajganj, so expectant families across Maharajganj, Padrauna, and Kushinagar can book conveniently.',
      },
    ],
    whatsappMsg: 'Namaste Sandeep Ji, I want to book the ₹6,500 Maternity Photoshoot Special in Gorakhpur.',
  },
  'maharajganj-wedding-photographer': {
    slug: 'maharajganj-wedding-photographer',
    navLabel: 'Maharajganj Studio',
    title: 'Best Wedding Photographer in Maharajganj & Siswa Bazar',
    metaDescription:
      'R Sandeep Photography branch in Siswa Bazar, Maharajganj for wedding photography, 4K films, candid portraits & maternity shoots. Call +91 94153 62280.',
    eyebrow: 'Branch Office · Siswa Bazar, Maharajganj',
    h1: 'Best Wedding Photographer in Maharajganj & Siswa Bazar',
    lead: 'With our dedicated branch office in Siswa Bazar (Bijapur near Sugar Factory), R Sandeep Photography brings Gorakhpur’s award-winning 4K wedding cinema, drone storytelling, bridal portraiture, and ₹6,500 maternity sessions directly to families in Maharajganj, Padrauna, and Kushinagar.',
    serviceName: 'Wedding Photography & Cinematography in Maharajganj & Siswa Bazar',
    priceRange: '₹6,500 - ₹1,20,000',
    heroImage: '/assets/images/real/real_27_studio_frame_6769_7.jpg',
    heroAlt: 'Bridal portrait captured by R Sandeep Photography Maharajganj & Gorakhpur',
    photoCategory: 'Bridal',
    highlightsHeading: 'Dedicated Local Team Backed by Full Cinema Gear',
    highlights: [
      {
        title: 'Local Siswa Bazar Branch Office',
        text: 'Meet us in person at Siswa Bazar, Bijapur near Sugar Factory to review printed wedding albums, sample films, and date availability with zero travel hassle.',
      },
      {
        title: 'Same Gorakhpur Lead Quality & Gear',
        text: 'Every Maharajganj wedding receives our flagship Nikon Z Cinema cameras, gimbal stabilizers, aerial drones, and personally graded 4K highlight films.',
      },
      {
        title: 'All Celebrations Under One Roof',
        text: 'From grand multi-day weddings at Hotel Le Grand by Savvy to engagements, Haldi, baby showers, and ₹6,500 maternity shoots.',
      },
    ],
    locationsHeading: 'Towns & Venues Covered Around Maharajganj',
    locations: [
      'Siswa Bazar',
      'Maharajganj Town',
      'Hotel Le Grand by Savvy',
      'Nautanwa',
      'Pharenda (Anandnagar)',
      'Nichlaul',
      'Ghughli',
      'Padrauna',
      'Kushinagar',
      'Captainganj',
      'Kaptanganj',
      'Sonauli',
    ],
    faqs: [
      {
        q: 'Where is the R Sandeep Photography Maharajganj branch located?',
        a: 'Our Maharajganj branch office is at Siswa Bazar, Bijapur near Sugar Factory, Maharajganj, Uttar Pradesh 273163. Call +91 94153 62280.',
      },
      {
        q: 'Do you charge extra travel fees for Siswa Bazar and Maharajganj weddings?',
        a: 'Local bookings in Siswa Bazar and Maharajganj enjoy direct branch support with transparent all-inclusive package quotes confirmed before you book.',
      },
    ],
    whatsappMsg: 'Namaste Sandeep Ji, I want wedding photography details for Maharajganj / Siswa Bazar.',
  },
  'gorakhpur-wedding-venues': {
    slug: 'gorakhpur-wedding-venues',
    navLabel: 'Gorakhpur Venues',
    title: 'Gorakhpur Wedding Venues Photography Guide | R Sandeep Photography',
    metaDescription:
      'Lighting, framing & shoot guide for Courtyard by Marriott, Radisson Blu, Sarovar Portico, Nirvana Sarovar & Nauka Vihar weddings in Gorakhpur. Call +91 94153 62280.',
    eyebrow: 'Venue Experience · Gorakhpur & Purvanchal',
    h1: 'Gorakhpur Wedding Venues & Shoot Planning Guide',
    lead: 'We have captured grand celebrations across Gorakhpur’s leading banquet halls, luxury hotels, and lakeside lawns. Knowing each venue’s stage lighting, ceiling height, and golden-hour angles ensures crisp, magazine-grade wedding photography every time.',
    serviceName: 'Wedding Venue Photography Across Gorakhpur Hotels & Lawns',
    priceRange: '₹51,000 - ₹1,20,000',
    heroImage: '/assets/images/real/real_35_studio_frame_7021_1.jpg',
    heroAlt: 'Grand wedding celebration portrait captured in Gorakhpur by R Sandeep Photography',
    photoCategory: 'Bridal',
    highlightsHeading: 'Featured Gorakhpur & Regional Venues We Know Inside Out',
    highlights: [
      {
        title: 'Courtyard by Marriott Gorakhpur',
        text: 'Ideal for luxury ballroom receptions and poolside Haldi events. We balance warm chandelier tones with off-camera cinema lighting for rich skin tones.',
      },
      {
        title: 'Radisson Blu Gorakhpur',
        text: 'Spacious lawns and contemporary interiors suited for grand Jaimala stages, bridal entry films, and clean editorial family portraits.',
      },
      {
        title: 'Sarovar Portico & Nirvana Sarovar Portico',
        text: 'Popular for engagements, Sangeet nights, and intimate weddings where fast primes and stabilized gimbal cinema capture lively dance-floor energy.',
      },
      {
        title: 'Hotel Le Grand by Savvy & Regional Resorts',
        text: 'Seamless multi-day wedding coverage across Siswa Bazar, Padrauna (Parth Resort), Kushinagar, Deoria, Ayodhya, and Varanasi.',
      },
    ],
    locationsHeading: 'Venues & Areas Covered',
    locations: [
      'Courtyard by Marriott Gorakhpur',
      'Radisson Blu Gorakhpur',
      'Sarovar Portico (AD Mall)',
      'Nirvana Sarovar Portico',
      'Nauka Vihar 2.0 (Ramgarh Tal)',
      'Hotel Le Grand by Savvy (Siswa)',
      'Parth Resort (Padrauna)',
      'Hotel Ramada (Varanasi)',
      'Golghar Banquet Halls',
      'Taramandal Lawns',
      'Mohaddipur Venues',
    ],
    faqs: [
      {
        q: 'Have you already photographed weddings at Courtyard by Marriott and Radisson Blu Gorakhpur?',
        a: 'Yes. Our crew regularly shoots weddings, engagements, and Sangeet nights at Courtyard by Marriott, Radisson Blu, Sarovar Portico, Nirvana Sarovar Portico, and Hotel Le Grand by Savvy.',
      },
      {
        q: 'Should we coordinate timing with our photographer before finalizing the venue schedule?',
        a: 'Yes. Sharing your Muhurtham, Jaimala, and portrait window in advance lets us plan golden-hour couple shots and optimal flash/LED setups around venue decor.',
      },
    ],
    whatsappMsg: 'Namaste Sandeep Ji, we have booked a wedding venue in Gorakhpur and want to discuss photography.',
  },
};

function sharedStyles(): string {
  return `
    :root { --crimson: #9E1B32; --ivory: #FAF8F5; --ink: #181515; --muted: #57534e; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: var(--ink); background: #fff; line-height: 1.65; }
    h1, h2, h3 { font-family: 'Playfair Display', Georgia, serif; line-height: 1.2; margin: 0 0 0.65rem; }
    a { color: var(--crimson); }
    .topbar { background: var(--ink); color: #fff; padding: 14px 20px; border-bottom: 1px solid rgba(255,255,255,0.12); }
    .topbar-inner { max-width: 1120px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap; }
    .brand { display: flex; align-items: center; gap: 10px; color: #fff; text-decoration: none; font-family: 'Playfair Display', Georgia, serif; font-weight: 600; font-size: 1.12rem; }
    .brand img { width: 36px; height: 36px; border-radius: 50%; object-fit: cover; border: 1px solid rgba(255,255,255,0.25); }
    .nav { display: flex; gap: 16px; flex-wrap: wrap; align-items: center; font-size: 0.88rem; }
    .nav a { color: #f5f5f4; text-decoration: none; }
    .nav a:hover { color: #fde68a; }
    .btn { display: inline-block; background: var(--crimson); color: #fff !important; padding: 10px 18px; border-radius: 6px; font-weight: 600; text-decoration: none; font-size: 0.9rem; }
    .btn-dark { display: inline-block; background: var(--ink); color: #fff !important; padding: 10px 18px; border-radius: 6px; font-weight: 600; text-decoration: none; font-size: 0.9rem; }
    .hero { background: var(--ivory); border-bottom: 1px solid #e7e5e4; padding: 44px 20px; }
    .container { max-width: 1120px; margin: 0 auto; padding: 0 20px; }
    .hero-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 32px; align-items: center; }
    .eyebrow { color: var(--crimson); font-weight: 600; font-size: 0.78rem; letter-spacing: 0.06em; text-transform: uppercase; margin: 0 0 10px; }
    h1 { font-size: clamp(1.9rem, 3.8vw, 2.85rem); margin-bottom: 14px; }
    .lead { font-size: 1.02rem; color: #44403c; margin: 0 0 22px; }
    .cta-row { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
    .hero-img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: 50% 25%; border-radius: 10px; border: 1px solid #e7e5e4; }
    .crumbs { font-size: 0.82rem; color: var(--muted); margin-bottom: 14px; }
    .crumbs a { text-decoration: none; }
    section { padding: 44px 0; border-bottom: 1px solid #f0eeeb; }
    h2 { font-size: 1.7rem; margin-bottom: 12px; }
    .rule { width: 52px; height: 2px; background: var(--crimson); margin-bottom: 22px; }
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
    .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 16px; }
    .card { background: #fff; border: 1px solid #e7e5e4; border-radius: 8px; padding: 20px; }
    .card h3 { font-size: 1.15rem; margin-bottom: 6px; }
    .card p { margin: 0; font-size: 0.92rem; color: var(--muted); }
    .photo-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; }
    .photo-grid img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: 50% 25%; border-radius: 8px; border: 1px solid #e7e5e4; }
    .chip-list { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
    .chip { background: var(--ivory); border: 1px solid #e7e5e4; border-radius: 6px; padding: 6px 11px; font-size: 0.84rem; color: #44403c; text-decoration: none; }
    .chip:hover { border-color: var(--crimson); color: var(--crimson); }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 0.92rem; }
    th, td { text-align: left; padding: 11px 13px; border: 1px solid #e7e5e4; vertical-align: top; }
    th { background: var(--ivory); }
    .faq-item { border: 1px solid #e7e5e4; border-radius: 8px; padding: 18px 20px; margin-bottom: 12px; background: #fff; }
    .faq-item h3 { font-size: 1.05rem; margin-bottom: 6px; }
    .faq-item p { margin: 0; font-size: 0.92rem; color: #44403c; }
    footer { background: var(--ink); color: #d6d3d1; padding: 34px 20px; font-size: 0.85rem; }
    footer a { color: #fde68a; text-decoration: none; }
    footer a:hover { text-decoration: underline; }
    .footer-inner { max-width: 1120px; margin: 0 auto; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 16px; align-items: center; }
    .footer-links { display: flex; gap: 14px; flex-wrap: wrap; }
    @media (max-width: 640px) { .hero { padding: 32px 16px; } section { padding: 32px 0; } }
  `;
}

export function buildRobotsTxt(baseUrl: string): string {
  const base = (baseUrl || 'https://rsandeepphotography.com').replace(/\/$/, '');
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/admin/',
    '',
    'User-agent: GPTBot',
    'Allow: /',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    'User-agent: ChatGPT-User',
    'Allow: /',
    'User-agent: ClaudeBot',
    'Allow: /',
    'User-agent: Google-Extended',
    'Allow: /',
    'User-agent: PerplexityBot',
    'Allow: /',
    'User-agent: Applebot-Extended',
    'Allow: /',
    '',
    `Sitemap: ${base}/sitemap.xml`,
    `Sitemap: ${base}/image-sitemap.xml`,
  ].join('\n');
}

export function buildSitemapXml(baseUrl: string, lastmod?: string): string {
  const base = (baseUrl || 'https://rsandeepphotography.com').replace(/\/$/, '');
  const now = lastmod || new Date().toISOString().split('T')[0];
  const entries = SEO_SITEMAP_ROUTES.map(
    (r) =>
      `  <url><loc>${escapeHtml(`${base}${r.path}`)}</loc><lastmod>${escapeHtml(now)}</lastmod><changefreq>${r.changefreq}</changefreq><priority>${r.priority}</priority></url>`
  ).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

export function buildImageSitemapXml(
  baseUrl: string,
  photos: Array<{ title: string; url: string; alt: string }>
): string {
  const base = (baseUrl || 'https://rsandeepphotography.com').replace(/\/$/, '');
  const items = photos
    .filter((p) => p.url.startsWith('/') || p.url.startsWith('https://'))
    .slice(0, 120)
    .map((p) => {
      const fullUrl = p.url.startsWith('/') ? `${base}${p.url}` : p.url;
      return `    <image:image>
      <image:loc>${escapeHtml(fullUrl)}</image:loc>
      <image:title>${escapeHtml(p.title)} — R Sandeep Photography Gorakhpur</image:title>
      <image:caption>${escapeHtml(p.alt)}</image:caption>
      <image:geo_location>Gorakhpur, Uttar Pradesh, India</image:geo_location>
    </image:image>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n  <url>\n    <loc>${escapeHtml(`${base}/`)}</loc>\n${items}\n  </url>\n</urlset>\n`;
}

export function renderServiceLandingPageHtml(
  bundle: SeoBundle,
  slug: ServiceLandingSlug,
  photos: SeedPhoto[]
): string {
  const spec = LANDING_SPECS[slug];
  const { settings: s, packages } = bundle;
  const base = (s.domainUrl || 'https://rsandeepphotography.com').replace(/\/$/, '');
  const canonicalUrl = `${base}/${spec.slug}`;
  const ogImage = `${base}${spec.heroImage}`;
  const waDigits = (s.whatsappNumber || '919415362280').replace(/\D/g, '');
  const waUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(spec.whatsappMsg)}`;
  const galleryPhotos = photos.filter((p) => p.category === spec.photoCategory).slice(0, 6);
  const siblingLinks = SEO_GUIDE_LINKS.filter((item) => item.href !== `/${spec.slug}`);

  const jsonLd = safeJsonForScript({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
          { '@type': 'ListItem', position: 2, name: spec.navLabel, item: canonicalUrl },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#page`,
        url: canonicalUrl,
        name: spec.title,
        description: spec.metaDescription,
        inLanguage: 'en-IN',
        about: { '@id': `${base}/#business` },
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${base}/#business`,
        name: s.brandName,
        alternateName: [s.tagline].filter(Boolean),
        url: `${base}/`,
        logo: `${base}${s.logoUrl}`,
        image: ogImage,
        telephone: s.primaryPhone,
        email: s.email,
        priceRange: spec.priceRange,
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
        sameAs: [base, s.instagramUrl, s.youtubeUrl].filter(Boolean),
        areaServed: spec.locations.map((name) => ({ '@type': 'Place', name })),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: spec.serviceName,
          itemListElement: packages.map((pkg) => ({
            '@type': 'Offer',
            url: `${base}/#packages`,
            price: pkg.price.replace(/[^\d]/g, ''),
            priceCurrency: 'INR',
            itemOffered: {
              '@type': 'Service',
              name: pkg.name,
              description: pkg.subtitle,
              provider: { '@id': `${base}/#business` },
            },
          })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: spec.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  });

  return `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(spec.title)}</title>
  <meta name="description" content="${escapeHtml(spec.metaDescription)}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
  <meta name="geo.region" content="IN-UP" />
  <meta name="geo.placename" content="Gorakhpur, Uttar Pradesh" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <link rel="icon" type="image/png" href="/assets/images/logo-192.png" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:site_name" content="${escapeHtml(s.brandName)}" />
  <meta property="og:title" content="${escapeHtml(spec.title)}" />
  <meta property="og:description" content="${escapeHtml(spec.metaDescription)}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta property="og:image" content="${escapeHtml(ogImage)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(spec.title)}" />
  <meta name="twitter:description" content="${escapeHtml(spec.metaDescription)}" />
  <meta name="twitter:image" content="${escapeHtml(ogImage)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>${sharedStyles()}</style>
  <script type="application/ld+json">${jsonLd}</script>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="/">
        <img src="${escapeHtml(safeExternalUrl(s.logoUrl))}" alt="${escapeHtml(s.brandName)} logo" />
        <span>${escapeHtml(s.brandName)}</span>
      </a>
      <nav class="nav" aria-label="Primary navigation">
        <a href="/">Home</a>
        <a href="/wedding-photographer-gorakhpur">Weddings</a>
        <a href="/pre-wedding-shoot-gorakhpur">Pre-Wedding</a>
        <a href="/maternity-photography-gorakhpur">Maternity</a>
        <a href="/about">About</a>
        <a class="btn" href="${escapeHtml(safeExternalUrl(waUrl))}" target="_blank" rel="noopener noreferrer">Book on WhatsApp</a>
      </nav>
    </div>
  </header>

  <main>
    <div class="hero">
      <div class="container">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> › <span>${escapeHtml(spec.navLabel)}</span></nav>
        <div class="hero-grid">
          <div>
            <p class="eyebrow">${escapeHtml(spec.eyebrow)}</p>
            <h1>${escapeHtml(spec.h1)}</h1>
            <p class="lead">${escapeHtml(spec.lead)}</p>
            <div class="cta-row">
              <a class="btn" href="${escapeHtml(safeExternalUrl(waUrl))}" target="_blank" rel="noopener noreferrer">Check Date on WhatsApp</a>
              <a class="btn-dark" href="tel:${escapeHtml(s.primaryPhone.replace(/\s+/g, ''))}">Call ${escapeHtml(s.primaryPhone)}</a>
            </div>
          </div>
          <div>
            <img class="hero-img" src="${escapeHtml(spec.heroImage)}" alt="${escapeHtml(spec.heroAlt)}" fetchpriority="high" />
          </div>
        </div>
      </div>
    </div>

    <div class="container">
      <section>
        <h2>${escapeHtml(spec.highlightsHeading)}</h2>
        <div class="rule"></div>
        <div class="grid-2">
          ${spec.highlights
            .map((h) => `<article class="card"><h3>${escapeHtml(h.title)}</h3><p>${escapeHtml(h.text)}</p></article>`)
            .join('\n          ')}
        </div>
      </section>

      <section>
        <h2>Recent Real Work from Our Portfolio</h2>
        <div class="rule"></div>
        <div class="photo-grid">
          ${galleryPhotos
            .map((p) => `<img src="${escapeHtml(p.url)}" alt="${escapeHtml(p.alt)}" loading="lazy" />`)
            .join('\n          ')}
        </div>
        <p style="margin-top: 16px; font-size: 0.92rem;"><a href="/#portfolio">Explore the complete live portfolio gallery on our homepage →</a></p>
      </section>

      <section>
        <h2>Transparent Packages &amp; Pricing (INR)</h2>
        <div class="rule"></div>
        <table>
          <thead><tr><th>Package</th><th>Starting Price</th><th>Best For</th></tr></thead>
          <tbody>
            ${packages
              .map(
                (p) =>
                  `<tr><td><strong>${escapeHtml(p.name)}</strong></td><td>${escapeHtml(p.price)}</td><td>${escapeHtml(p.subtitle)}</td></tr>`
              )
              .join('\n            ')}
          </tbody>
        </table>
      </section>

      <section>
        <h2>${escapeHtml(spec.locationsHeading)}</h2>
        <div class="rule"></div>
        <div class="chip-list">
          ${spec.locations.map((loc) => `<span class="chip">${escapeHtml(loc)}</span>`).join('')}
        </div>
      </section>

      <section>
        <h2>Frequently Asked Questions</h2>
        <div class="rule"></div>
        ${spec.faqs
          .map((f) => `<article class="faq-item"><h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p></article>`)
          .join('\n        ')}
      </section>

      <section style="border-bottom: none;">
        <h2>Explore More Services &amp; Guides</h2>
        <div class="rule"></div>
        <div class="chip-list">
          <a class="chip" href="/">Homepage &amp; Full Gallery</a>
          ${siblingLinks.map((l) => `<a class="chip" href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a>`).join('')}
        </div>
      </section>
    </div>
  </main>

  <footer>
    <div class="footer-inner">
      <div>
        <strong>${escapeHtml(s.brandName)}</strong> · ${escapeHtml(s.gorakhpurAddress)}<br />
        Branch: ${escapeHtml(s.maharajganjAddress)} · Tel: <a href="tel:${escapeHtml(s.primaryPhone.replace(/\s+/g, ''))}">${escapeHtml(s.primaryPhone)}</a>
      </div>
      <div class="footer-links">
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/studio-guide">Studio Guide</a>
        <a href="/sitemap.xml">Sitemap</a>
      </div>
    </div>
  </footer>
</body>
</html>`;
}

/**
 * Generates clean, real, semantic HTML placed inside <div id="root"> of dist/index.html
 * so search crawlers receive full studio text, headings, packages, FAQs, NAP, and internal
 * links on the initial HTTP response before React mounts seamlessly.
 */
export function buildHomepagePrerenderHtml(bundle: SeoBundle): string {
  const { settings: s, services, packages, reviews, faqs } = bundle;
  const areas = splitAreas(s.serviceAreas);
  return `<main style="max-width:1120px;margin:0 auto;padding:48px 20px;font-family:'Plus Jakarta Sans',sans-serif;color:#181515;">
      <header style="margin-bottom:32px;">
        <p style="color:#9E1B32;font-weight:600;margin:0 0 8px;">${escapeHtml(s.tagline)} · Gorakhpur &amp; Maharajganj</p>
        <h1 style="font-family:'Playfair Display',Georgia,serif;font-size:2.4rem;line-height:1.15;margin:0 0 12px;">Best Wedding Photographer &amp; 4K Cinema in Gorakhpur</h1>
        <p style="max-width:760px;line-height:1.65;color:#44403c;">${escapeHtml(s.aboutBody)}</p>
        <p style="margin-top:12px;"><strong>Call / WhatsApp:</strong> <a href="tel:${escapeHtml(s.primaryPhone.replace(/\s+/g, ''))}">${escapeHtml(s.primaryPhone)}</a> · <strong>Head Office:</strong> ${escapeHtml(s.gorakhpurAddress)}</p>
      </header>
      <section style="margin-bottom:28px;">
        <h2 style="font-family:'Playfair Display',Georgia,serif;">Our Services — R Sandeep Photography</h2>
        <h3>Traditional Photography &amp; Traditional Videography</h3>
        <ul>
          <li>Wedding Shoot</li>
          <li>Pre-Wedding Shoot</li>
          <li>Engagement / Ring Ceremony Shoot</li>
          <li>Marriage Anniversary Shoot</li>
          <li>Post-Wedding Shoot</li>
          <li>Baby Shoot</li>
          <li>Birthday Ceremony Shoot</li>
          <li>Academy Shoot</li>
        </ul>
        <h3>Candid Photo Shoot &amp; Cinematography</h3>
        <ul>
          <li>Fashion Photography</li>
          <li>Dandiya Night Shoot</li>
          <li>New Year Party Shoot</li>
          <li>Corporate, Cultural &amp; Private Events — and more</li>
        </ul>
        <p><strong>Featured Equipment &amp; Add-Ons:</strong> Drone Shoot, LED Wall, Crane LED TV</p>
        <ul>
          ${services.map((srv) => `<li><strong>${escapeHtml(srv.title)}</strong> (${escapeHtml(srv.startingPrice)}) — ${escapeHtml(srv.shortDescription)}</li>`).join('\n          ')}
        </ul>
      </section>
      <section style="margin-bottom:28px;">
        <h2 style="font-family:'Playfair Display',Georgia,serif;">Wedding &amp; Shoot Packages (INR)</h2>
        <ul>
          ${packages.map((pkg) => `<li><strong>${escapeHtml(pkg.name)}</strong> — ${escapeHtml(pkg.price)} (${escapeHtml(pkg.subtitle)})</li>`).join('\n          ')}
        </ul>
      </section>
      <section style="margin-bottom:28px;">
        <h2 style="font-family:'Playfair Display',Georgia,serif;">Dedicated Guides &amp; Service Pages</h2>
        <nav aria-label="Studio guides">
          <ul>
            ${SEO_GUIDE_LINKS.map((l) => `<li><a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a></li>`).join('\n            ')}
          </ul>
        </nav>
      </section>
      <section style="margin-bottom:28px;">
        <h2 style="font-family:'Playfair Display',Georgia,serif;">Client Reviews</h2>
        ${reviews.slice(0, 4).map((r) => `<blockquote><p>&ldquo;${escapeHtml(r.quote)}&rdquo; — ${escapeHtml(r.clientName)} (${escapeHtml(r.eventInfo)})</p></blockquote>`).join('\n        ')}
      </section>
      <section style="margin-bottom:28px;">
        <h2 style="font-family:'Playfair Display',Georgia,serif;">Frequently Asked Questions</h2>
        ${faqs.map((f) => `<article><h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p></article>`).join('\n        ')}
      </section>
      <footer>
        <p><strong>Areas &amp; Venues Covered:</strong> ${escapeHtml(areas.join(', '))}</p>
        <p><strong>Maharajganj Branch:</strong> ${escapeHtml(s.maharajganjAddress)} · ${escapeHtml(s.maharajganjPhone)}</p>
      </footer>
    </main>`;
}
