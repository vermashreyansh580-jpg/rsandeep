import type { Metadata } from 'next';
import SeoSubpageShell from '@/components/SeoSubpageShell';
import { BUSINESS_INFO, buildPageMetadata } from '@/lib/seo';

const PATH = '/maharajganj-siswa-bazar-photographer';

export const metadata: Metadata = buildPageMetadata({
  title: 'Best Photographer in Maharajganj & Siswa Bazar',
  description:
    'Visit R Sandeep Photography branch in Siswa Bazar, Bijapur near Sugar Factory, Maharajganj. Serving Padrauna, Kushinagar, Nichlaul & Gorakhpur with 4K wedding films, Canvera albums & ₹6,500 maternity shoots.',
  path: PATH,
  keywords: [
    'Best Photographer in Maharajganj',
    'Wedding Photographer Siswa Bazar',
    'Photographer in Padrauna Kushinagar',
    'R Sandeep Photography Maharajganj',
    'Candid Photographer Maharajganj',
    'Maternity Shoot Siswa Bazar',
  ],
});

export default function MaharajganjSiswaPhotographerPage() {
  return (
    <SeoSubpageShell
      path={PATH}
      breadcrumbLabel="Maharajganj & Siswa Bazar Studio"
      eyebrow="BRANCH OFFICE: SISWA BAZAR, MAHARAJGANJ"
      h1="Best Wedding Photographer in Maharajganj, Siswa Bazar & Padrauna"
      heroSummary="Bringing Gorakhpur’s top-tier 4K wedding cinema, candid bridal portraiture, aerial drone teams, and studio designer gowns directly to Siswa Bazar, Bijapur, Maharajganj, Padrauna, Kushinagar, and Deoria."
      heroImage="/assets/images/founder/sandeep_award_trophy.jpg"
      heroImageAlt="R Sandeep Receiving State Photography Award — Serving Maharajganj, Siswa Bazar & Gorakhpur"
      whatsappText="Hi Sandeep Ji, I want to visit or book through your Siswa Bazar / Maharajganj branch for an upcoming event."
      sectionTitle="Direct Local Studio in Siswa Bazar, Maharajganj + Full Purvanchal Coverage"
      introParagraphs={[
        'Couples in Maharajganj, Siswa Bazar, Kaptanganj, Padrauna, and Kushinagar no longer need to commute hours just to meet an award-winning photography team. Our dedicated Maharajganj Branch Office at Siswa Bazar, Bijapur near Sugar Factory connects local families straight to R Sandeep’s main Gorakhpur production pipeline.',
        'Whether your engagement or wedding is at Hotel Le Grand by Savvy (Siswa/Maharajganj), Parth Resort (Padrauna), or a traditional village and town celebration, we deploy full 4K cinema rigs, candid specialists, drones, and trained editing teams with identical quality standards.',
        'Stop by either our Siswa Bazar branch or our Golghar, Gorakhpur Head Office to review Canvera albums, family frames, trailing gowns, and available wedding dates.',
      ]}
      highlights={[
        {
          title: 'Local Siswa Bazar Branch',
          description:
            'Conveniently located at Siswa Bazar, Bijapur near Sugar Factory, Maharajganj (UP 273163) for in-person album previews and bookings.',
        },
        {
          title: 'Dual-Studio Backup & Crew',
          description:
            'Seamless coordination between our Maharajganj and Golghar, Gorakhpur studios guarantees zero equipment shortages and timely edits.',
        },
        {
          title: 'Same Transparent Rate Card',
          description:
            'Silver Traditional (₹51,000), Gold Candid/Cinema (₹91,000), Diamond Royal Cinema (₹1,20,000), and Maternity Special (₹6,500).',
        },
        {
          title: 'Kushinagar & Deoria Ready',
          description:
            'Frequent on-site wedding teams covering Padrauna, Kasaya, Tamkuhi, Khalilabad, Basti, and Deoria.',
        },
      ]}
      packages={[
        {
          name: 'Silver Traditional',
          price: '₹51,000',
          subtitle: 'Maharajganj & Siswa Standard',
          features: [
            'Traditional Photography & Traditional Videography',
            "Sheet's Standard Album",
            '1 Complete Rasham Edited Video + 1 Pen Drive',
            '1 Traditional Highlight + 1 Family Photo Frame',
          ],
        },
        {
          name: 'Gold Candid / Cinema',
          price: '₹91,000',
          subtitle: 'Candid or Cinema Choice',
          features: [
            'Candid OR Cinematic coverage as per choice',
            'Standard Album as per choice + 1 Pen Drive',
            '1 Complete Rasham Video + Highlight + Photo Frame',
          ],
        },
        {
          name: 'Diamond Royal Cinema',
          price: '₹1,20,000',
          subtitle: 'Canvera + Drone + Reels',
          recommended: true,
          features: [
            'Cinematic & Candid + Aerial 4K Drone',
            'Canvera Album + Premium Handcrafted Album',
            'Reels, Teaser, 4K Highlight + Complete Rasham Video',
            'Pen Drive + Traditional Highlight + Family Photo Frame',
          ],
        },
      ]}
      localVenuesTitle="Towns & Venues Covered from Our Maharajganj & Gorakhpur Studios"
      localAreas={[
        'Siswa Bazar',
        'Maharajganj',
        'Padrauna',
        'Kushinagar',
        'Kaptanganj',
        'Nichlaul',
        'Deoria',
        'Gorakhpur (Golghar Head Office)',
        'Hotel Le Grand by Savvy',
        'Parth Resort Padrauna',
        ...BUSINESS_INFO.purvanchalCities.slice(-4),
      ]}
      faqs={[
        {
          question: 'Where is R Sandeep Photography located in Siswa Bazar / Maharajganj?',
          answer:
            'Our Maharajganj Branch Office is at Siswa Bazar, Bijapur near Sugar Factory, Maharajganj, Uttar Pradesh 273163 (+91 95513561713 / +91 9415362280).',
        },
        {
          question: 'Does R Sandeep Photography cover weddings in Padrauna and Kushinagar?',
          answer:
            'Yes, we frequently film grand weddings and resort celebrations across Padrauna (including Parth Resort), Kushinagar, Deoria, Khalilabad, and Basti.',
        },
      ]}
    />
  );
}
