export interface SeedSettings {
  brandName: string;
  tagline: string;
  heroHeading: string;
  heroSubheading: string;
  aboutHeading: string;
  aboutBody: string;
  aboutExtended: string;
  founderName: string;
  founderRole: string;
  founderQuote: string;
  founderBio: string;
  primaryPhone: string;
  secondaryPhone: string;
  maharajganjPhone: string;
  whatsappNumber: string;
  email: string;
  instagramUrl: string;
  instagramHandle: string;
  youtubeUrl: string;
  facebookUrl: string;
  gorakhpurAddress: string;
  gorakhpurMapsUrl: string;
  maharajganjAddress: string;
  maharajganjMapsUrl: string;
  heroVideoUrl: string;
  logoUrl: string;
  domainUrl: string;
  alternateDomain: string;
  experienceYears: string;
  filmsDelivered: string;
  instagramFollowers: string;
  serviceAreas: string;
}

export const INITIAL_SETTINGS: SeedSettings = {
  brandName: 'R Sandeep Photography',
  tagline: 'A Complete Wedding Solution',
  heroHeading: 'Best Wedding Photographer & 4K Cinema in Gorakhpur',
  heroSubheading: 'Golghar, Gorakhpur · Siswa Bazar, Maharajganj · Serving All of Purvanchal',
  aboutHeading: 'About Us',
  aboutBody:
    'R Sandeep Photography is a premier wedding photography and 4K candid cinematography studio headquartered in Golghar, Gorakhpur, with a dedicated branch office in Siswa Bazar, Maharajganj. Led personally by founder R Sandeep — State Photography & Videography Association Awardee and Digitek & Viltrox certified cinematographer — our team has crafted over 187 wedding films across Gorakhpur, Deoria, Kushinagar, Padrauna, Varanasi, and Lucknow.',
  aboutExtended:
    'Every wedding is a once-in-a-lifetime story that deserves honest emotions, unhurried framing, and cinema-grade color science. From Nauka Vihar sunset pre-weddings and designer maternity shoots to regal bridal portraits and grand mandapam coverage with flagship Nikon Z Cinema optics, R Sandeep personally leads on-ground direction and final film grading for every celebration.',
  founderName: 'R Sandeep',
  founderRole: 'Founder, Lead Cinematographer & Director',
  founderQuote:
    'Wedding cinema is not about forced poses — it is the soul of authentic human emotion preserved forever.',
  founderBio:
    'With over 10+ years of dedicated professional mastery documenting grand weddings across Gorakhpur, Maharajganj, Siswa Bazar, and destination venues across Uttar Pradesh, R Sandeep is honored by the State Photography & Videography Association UP and certified by Digitek & Viltrox.',
  primaryPhone: '+91 94153 62280',
  secondaryPhone: '+91 9936814197',
  maharajganjPhone: '+91 94153 62280',
  whatsappNumber: '919415362280',
  email: 'rsandeepphotography@gmail.com',
  instagramUrl: 'https://www.instagram.com/rsandeepphotography',
  instagramHandle: '@rsandeepphotography',
  youtubeUrl: 'https://www.youtube.com/@rsandeepphotography9661',
  facebookUrl: 'https://www.instagram.com/rsandeepphotography',
  gorakhpurAddress: 'Shop No. 3, Pratap Market, near Ganesh Chowk, Golghar, Gorakhpur, Uttar Pradesh 273001',
  gorakhpurMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pratap+Market+Ganesh+Chowk+Golghar+Gorakhpur+273001',
  maharajganjAddress: 'Siswa Bazar, Bijapur near Sugar Factory, Maharajganj, Uttar Pradesh 273163',
  maharajganjMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Siswa+Bazar+Bijapur+Maharajganj+273163',
  heroVideoUrl: '/assets/video/hero_bg.mp4',
  logoUrl: '/assets/images/logo.png',
  domainUrl: 'https://rsandeepphotography.com',
  alternateDomain: '',
  experienceYears: '10+',
  filmsDelivered: '187+',
  instagramFollowers: '10K+',
  serviceAreas:
    'Golghar, Civil Lines, Nauka Vihar (Ramgarh Tal), Taramandal, Betiahata, Mohaddipur, Rustampur, Gorakhnath, Shahpur, Medical College Road (BRD), Khorabar, Kunraghat, Rapti Nagar, Courtyard by Marriott Gorakhpur, Radisson Blu Gorakhpur, Sarovar Portico (AD Mall), Nirvana Sarovar Portico, Siswa Bazar, Maharajganj, Padrauna, Kushinagar, Deoria, Khalilabad, Basti, Varanasi, Ayodhya, Lucknow',
};

export interface SeedPhoto {
  title: string;
  category: 'Bridal' | 'Maternity' | 'Studio & Awards' | 'Wedding & Reception' | 'Haldi Ceremony' | 'Hero';
  url: string;
  alt: string;
  isHero: number;
  sortOrder: number;
}

export const INITIAL_PHOTOS: SeedPhoto[] = [
  // Landscape real bridal photos (2048x1363) — ideal for full-bleed Hero slider!
  {
    title: 'Crimson Spotlight Bridal Portrait',
    category: 'Bridal',
    url: '/assets/images/real/real_26_studio_frame_6767_16.jpg',
    alt: 'Royal Indian bride portrait in dramatic crimson lighting by R Sandeep Photography, best wedding photographer in Gorakhpur',
    isHero: 1,
    sortOrder: 1,
  },
  {
    title: 'Velvet Veil Candid Smile',
    category: 'Bridal',
    url: '/assets/images/real/real_25_studio_frame_6766_10.jpg',
    alt: 'Candid Indian bride smiling behind red embroidered dupatta captured in Gorakhpur by R Sandeep Photography',
    isHero: 1,
    sortOrder: 2,
  },
  {
    title: 'Golden Jewellery & Dupatta Framing',
    category: 'Bridal',
    url: '/assets/images/real/real_27_studio_frame_6769_7.jpg',
    alt: 'Bridal portrait holding embroidered crimson veil with kundan jewellery — R Sandeep Photography Gorakhpur',
    isHero: 1,
    sortOrder: 3,
  },
  {
    title: 'Mehndi Hands & Bridal Chooda Detail',
    category: 'Bridal',
    url: '/assets/images/real/real_35_studio_frame_7021_1.jpg',
    alt: 'Close-up bridal mehndi hands, custom chooda and statement rings photographed by R Sandeep Photography Gorakhpur',
    isHero: 1,
    sortOrder: 4,
  },
  {
    title: 'Signature Veil Reveal Moment',
    category: 'Bridal',
    url: '/assets/images/real/real_31_studio_frame_6801_6.jpg',
    alt: 'Editorial Indian bridal veil reveal shot at wedding ceremony in Gorakhpur by R Sandeep Photography',
    isHero: 1,
    sortOrder: 5,
  },
  // More real Bridal studio frames
  {
    title: 'Royal Red Lehenga Portrait I',
    category: 'Bridal',
    url: '/assets/images/real/real_15_studio_frame_6724_20.jpg',
    alt: 'Traditional bridal lehenga portrait by R Sandeep Photography in Golghar Gorakhpur',
    isHero: 0,
    sortOrder: 6,
  },
  {
    title: 'Royal Red Lehenga Portrait II',
    category: 'Bridal',
    url: '/assets/images/real/real_16_studio_frame_6728_8.jpg',
    alt: 'Fine-art bridal candid frame captured by R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 7,
  },
  {
    title: 'Bridal Grace & Heritage Gold',
    category: 'Bridal',
    url: '/assets/images/real/real_17_studio_frame_6735_3.jpg',
    alt: 'Indian bride with heritage gold jewellery photographed in Gorakhpur',
    isHero: 0,
    sortOrder: 8,
  },
  {
    title: 'Regal Dupatta Drape',
    category: 'Bridal',
    url: '/assets/images/real/real_18_studio_frame_6736_14.jpg',
    alt: 'Bridal studio portrait with embroidered dupatta by R Sandeep Photography',
    isHero: 0,
    sortOrder: 9,
  },
  {
    title: 'Intimate Bridal Close-Up',
    category: 'Bridal',
    url: '/assets/images/real/real_19_studio_frame_6738_18.jpg',
    alt: 'Close-up bridal makeup and nath detail by R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 10,
  },
  {
    title: 'Classic Bridal Poise',
    category: 'Bridal',
    url: '/assets/images/real/real_20_studio_frame_6740_5.jpg',
    alt: 'Classic wedding portrait of bride in red velvet lehenga — Gorakhpur',
    isHero: 0,
    sortOrder: 11,
  },
  {
    title: 'Bridal Elegance & Nath Detail',
    category: 'Bridal',
    url: '/assets/images/real/real_21_studio_frame_6747_17.jpg',
    alt: 'Candid Indian bride portrait with intricate nath and kundan jewellery',
    isHero: 0,
    sortOrder: 12,
  },
  {
    title: 'Crimson Bridal Glamour',
    category: 'Bridal',
    url: '/assets/images/real/real_22_studio_frame_6749_13.jpg',
    alt: 'Editorial bridal glamour portrait shot in Gorakhpur by R Sandeep Photography',
    isHero: 0,
    sortOrder: 13,
  },
  {
    title: 'Embroidered Lehenga Still',
    category: 'Bridal',
    url: '/assets/images/real/real_23_studio_frame_6758_15.jpg',
    alt: 'Detailed lehenga embroidery and bridal posture in Gorakhpur wedding',
    isHero: 0,
    sortOrder: 14,
  },
  {
    title: 'Warm Golden Hour Bride',
    category: 'Bridal',
    url: '/assets/images/real/real_24_studio_frame_6765_9.jpg',
    alt: 'Warm lighting bridal portrait by R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 15,
  },
  {
    title: 'Kundan & Kaleera Craft',
    category: 'Bridal',
    url: '/assets/images/real/real_28_studio_frame_6771_19.jpg',
    alt: 'Bridal kaleera and bangle detail photography in Gorakhpur',
    isHero: 0,
    sortOrder: 16,
  },
  {
    title: 'Editorial Bridal Study I',
    category: 'Bridal',
    url: '/assets/images/real/real_29_studio_frame_6773_2.jpg',
    alt: 'High-resolution bridal portrait by R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 17,
  },
  {
    title: 'Editorial Bridal Study II',
    category: 'Bridal',
    url: '/assets/images/real/real_30_studio_frame_6775_21.jpg',
    alt: 'Signature bridal framing by R Sandeep Photography in Gorakhpur',
    isHero: 0,
    sortOrder: 18,
  },
  {
    title: 'Bridal Radiance Portrait',
    category: 'Bridal',
    url: '/assets/images/real/real_32_studio_frame_6856_4.jpg',
    alt: 'Radiant bridal smile captured by R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 19,
  },
  {
    title: 'Timeless Bridal Frame I',
    category: 'Bridal',
    url: '/assets/images/real/real_33_studio_frame_6905_22.jpg',
    alt: 'Timeless wedding portrait in Gorakhpur by R Sandeep Photography',
    isHero: 0,
    sortOrder: 20,
  },
  {
    title: 'Timeless Bridal Frame II',
    category: 'Bridal',
    url: '/assets/images/real/real_34_studio_frame_6971_12.jpg',
    alt: 'Fine-art bridal portrait captured in Gorakhpur by R Sandeep Photography',
    isHero: 0,
    sortOrder: 21,
  },
  {
    title: 'Royal Heritage Finale',
    category: 'Bridal',
    url: '/assets/images/real/real_36_studio_frame_7077_11.jpg',
    alt: 'Signature bridal wedding photograph — R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 22,
  },
  // Real Maternity Shoot frames extracted from R Sandeep Photography
  {
    title: 'Evening Maternity Couple Frame',
    category: 'Maternity',
    url: '/assets/images/real/real_01_studio_frame_7932_12.jpg',
    alt: 'Outdoor maternity photoshoot in white ruffle gown by R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 23,
  },
  {
    title: 'White Gown Maternity Story I',
    category: 'Maternity',
    url: '/assets/images/real/real_02_studio_frame_7983_10.jpg',
    alt: 'Maternity photography session with designer gown in Gorakhpur',
    isHero: 0,
    sortOrder: 24,
  },
  {
    title: 'Mommy To Be Prop Collage',
    category: 'Maternity',
    url: '/assets/images/real/real_03_studio_frame_8034_13.jpg',
    alt: 'Creative maternity photoshoot with props and floral crown — R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 25,
  },
  {
    title: 'Motherhood Glow Portrait',
    category: 'Maternity',
    url: '/assets/images/real/real_04_studio_frame_8087_14.jpg',
    alt: 'Candid motherhood glow maternity portrait in Gorakhpur',
    isHero: 0,
    sortOrder: 26,
  },
  {
    title: 'Outdoor Maternity Editorial',
    category: 'Maternity',
    url: '/assets/images/real/real_05_studio_frame_8141_4.jpg',
    alt: 'Editorial maternity photo layout captured in Gorakhpur by R Sandeep Photography',
    isHero: 0,
    sortOrder: 27,
  },
  {
    title: 'Soft Light Maternity Session',
    category: 'Maternity',
    url: '/assets/images/real/real_06_studio_frame_8196_2.jpg',
    alt: 'Soft light maternity couple photography — Gorakhpur studio',
    isHero: 0,
    sortOrder: 28,
  },
  {
    title: 'Couple Maternity Milestone I',
    category: 'Maternity',
    url: '/assets/images/real/real_07_studio_frame_8235_6.jpg',
    alt: 'Couple celebrating pregnancy milestone with R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 29,
  },
  {
    title: 'Couple Maternity Milestone II',
    category: 'Maternity',
    url: '/assets/images/real/real_08_studio_frame_8273_9.jpg',
    alt: 'Intimate maternity session by R Sandeep Photography in Gorakhpur',
    isHero: 0,
    sortOrder: 30,
  },
  {
    title: 'Designer Gown Maternity Look',
    category: 'Maternity',
    url: '/assets/images/real/real_09_studio_frame_8314_1.jpg',
    alt: 'Designer maternity gown photoshoot available at R Sandeep Studio Gorakhpur',
    isHero: 0,
    sortOrder: 31,
  },
  {
    title: 'Classic Maternity Silhouette',
    category: 'Maternity',
    url: '/assets/images/real/real_10_studio_frame_8348_5.jpg',
    alt: 'Maternity silhouette portrait by R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 32,
  },
  {
    title: 'Garden Maternity Celebration',
    category: 'Maternity',
    url: '/assets/images/real/real_11_studio_frame_8386_7.jpg',
    alt: 'Garden outdoor maternity photography in Gorakhpur',
    isHero: 0,
    sortOrder: 33,
  },
  {
    title: 'Pure Joy Maternity Frame',
    category: 'Maternity',
    url: '/assets/images/real/real_12_studio_frame_8459_11.jpg',
    alt: 'Joyful maternity photography session by R Sandeep Photography',
    isHero: 0,
    sortOrder: 34,
  },
  {
    title: 'Serene Maternity Portrait',
    category: 'Maternity',
    url: '/assets/images/real/real_13_studio_frame_8513_3.jpg',
    alt: 'Serene motherhood portrait in white gown — Gorakhpur',
    isHero: 0,
    sortOrder: 35,
  },
  {
    title: 'Maternity Keepsake Series',
    category: 'Maternity',
    url: '/assets/images/real/real_14_studio_frame_8544_8.jpg',
    alt: 'Maternity keepsake album series by R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 36,
  },
  // Real Founder, Awards & Behind-the-Scenes
  {
    title: 'Behind the Nikon Z Cinema Rig',
    category: 'Studio & Awards',
    url: '/assets/images/founder/sandeep_camera_action.jpg',
    alt: 'Lead cinematographer R Sandeep operating flagship Nikon telephoto camera rig in Gorakhpur',
    isHero: 0,
    sortOrder: 37,
  },
  {
    title: 'State Photography Association Award',
    category: 'Studio & Awards',
    url: '/assets/images/founder/sandeep_award_trophy.jpg',
    alt: 'R Sandeep receiving State Photography & Videography Association UP stage award',
    isHero: 0,
    sortOrder: 38,
  },
  {
    title: 'Digitek & Viltrox Certification',
    category: 'Studio & Awards',
    url: '/assets/images/founder/sandeep_award_certificate.jpg',
    alt: 'Official Certificate of Appreciation by Digitek & Viltrox to R Sandeep Photography',
    isHero: 0,
    sortOrder: 39,
  },
  {
    title: 'Nikon Z Cinema Presentation',
    category: 'Studio & Awards',
    url: '/assets/images/founder/sandeep_nikon_cinema.jpg',
    alt: 'Nikon Z Cinema Born Cinematic presentation attended by R Sandeep Photography',
    isHero: 0,
    sortOrder: 40,
  },
  {
    title: 'On-Ground Bridal Direction',
    category: 'Studio & Awards',
    url: '/assets/images/founder/sandeep_with_bride.jpg',
    alt: 'On-ground bridal cinematography and direction by R Sandeep in Gorakhpur',
    isHero: 0,
    sortOrder: 41,
  },
  {
    title: 'Client Happiness & Trust',
    category: 'Studio & Awards',
    url: '/assets/images/founder/sandeep_client_thumbsup.jpg',
    alt: 'Happy wedding clients giving thumbs up to R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 42,
  },
  // Newly uploaded real Bridal portraits
  {
    title: 'Jaimala Bridal Smile Portrait',
    category: 'Bridal',
    url: '/assets/images/real/bridal_01_jaimala_smile_portrait.jpg',
    alt: 'Smiling Indian bride in red lehenga and yellow dupatta during jaimala in Gorakhpur by R Sandeep Photography',
    isHero: 0,
    sortOrder: 43,
  },
  {
    title: 'Royal Red Bridal Shoot Collage',
    category: 'Bridal',
    url: '/assets/images/real/bridal_02_royal_red_collage.jpg',
    alt: 'Editorial red bridal portrait collage with kundan jewellery and veil by R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 44,
  },
  // Wedding & Reception (New Category)
  {
    title: 'Romantic Stage Dance Dip',
    category: 'Wedding & Reception',
    url: '/assets/images/real/wedding_01_stage_dance_dip.jpg',
    alt: 'Wedding couple romantic stage dance dip in hot pink lehenga and ivory sherwani — R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 45,
  },
  {
    title: 'Reception Couple Embrace Portrait',
    category: 'Wedding & Reception',
    url: '/assets/images/real/wedding_02_couple_embrace_portrait.jpg',
    alt: 'Reception couple portrait in purple gown and maroon bandhgala by R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 46,
  },
  {
    title: 'Evening Reception Couple Frame',
    category: 'Wedding & Reception',
    url: '/assets/images/real/wedding_03_reception_couple_standing.jpg',
    alt: 'Couple posing together at evening wedding reception in Gorakhpur by R Sandeep Photography',
    isHero: 0,
    sortOrder: 47,
  },
  {
    title: 'Traditional Mandap Pheras Ritual',
    category: 'Wedding & Reception',
    url: '/assets/images/real/wedding_04_mandap_pheras_ritual.jpg',
    alt: 'Traditional Hindu wedding pheras ritual under decorated mandap captured by R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 48,
  },
  // Haldi Ceremony (New Category)
  {
    title: 'Groom Lotus Bowl Haldi Celebration',
    category: 'Haldi Ceremony',
    url: '/assets/images/real/haldi_01_groom_lotus_family.jpg',
    alt: 'Groom in yellow kurta seated in golden lotus bowl surrounded by smiling family at Haldi ceremony — R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 49,
  },
  {
    title: 'Bride Haldi Shower with Family',
    category: 'Haldi Ceremony',
    url: '/assets/images/real/haldi_02_bride_turmeric_shower.jpg',
    alt: 'Joyful family showering turmeric and blessings on bride during Haldi ceremony in Gorakhpur — R Sandeep Photography',
    isHero: 0,
    sortOrder: 50,
  },
  {
    title: 'Candid Haldi Water Splash Moment',
    category: 'Haldi Ceremony',
    url: '/assets/images/real/haldi_03_candid_water_pour.jpg',
    alt: 'Candid Haldi ceremony moment with turmeric water poured over groom while bride laughs — R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 51,
  },
  {
    title: 'Haldi Couple Celebration Pose',
    category: 'Haldi Ceremony',
    url: '/assets/images/real/haldi_04_couple_celebration_arms_up.jpg',
    alt: 'Happy bride and groom in yellow outfits and sunglasses celebrating Haldi ceremony in Gorakhpur',
    isHero: 0,
    sortOrder: 52,
  },
  {
    title: 'Friends Lifting Groom at Haldi',
    category: 'Haldi Ceremony',
    url: '/assets/images/real/haldi_05_groom_lifted_friends.jpg',
    alt: 'Groom lifted by friends holding Bhaiya Ji Smile prop during lively Haldi celebration — R Sandeep Photography',
    isHero: 0,
    sortOrder: 53,
  },
  {
    title: 'Festive Yellow Haldi Portrait',
    category: 'Haldi Ceremony',
    url: '/assets/images/real/haldi_06_bride_sister_yellow_portrait.jpg',
    alt: 'Portrait in embroidered yellow festive attire and sunglasses at Haldi ceremony — R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 54,
  },
  {
    title: 'Groom at Floral Haldi Backdrop',
    category: 'Haldi Ceremony',
    url: '/assets/images/real/haldi_07_groom_floral_backdrop.jpg',
    alt: 'Groom covered in turmeric seated before floral Haldi backdrop in Gorakhpur by R Sandeep Photography',
    isHero: 0,
    sortOrder: 55,
  },
  {
    title: 'Family Sunglasses Haldi Group',
    category: 'Haldi Ceremony',
    url: '/assets/images/real/haldi_08_family_sunglasses_group.jpg',
    alt: 'Family wearing yellow attire and sunglasses posing cheerfully at Haldi ceremony — R Sandeep Photography',
    isHero: 0,
    sortOrder: 56,
  },
  {
    title: 'Grand Family Haldi Props Photo',
    category: 'Haldi Ceremony',
    url: '/assets/images/real/haldi_09_grand_family_props.jpg',
    alt: 'Large Indian wedding family and kids posing with playful props at Haldi function in Gorakhpur',
    isHero: 0,
    sortOrder: 57,
  },
  {
    title: 'Groom & Brothers Haldi Squad',
    category: 'Haldi Ceremony',
    url: '/assets/images/real/haldi_10_groom_brothers_yellow.jpg',
    alt: 'Groom posing with brothers and friends in coordinated yellow kurtas at Haldi ceremony — R Sandeep Photography',
    isHero: 0,
    sortOrder: 58,
  },
  {
    title: 'Groom with Family at Haldi Drapes',
    category: 'Haldi Ceremony',
    url: '/assets/images/real/haldi_11_groom_family_drapes.jpg',
    alt: 'Groom smiling with family members against vibrant pink and yellow Haldi drapes — R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 59,
  },
  {
    title: 'Friends Celebrating in Yellow',
    category: 'Haldi Ceremony',
    url: '/assets/images/real/haldi_12_friends_sunglasses_pose.jpg',
    alt: 'Energetic friends in yellow festive kurtas and sunglasses at Gorakhpur Haldi ceremony',
    isHero: 0,
    sortOrder: 60,
  },
  {
    title: 'Haldi Ceremony Memories Collage',
    category: 'Haldi Ceremony',
    url: '/assets/images/real/haldi_13_ceremony_collage.jpg',
    alt: 'Curated Haldi shoot collage featuring couple moments, family masti, and candid turmeric rituals — R Sandeep Photography',
    isHero: 0,
    sortOrder: 61,
  },
  {
    title: 'Overhead Turmeric Hands Haldi Frame',
    category: 'Haldi Ceremony',
    url: '/assets/images/real/haldi_14_turmeric_hands_circle.jpg',
    alt: 'Creative overhead Haldi ceremony shot of smiling groom surrounded by turmeric-covered family hands — R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 62,
  },
  {
    title: 'Groom Holding Traditional Haldi Bowl',
    category: 'Haldi Ceremony',
    url: '/assets/images/real/haldi_15_groom_holding_haldi_bowl.jpg',
    alt: 'Smiling groom in yellow kurta holding traditional clay bowl of turmeric paste against marigold backdrop — R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 63,
  },
  {
    title: 'Haldi Pink Color Smoke Gun Celebration',
    category: 'Haldi Ceremony',
    url: '/assets/images/real/haldi_16_groom_color_smoke_gun.jpg',
    alt: 'Groom in yellow kurta and sunglasses firing pink color smoke gun during Haldi ceremony — R Sandeep Photography Gorakhpur',
    isHero: 0,
    sortOrder: 64,
  },
];

export interface SeedService {
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  coverUrl: string;
  startingPrice: string;
  categoryLink: string;
  sortOrder: number;
}

export const INITIAL_SERVICES: SeedService[] = [
  {
    title: 'Weddings',
    slug: 'wedding-photography',
    shortDescription:
      'Capturing genuine emotions, Muhurtham, Jaimala, Pheras, and grand family celebrations across Gorakhpur and Purvanchal with candid artistry and 4K cinema.',
    fullDescription:
      'From haldi laughter and sangeet choreography to the emotional vidaai, our wedding team blends unobtrusively into every ritual. Includes traditional & candid photography, 4K drone cinematography, handcrafted albums, and full Rasham edited films.',
    coverUrl: '/assets/images/real/real_26_studio_frame_6767_16.jpg',
    startingPrice: 'From ₹51,000',
    categoryLink: 'Bridal',
    sortOrder: 1,
  },
  {
    title: 'Pre Weddings',
    slug: 'pre-wedding-shoot',
    shortDescription:
      'Romantic sunset films and lakeside portraits at Nauka Vihar 2.0 (Ramgarh Tal), heritage resorts, and destination locations with drone coverage and gowns.',
    fullDescription:
      'Celebrate your chemistry before the big day. We direct cinematic pre-wedding stories at Nauka Vihar, Kushinagar, Ayodhya, Varanasi, and destination resorts complete with trailing gowns, props, and color-graded teaser reels.',
    coverUrl: '/assets/images/films/UdxhRtiEy8g.jpg',
    startingPrice: 'Custom Package',
    categoryLink: 'Films',
    sortOrder: 2,
  },
  {
    title: 'Bridal Editorial Portraits',
    slug: 'bridal-portraits',
    shortDescription:
      'Fine-art bridal portraits celebrating intricate jewellery, mehndi hands, custom chooda, eye framing, and velvet lehenga craftsmanship in magazine lighting.',
    fullDescription:
      'Dedicated portrait direction designed around your makeup timeline so you get calm, luminous bridal keepsakes without rushing the baraat or jaimala.',
    coverUrl: '/assets/images/real/real_25_studio_frame_6766_10.jpg',
    startingPrice: 'Included in Gold & Diamond',
    categoryLink: 'Bridal',
    sortOrder: 3,
  },
  {
    title: 'Maternity Shoots',
    slug: 'maternity-photoshoot',
    shortDescription:
      'Studio and outdoor motherhood sessions in Gorakhpur featuring designer trailing gowns, curated props, edited master photos, and trending Instagram reels.',
    fullDescription:
      'Celebrate the journey into parenthood with calm, comfortable posing guided by our team. Our ₹6,500 Gorakhpur & Maharajganj maternity special includes edited master portraits, cinematic reels, and studio wardrobe options.',
    coverUrl: '/assets/images/real/real_09_studio_frame_8314_1.jpg',
    startingPrice: 'Special ₹6,500',
    categoryLink: 'Maternity',
    sortOrder: 4,
  },
  {
    title: 'Ring Ceremonies & Engagements',
    slug: 'ring-ceremonies',
    shortDescription:
      'Elegant coverage for Roka, Sagai, and ring exchange nights across Courtyard by Marriott, Radisson Blu, Sarovar Portico, and Hotel Le Grand by Savvy.',
    fullDescription:
      'From the nervous smiles before the ring exchange to family dances and stage portraits, we craft crisp engagement teasers and full highlight galleries ready to share.',
    coverUrl: '/assets/images/films/Jrbe2VRFr24.jpg',
    startingPrice: 'Custom Package',
    categoryLink: 'Films',
    sortOrder: 5,
  },
  {
    title: 'Anniversaries & Family Events',
    slug: 'anniversaries-events',
    shortDescription:
      '25th Silver Jubilee teasers, baby milestone celebrations, birthdays, and cultural events filmed with the same cinematic standards as our royal weddings.',
    fullDescription:
      'Preserve multi-generational family milestones with balanced audio, warm stage lighting coverage, and shareable highlight reels delivered on schedule.',
    coverUrl: '/assets/images/films/R3nSsMxtzpQ.jpg',
    startingPrice: 'Custom Package',
    categoryLink: 'Films',
    sortOrder: 6,
  },
];

export interface SeedVideo {
  title: string;
  youtubeId: string;
  venue: string;
  category: string;
  thumbnailUrl: string;
  sortOrder: number;
}

export const INITIAL_VIDEOS: SeedVideo[] = [
  {
    title: '2026 Gorakhpur Latest Pre-Wedding Film',
    youtubeId: 'UdxhRtiEy8g',
    venue: 'Nauka Vihar 2.0, Gorakhpur',
    category: 'Pre-Wedding',
    thumbnailUrl: '/assets/images/films/UdxhRtiEy8g.jpg',
    sortOrder: 1,
  },
  {
    title: 'Grand Wedding Teaser & Highlight — Dicky + Geeta',
    youtubeId: 'VJqBy_wZiEI',
    venue: 'Gorakhpur Grand Wedding',
    category: 'Wedding',
    thumbnailUrl: '/assets/images/films/VJqBy_wZiEI.jpg',
    sortOrder: 2,
  },
  {
    title: 'Latest Haldi & Wedding Highlight Film',
    youtubeId: 'xn1_rnwPODE',
    venue: 'Khalilabad, Sant Kabir Nagar',
    category: 'Wedding',
    thumbnailUrl: '/assets/images/films/xn1_rnwPODE.jpg',
    sortOrder: 3,
  },
  {
    title: 'Grand Wedding Film — Parth Resort',
    youtubeId: 'E2cEnVJx-_c',
    venue: 'Parth Resort, Padrauna (Kushinagar)',
    category: 'Wedding',
    thumbnailUrl: '/assets/images/films/E2cEnVJx-_c.jpg',
    sortOrder: 4,
  },
  {
    title: 'Maharajganj Engagement Cinema Highlight',
    youtubeId: 'Jrbe2VRFr24',
    venue: 'Hotel Le Grand by Savvy, Siswa / Maharajganj',
    category: 'Engagement',
    thumbnailUrl: '/assets/images/films/Jrbe2VRFr24.jpg',
    sortOrder: 5,
  },
  {
    title: 'Destination Ring Ceremony — Saurabh x Mansi',
    youtubeId: '4GYjG1hqFWU',
    venue: 'Hotel Ramada, Varanasi',
    category: 'Engagement',
    thumbnailUrl: '/assets/images/films/4GYjG1hqFWU.jpg',
    sortOrder: 6,
  },
  {
    title: '25th Silver Jubilee Wedding Anniversary Teaser',
    youtubeId: 'R3nSsMxtzpQ',
    venue: 'Sarovar Portico (AD Mall), Gorakhpur',
    category: 'Anniversary',
    thumbnailUrl: '/assets/images/films/R3nSsMxtzpQ.jpg',
    sortOrder: 7,
  },
];

export interface SeedPackage {
  name: string;
  price: string;
  subtitle: string;
  features: string;
  isFeatured: number;
  sortOrder: number;
}

export const INITIAL_PACKAGES: SeedPackage[] = [
  {
    name: 'Maternity Shoot Special',
    price: '₹6,500',
    subtitle: 'Studio & Outdoor · Gorakhpur & Maharajganj',
    features:
      'Candid & cinematic baby bump session\nEdited master high-resolution photographs\nTrending Instagram reels included\nStudio designer trailing gowns & props available',
    isFeatured: 0,
    sortOrder: 1,
  },
  {
    name: 'Silver Wedding Package',
    price: '₹51,000',
    subtitle: 'Traditional Coverage',
    features:
      'Traditional Photography & Traditional Videography\nStandard Sheet Wedding Album\n1 Complete Rasham Edited Video\n1 High-Speed Pen Drive\n1 Traditional Highlight Film & 1 Family Photo Frame',
    isFeatured: 0,
    sortOrder: 2,
  },
  {
    name: 'Gold Wedding Package',
    price: '₹91,000',
    subtitle: 'Candid or Cinema Choice',
    features:
      'Candid or Cinematic Photography & Videography (your choice)\nCustom Album Selection as per choice\n1 Complete Rasham Edited Video\n1 High-Speed Pen Drive\n1 Highlight Film & 1 Family Photo Frame',
    isFeatured: 0,
    sortOrder: 3,
  },
  {
    name: 'Diamond Royal Cinema',
    price: '₹1,20,000',
    subtitle: 'Most Chosen · Complete 4K Cinema',
    features:
      'Cinematic & Candid Photography + Aerial 4K Drone\nCanvera Album + Premium Handcrafted Album\nTrending Instagram Reels & Cinematic Teaser Film\nCinematic 4K Highlight Film & Complete Rasham Video\n1 High-Speed Pen Drive & 1 Family Photo Frame',
    isFeatured: 1,
    sortOrder: 4,
  },
];

export interface SeedReview {
  clientName: string;
  eventInfo: string;
  quote: string;
  rating: number;
  sortOrder: number;
}

export const INITIAL_REVIEWS: SeedReview[] = [
  {
    clientName: 'Dicky & Geeta',
    eventInfo: 'Grand Wedding · Gorakhpur',
    quote:
      'Sandeep Ji and his team personally managed every ritual from haldi to vidaai without ever interrupting a moment. Our 4K wedding teaser and album brought happy tears to the whole family.',
    rating: 5,
    sortOrder: 1,
  },
  {
    clientName: 'Saurabh & Mansi',
    eventInfo: 'Ring Ceremony · Varanasi',
    quote:
      'Booking R Sandeep Photography from Gorakhpur for our Varanasi engagement was the best decision. Their punctuality, lighting setup, and cinematic color grading felt truly world-class.',
    rating: 5,
    sortOrder: 2,
  },
  {
    clientName: 'Anurag Srivastava Family',
    eventInfo: '25th Silver Jubilee · Sarovar Portico, Gorakhpur',
    quote:
      'Every family member felt comfortable in front of the lens. Cooperative behavior, creative shots, and timely handover of the pen drive and highlight film.',
    rating: 5,
    sortOrder: 3,
  },
  {
    clientName: 'Priya & Vivek',
    eventInfo: 'Maternity & Baby Milestone · Golghar, Gorakhpur',
    quote:
      'The studio trailing gowns and props saved us so much planning stress. Our maternity photos and reels turned out warm, elegant, and delivered right on time at ₹6,500.',
    rating: 5,
    sortOrder: 4,
  },
];

export interface SeedFaq {
  question: string;
  answer: string;
  sortOrder: number;
}

export const INITIAL_FAQS: SeedFaq[] = [
  {
    question: 'Who is the best wedding photographer in Gorakhpur?',
    answer:
      'R Sandeep Photography (Shop No. 3, Pratap Market near Ganesh Chowk, Golghar, Gorakhpur, UP 273001) is one of Gorakhpur’s most trusted wedding photography and 4K candid cinema studios. Led personally by State Photography & Videography Association Awardee and Digitek & Viltrox certified cinematographer R Sandeep, the studio has 10+ years of experience and 187+ wedding films delivered across Gorakhpur, Maharajganj, and Purvanchal.',
    sortOrder: 1,
  },
  {
    question: 'What are the wedding photography package prices in Gorakhpur?',
    answer:
      'R Sandeep Photography offers transparent INR packages: Silver Traditional Package at ₹51,000, Gold Candid or Cinema Package at ₹91,000, and Diamond Royal Cinema Package (including 4K drone, Canvera + handcrafted album, reels, teaser & highlight film) at ₹1,20,000. Every wedding package includes a standard sheet album, 1 complete Rasham edited video, 1 high-speed pen drive, 1 highlight film, and 1 family photo frame.',
    sortOrder: 2,
  },
  {
    question: 'How much does a maternity photoshoot cost in Gorakhpur?',
    answer:
      'Our Gorakhpur & Maharajganj Maternity Shoot Special starts at ₹6,500. It includes candid and cinematic motherhood photography, edited high-resolution master photos, trending Instagram reels, and studio designer trailing gowns with creative props.',
    sortOrder: 3,
  },
  {
    question: 'Do you do pre-wedding shoots at Nauka Vihar (Ramgarh Tal) Gorakhpur?',
    answer:
      'Yes! We regularly film sunset pre-wedding cinema and photography at Nauka Vihar 2.0 (Ramgarh Tal), heritage resorts in Gorakhpur, Kushinagar, Ayodhya, and Varanasi — complete with 4K drone shots, cinematic teasers, and trailing gown wardrobe support.',
    sortOrder: 4,
  },
  {
    question: 'Where is R Sandeep Photography studio located in Gorakhpur and Maharajganj?',
    answer:
      'Our Head Office is at Shop No. 3, Pratap Market, near Ganesh Chowk, Golghar, Gorakhpur, Uttar Pradesh 273001. Our Branch Office is at Siswa Bazar, Bijapur near Sugar Factory, Maharajganj, Uttar Pradesh 273163. Call or WhatsApp us on +91 94153 62280 or +91 9936814197.',
    sortOrder: 5,
  },
  {
    question: 'What is the booking process and payment schedule?',
    answer:
      'Reach out on WhatsApp (+91 94153 62280) or submit the enquiry form below to confirm date availability. Our payment schedule is 40% advance booking retainer to lock your date, 40% on the shoot morning before crew deployment, and 20% pre-delivery balance prior to album printing and master drive handover. Outstation travel and accommodation are provided or reimbursed separately by the client.',
    sortOrder: 6,
  },
  {
    question: 'Do you cover destination weddings outside Gorakhpur?',
    answer:
      'Yes, our crew covers weddings, engagements, and pre-wedding shoots across Siswa Bazar, Maharajganj, Padrauna, Kushinagar, Deoria, Khalilabad, Basti, Varanasi, Ayodhya, Lucknow, and destination venues across India.',
    sortOrder: 7,
  },
];
