export type EntityId = string | number;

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
  id: EntityId;
  name: string;
  slug: string;
  description: string;
  coverUrl: string;
  sortOrder: number;
  photoCount: number;
}

export interface PhotoItem {
  id: EntityId;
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
  lastCursor?: unknown;
}

export interface ServiceItem {
  id: EntityId;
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
  id: EntityId;
  title: string;
  youtubeId: string;
  venue: string;
  category: string;
  thumbnailUrl: string;
  sortOrder: number;
}

export interface PackageItem {
  id: EntityId;
  name: string;
  price: string;
  subtitle: string;
  features: string;
  isFeatured: number;
  sortOrder: number;
}

export interface ReviewItem {
  id: EntityId;
  clientName: string;
  eventInfo: string;
  quote: string;
  rating: number;
  sortOrder: number;
}

export interface FaqItem {
  id: EntityId;
  question: string;
  answer: string;
  sortOrder: number;
}

export interface EnquiryItem {
  id: EntityId;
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
  source?: 'firestore' | 'seed';
}
