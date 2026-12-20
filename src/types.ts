export interface SiteSettings {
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

export interface CategoryItem {
  id: number;
  name: string;
  slug: string;
  description: string;
  coverUrl: string;
  sortOrder: number;
  photoCount: number;
}

export interface PhotoItem {
  id: number;
  title: string;
  category: string;
  url: string;
  thumbUrl?: string;
  alt: string;
  isHero: number;
  sortOrder: number;
  createdAt?: string;
}

export interface PhotosChunkResponse {
  photos: PhotoItem[];
  total: number;
  offset: number;
  limit: number;
  hasMore: boolean;
}

export interface ServiceItem {
  id: number;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  coverUrl: string;
  startingPrice: string;
  categoryLink: string;
  sortOrder: number;
}

export interface VideoItem {
  id: number;
  title: string;
  youtubeId: string;
  venue: string;
  category: string;
  thumbnailUrl: string;
  sortOrder: number;
}

export interface PackageItem {
  id: number;
  name: string;
  price: string;
  subtitle: string;
  features: string;
  isFeatured: number;
  sortOrder: number;
}

export interface ReviewItem {
  id: number;
  clientName: string;
  eventInfo: string;
  quote: string;
  rating: number;
  sortOrder: number;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  sortOrder: number;
}

export interface EnquiryItem {
  id: number;
  name: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  venue: string;
  packageName: string;
  message: string;
  status: 'new' | 'contacted' | 'booked' | 'archived';
  createdAt: string;
}

export interface StudioContent {
  settings: SiteSettings;
  categories: CategoryItem[];
  photos: PhotoItem[];
  totalPhotoCount: number;
  services: ServiceItem[];
  videos: VideoItem[];
  packages: PackageItem[];
  reviews: ReviewItem[];
  faqs: FaqItem[];
}
