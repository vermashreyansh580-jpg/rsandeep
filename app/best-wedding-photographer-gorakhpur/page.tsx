import type { Metadata } from 'next';
import SeoSubpageShell from '@/components/SeoSubpageShell';
import { BUSINESS_INFO, buildPageMetadata } from '@/lib/seo';

const PATH = '/best-wedding-photographer-gorakhpur';

export const metadata: Metadata = buildPageMetadata({
  title: 'Best Wedding Photographer in Gorakhpur',
  description:
    'Book R Sandeep Photography, the best wedding photographer in Gorakhpur (Golghar). Silver ₹51,000, Gold ₹91,000 & Diamond ₹1,20,000 wedding packages with Canvera albums, drone 4K highlights, and reels.',
  path: PATH,
  keywords: [
    'Best Wedding Photographer in Gorakhpur',
    'Best Photographer in Gorakhpur',
    'Candid Photographer Gorakhpur',
    'Wedding Cinematography Gorakhpur',
    'Golghar Wedding Photographer',
    'Wedding Photography Price in Gorakhpur',
    'Royal Wedding Cinema Gorakhpur',
  ],
});

export default function BestWeddingPhotographerGorakhpurPage() {
  return (
    <SeoSubpageShell
      path={PATH}
      breadcrumbLabel="Best Wedding Photographer in Gorakhpur"
      eyebrow="HEAD OFFICE: GOLGHAR, GORAKHPUR"
      h1="Best Wedding Photographer in Gorakhpur — R Sandeep Photography"
      heroSummary="Renowned across Golghar, Civil Lines, Taramandal, and Purvanchal for unscripted candid storytelling, 4K drone cinema, and luxury Canvera albums. Personally led by State Photography Association Awardee R Sandeep with 10+ years of ground expertise."
      heroImage="/assets/images/founder/sandeep_camera_action.jpg"
      heroImageAlt="R Sandeep operating flagship Nikon cinema gear — Best Wedding Photographer in Gorakhpur"
      whatsappText="Hi Sandeep Ji, I found your Gorakhpur wedding photography page and want to discuss wedding coverage packages."
      sectionTitle="Why Families Choose R Sandeep Photography in Gorakhpur"
      introParagraphs={[
        'Finding a reliable, creative wedding photographer in Gorakhpur means balancing artistic storytelling with rock-solid execution across chaotic Haldi, Mehendi, Varmala, and dawn Pheras. At R Sandeep Photography (Pratap Market near Ganesh Chowk, Golghar), we bring 187+ completed wedding films and custom cinematic color grading to every celebration.',
        'Whether your wedding is hosted at Courtyard by Marriott Gorakhpur, Radisson Blu, Sarovar Portico (AD Mall), Nirvana Sarovar Portico, or a family mandapam in Mohaddipur, Rustampur, or Gorakhnath, R Sandeep personally leads on-ground cinematography and supervises post-production.',
        'All 3 wedding packages — Silver Traditional (₹51,000), Gold Candid or Cinema (₹91,000), and Diamond Royal Cinema (₹1,20,000) — include our 5 guaranteed deliverables: Sheet’s Standard Album, 1 Complete Rasham Edited Video, 1 High-Speed Pen Drive, 1 Traditional Highlight, and 1 Luxury Family Photo Frame.',
      ]}
      highlights={[
        {
          title: 'Golghar Studio Accessibility',
          description:
            'Visit our central Gorakhpur studio at Shop No. 3, Pratap Market near Ganesh Chowk, Golghar to inspect sample Canvera albums, frames, and 4K cinema films in person.',
        },
        {
          title: 'State Awardee & Digitek Certified',
          description:
            'Honored by the State Photography & Videography Association and certified by Digitek & Viltrox using flagship Nikon Z Cinema cameras and prime lenses.',
        },
        {
          title: 'Transparent Packages from ₹51,000',
          description:
            'Clear upfront rate card covering Traditional, Candid, Cinematic 4K, Drone, Instagram Reels, Teasers, and Canvera + Premium Albums.',
        },
        {
          title: 'Multi-Venue Crew Coordination',
          description:
            'Seamless simultaneous bride-side and groom-side crew coverage across Gorakhpur venues, Maharajganj, Padrauna, Kushinagar, Deoria, and destination locations.',
        },
      ]}
      packages={[
        {
          name: 'Silver Traditional',
          price: '₹51,000',
          subtitle: 'Traditional Photo & Video',
          features: [
            'Traditional Photography & Traditional Videography',
            "Sheet's Standard Album",
            '1 Complete Rasham Edited Videos',
            '1 High-Speed Pen Drive',
            '1 Traditional Highlight + 1 Family Photo Frame',
          ],
        },
        {
          name: 'Gold Candid / Cinema',
          price: '₹91,000',
          subtitle: 'Candid or Cinematic Choice',
          features: [
            'Candid OR Cinematic coverage as per choice',
            'Standard Album as per photography choice',
            '1 Complete Rasham Edited Videos',
            '1 High-Speed Pen Drive',
            '1 Traditional Highlight + 1 Family Photo Frame',
          ],
        },
        {
          name: 'Diamond Royal Cinema',
          price: '₹1,20,000',
          subtitle: 'Complete Luxury Solution',
          recommended: true,
          features: [
            'Cinematic & Candid + Aerial 4K Drone',
            'Canvera Album + Premium Handcrafted Album',
            'Trending Reels, Teaser & 4K Highlight Film',
            '1 Complete Rasham Video + 1 Pen Drive',
            '1 Traditional Highlight + 1 Family Photo Frame',
          ],
        },
      ]}
      localVenuesTitle="Gorakhpur Neighborhoods & Premier Wedding Venues We Serve"
      localAreas={[
        ...BUSINESS_INFO.gorakhpurAreas,
        'Courtyard by Marriott Gorakhpur',
        'Radisson Blu Gorakhpur',
        'Sarovar Portico (AD Mall)',
        'Nirvana Sarovar Portico',
      ]}
      faqs={[
        {
          question: 'Which is the best wedding photography studio in Golghar, Gorakhpur?',
          answer:
            'R Sandeep Photography at Shop No. 3, Pratap Market near Ganesh Chowk, Golghar, Gorakhpur (273001) offers complete traditional, candid, and 4K cinematic wedding coverage led by founder R Sandeep.',
        },
        {
          question: 'What is included in the ₹1,20,000 Diamond Wedding Package in Gorakhpur?',
          answer:
            'The Diamond Royal Cinema package includes Cinematic & Candid photography, Aerial 4K Drone, Canvera + Premium Album, Trending Instagram Reels, Cinematic Teaser, 4K Highlight Film, plus Sheet Standard Album, 1 Complete Rasham Edited Video, 1 Pen Drive, 1 Traditional Highlight, and 1 Family Photo Frame.',
        },
        {
          question: 'How early should we book wedding photography dates in Gorakhpur?',
          answer:
            'Peak Uttar Pradesh wedding lagan dates book out 2–4 months in advance. Dates are locked upon a 40% advance booking retainer via studio visit or WhatsApp (+91 9415362280).',
        },
      ]}
    />
  );
}
