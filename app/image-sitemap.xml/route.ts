import { SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

const FOUNDER_IMAGES = [
  {
    loc: `${SITE_URL}/assets/images/founder/sandeep_camera_action.jpg`,
    title: 'R Sandeep — Best Photographer and Cinematographer in Gorakhpur with Nikon Cinema Rig',
    caption: 'Lead cinematographer R Sandeep operating flagship telephoto camera gear in Gorakhpur, UP.',
  },
  {
    loc: `${SITE_URL}/assets/images/founder/sandeep_full_portrait.jpg`,
    title: 'R Sandeep — Founder of R Sandeep Photography Golghar Gorakhpur',
    caption: 'Portrait of award-winning wedding photographer R Sandeep.',
  },
  {
    loc: `${SITE_URL}/assets/images/founder/sandeep_award_trophy.jpg`,
    title: 'State Level Photography Awardee — R Sandeep Photography Gorakhpur',
    caption: 'R Sandeep receiving State Photography & Videography Association stage honor.',
  },
  {
    loc: `${SITE_URL}/assets/images/founder/sandeep_award_certificate.jpg`,
    title: 'Digitek and Viltrox Certified Wedding Photographer Gorakhpur',
    caption: 'Official certificate of appreciation presented to R Sandeep Photography.',
  },
  {
    loc: `${SITE_URL}/assets/images/founder/sandeep_nikon_cinema.jpg`,
    title: 'Nikon Z Cinema Presentation — R Sandeep Photography Gorakhpur',
    caption: 'Cinema camera workflow used for 4K wedding films across Gorakhpur and Purvanchal.',
  },
  {
    loc: `${SITE_URL}/assets/images/founder/sandeep_with_bride.jpg`,
    title: 'Bridal Portrait Direction by R Sandeep Photography Gorakhpur',
    caption: 'On-ground bridal pose and candid framing direction at a Gorakhpur wedding.',
  },
  {
    loc: `${SITE_URL}/assets/images/founder/sandeep_client_thumbsup.jpg`,
    title: 'Happy Wedding Client Review — R Sandeep Photography Gorakhpur',
    caption: '100% client satisfaction across Gorakhpur, Maharajganj, and Siswa Bazar.',
  },
];

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const imageTags = FOUNDER_IMAGES.map(
    (img) => `    <image:image>
      <image:loc>${escapeXml(img.loc)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
      <image:caption>${escapeXml(img.caption)}</image:caption>
      <image:geo_location>Gorakhpur, Uttar Pradesh, India</image:geo_location>
    </image:image>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${escapeXml(SITE_URL)}</loc>
${imageTags}
  </url>
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
