import type { Metadata } from 'next';
import SeoSubpageShell from '@/components/SeoSubpageShell';
import { BUSINESS_INFO, buildPageMetadata } from '@/lib/seo';

const PATH = '/maternity-photoshoot-gorakhpur';

export const metadata: Metadata = buildPageMetadata({
  title: 'Maternity Photoshoot in Gorakhpur (₹6,500)',
  description:
    'Book Gorakhpur’s bestselling ₹6,500 Maternity Photoshoot at R Sandeep Photography. Includes candid & cinematic direction, high-end edited photos, Instagram reels, and designer maternity gowns & props.',
  path: PATH,
  keywords: [
    'Maternity Photoshoot in Gorakhpur',
    'Maternity Photographer Gorakhpur',
    'Baby Bump Photoshoot Gorakhpur',
    'Maternity Shoot Price in Gorakhpur',
    'Maternity Gown Studio Gorakhpur',
    'Newborn and Maternity Photography Gorakhpur',
  ],
});

export default function MaternityPhotoshootGorakhpurPage() {
  return (
    <SeoSubpageShell
      path={PATH}
      breadcrumbLabel="Maternity Photoshoot Gorakhpur"
      eyebrow="BESTSELLER PACKAGE • ₹6,500 ONLY"
      h1="Maternity Photoshoot in Gorakhpur — Only ₹6,500 with Designer Gowns & Reels"
      heroSummary="Celebrate motherhood with comfortable, gentle studio and outdoor maternity photography in Gorakhpur. Our all-inclusive ₹6,500 package covers candid & cinematic shooting, edited master portraits, trending reels, and studio maternity gowns & props."
      heroImage="/assets/images/founder/sandeep_with_bride.jpg"
      heroImageAlt="R Sandeep Photography Elegant Editorial & Maternity Portrait Direction in Gorakhpur"
      whatsappText="Hi Sandeep Ji, I want to book the ₹6,500 Maternity Shoot Package in Gorakhpur with gowns and reels."
      sectionTitle="Comfortable, Artistic & All-Inclusive Maternity Shoots in Gorakhpur"
      introParagraphs={[
        'Expecting mothers across Gorakhpur deserve portraits that feel graceful, relaxed, and timeless — without worrying about buying expensive maternity gowns that will only be worn once. At R Sandeep Photography in Golghar, we stock floating ruffle train gowns, velvet trail dresses, and soft floral props right at our studio.',
        'At just ₹6,500, our signature Maternity Shoot Special gives families the complete modern experience: candid and cinematic camera direction, skin-natural color retouching on edited master photos, plus vertical Instagram reels set to emotional music.',
        'We guide every pose thoughtfully for mother-to-be comfort — whether at our controlled Golghar studio lighting setup or serene golden-hour outdoor spots in Gorakhpur and Siswa Bazar, Maharajganj.',
      ]}
      highlights={[
        {
          title: 'Designer Maternity Gowns Included',
          description:
            'Choose from flattering pastel blue ruffle trains, crimson velvet gowns, and maternity silhouettes already available in-studio.',
        },
        {
          title: 'Candid Photos + Trending Reels',
          description:
            'Receive both frame-worthy high-resolution edited photographs and crisp vertical Instagram reels to share with family.',
        },
        {
          title: 'Flat ₹6,500 Honest Pricing',
          description:
            'Zero surprise gown fees or hidden editing markups — the complete maternity package is priced clearly at ₹6,500.',
        },
        {
          title: 'Comfortable, Paced Direction',
          description:
            'Patient studio and outdoor direction ensuring expecting mothers and partners feel relaxed throughout every shot.',
        },
      ]}
      packages={[
        {
          name: 'Maternity Shoot Special',
          price: '₹6,500',
          subtitle: 'Candid, Cinema, Gowns & Reels',
          recommended: true,
          features: [
            'Candid & Cinematic Creative Direction',
            'High-End Edited Master Photos',
            'Trending Instagram Reels Included',
            'Studio Designer Maternity Gown & Props Included',
            'Available in Gorakhpur (Golghar) & Maharajganj',
          ],
        },
        {
          name: 'Baby Milestone & Birthday Follow-Up',
          price: 'Custom Package',
          subtitle: 'First Birthday & Cradle Shoots',
          features: [
            'Cradle ceremony & newborn milestone coverage',
            'First birthday highlight video & candid stills',
            'Family portrait framing & custom album options',
          ],
        },
        {
          name: 'Silver Family Event Coverage',
          price: '₹51,000',
          subtitle: 'Full Function Traditional Set',
          features: [
            'Traditional Photography & Videography',
            "Sheet's Standard Album + 1 Pen Drive",
            '1 Complete Rasham Edited Video + Family Photo Frame',
          ],
        },
      ]}
      localVenuesTitle="Serving Expecting Families Across Gorakhpur & Nearby Towns"
      localAreas={[
        ...BUSINESS_INFO.gorakhpurAreas.slice(0, 10),
        'Maharajganj',
        'Siswa Bazar',
        'Padrauna',
        'Deoria',
      ]}
      faqs={[
        {
          question: 'How much does a maternity photoshoot cost at R Sandeep Photography Gorakhpur?',
          answer:
            'Our complete Maternity Shoot package in Gorakhpur is ₹6,500, including candid & cinematic shooting, edited photos, Instagram reels, and studio maternity gown & props.',
        },
        {
          question: 'Which month of pregnancy is best for a maternity shoot in Gorakhpur?',
          answer:
            'Between the 7th and 8th month (28 to 34 weeks) is ideal because the baby bump photographs beautifully while you are still comfortable moving and posing.',
        },
        {
          question: 'Are maternity gowns and props really included in ₹6,500?',
          answer:
            'Yes! Our Golghar (Gorakhpur) and Siswa Bazar studios provide designer maternity gowns and creative props as part of the package so you do not have to buy gowns separately.',
        },
      ]}
    />
  );
}
