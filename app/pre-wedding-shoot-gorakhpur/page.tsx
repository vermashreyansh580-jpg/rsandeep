import type { Metadata } from 'next';
import SeoSubpageShell from '@/components/SeoSubpageShell';
import { BUSINESS_INFO, buildPageMetadata } from '@/lib/seo';

const PATH = '/pre-wedding-shoot-gorakhpur';

export const metadata: Metadata = buildPageMetadata({
  title: 'Pre-Wedding Shoot at Nauka Vihar Gorakhpur',
  description:
    'Book cinematic 4K pre-wedding shoots at Nauka Vihar 2.0 (Ramgarh Tal), Gorakhpur with R Sandeep Photography. Includes drone videography, trending Instagram reels, and studio designer trailing gowns.',
  path: PATH,
  keywords: [
    'Pre Wedding Shoot in Gorakhpur',
    'Pre Wedding Shoot Nauka Vihar Gorakhpur',
    'Pre Wedding Photographer Gorakhpur',
    'Ramgarh Tal Pre Wedding Shoot',
    'Pre Wedding Gown Rental Gorakhpur',
    'Couple Shoot Photographer Gorakhpur',
  ],
});

export default function PreWeddingShootGorakhpurPage() {
  return (
    <SeoSubpageShell
      path={PATH}
      breadcrumbLabel="Pre-Wedding Shoot Gorakhpur"
      eyebrow="NAUKA VIHAR 2.0 & DESTINATION SHOOTS"
      h1="Pre-Wedding Photographer in Gorakhpur — Nauka Vihar 2.0 & Luxury Resorts"
      heroSummary="Create Bollywood-grade 4K pre-wedding films, golden-hour lakeside portraits, and trending Instagram reels right at Nauka Vihar 2.0, Ramgarh Tal, and heritage venues across Uttar Pradesh — with designer gowns available at our studio."
      heroImage="/assets/images/founder/sandeep_nikon_cinema.jpg"
      heroImageAlt="R Sandeep Photography Nikon Z Cinema Setup for Pre-Wedding Shoot in Gorakhpur"
      whatsappText="Hi Sandeep Ji, I want to book a Pre-Wedding Shoot in Gorakhpur (Nauka Vihar / Destination). Please share availability and gown options."
      sectionTitle="Sunset Romance, Aerial Drone & Designer Wardrobe in Gorakhpur"
      introParagraphs={[
        'Nauka Vihar 2.0 along Ramgarh Tal has transformed Gorakhpur into one of Eastern Uttar Pradesh’s most scenic sunset corridors for pre-wedding cinema. At R Sandeep Photography, we know exact golden-hour timings, calm lakeside stretches, and creative angles that keep crowds out of your frame.',
        'One of the biggest headaches for couples in Gorakhpur is renting heavy trail gowns separately. Our Golghar and Siswa Bazar studios provide designer velvet trail gowns, pastel ruffle trains, and props right in-house — saving both time and extra rental expenses.',
        'Every pre-wedding production is color-graded in cinema profiles matching our featured YouTube showcase films, accompanied by crisp 4K Instagram reels ready to post for Save-The-Date announcements.',
      ]}
      highlights={[
        {
          title: 'Designer Gowns & Props Available',
          description:
            'Save extra rental trips — choose from Crimson Velvet Trail Gowns, Sky Blue Ruffle Trains, and coordinated wardrobe styling directly from our studio collection.',
        },
        {
          title: '4K Cinema Camera + Aerial Drone',
          description:
            'Smooth gimbal movements, slow-motion walking shots, and sweeping Ramgarh Tal drone aerials edited with storytelling sound design.',
        },
        {
          title: 'Trending Save-The-Date Reels',
          description:
            'Vertical 9:16 4K Instagram reels plus high-resolution edited stills delivered quickly before your wedding invitations go out.',
        },
        {
          title: 'Gorakhpur & Heritage Venues',
          description:
            'Shoot locally at Nauka Vihar 2.0, Taramandal, Kushinagar resorts, or book destination pre-weddings in Varanasi, Lucknow, Udaipur, or Rishikesh.',
        },
      ]}
      packages={[
        {
          name: 'Gold Wedding + Pre-Wedding Option',
          price: '₹91,000',
          subtitle: 'Candid or Cinema Coverage',
          features: [
            'Candid OR Cinematic coverage tailored to your wedding vision',
            'Custom Album as per photography choice',
            '1 Complete Rasham Edited Videos',
            '1 Pen Drive + Traditional Highlight + Family Photo Frame',
          ],
        },
        {
          name: 'Diamond Royal Pre-Wed & Wedding',
          price: '₹1,20,000',
          subtitle: 'Complete Cinema Experience',
          recommended: true,
          features: [
            'Cinematic & Candid Director Crew + Aerial Drone',
            'Canvera Album + Premium Handcrafted Album',
            'Trending Reels, Cinematic Teaser & 4K Highlight',
            'Complete Rasham Video + Pen Drive + Family Photo Frame',
          ],
        },
        {
          name: 'Custom Couple / Pre-Wedding Session',
          price: 'Custom Quote',
          subtitle: 'Nauka Vihar or Outstation',
          features: [
            '4K Pre-Wedding Teaser + Instagram Reels',
            'Access to Studio Trail Gowns & Props',
            'Edited High-Resolution Couple Portraits',
            'Direct direction by R Sandeep (Outstation travel extra)',
          ],
        },
      ]}
      localVenuesTitle="Popular Pre-Wedding & Couple Shoot Locations Around Gorakhpur"
      localAreas={[
        'Nauka Vihar 2.0 (Gorakhpur)',
        'Ramgarh Tal Waterfront',
        'Taramandal Gardens',
        'Courtyard by Marriott Gorakhpur',
        'Kushinagar Heritage Temples & Parks',
        'Parth Resort Padrauna',
        'Ghats of Varanasi (Outstation)',
        'Heritage Lucknow (Outstation)',
      ]}
      faqs={[
        {
          question: 'Where is the best place for a pre-wedding shoot in Gorakhpur?',
          answer:
            'Nauka Vihar 2.0 near Ramgarh Tal, luxury hotel properties like Courtyard by Marriott / Sarovar Portico, and Kushinagar resort lawns are top pre-wedding spots in and around Gorakhpur.',
        },
        {
          question: 'Do you provide gowns and dresses for pre-wedding shoots in Gorakhpur?',
          answer:
            'Yes, R Sandeep Photography offers studio designer trailing gowns, ruffle dresses, and creative props so couples do not have to hunt separately for wardrobe.',
        },
      ]}
    />
  );
}
