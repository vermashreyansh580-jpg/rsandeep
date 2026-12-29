import {
  EmailAuthProvider,
  createUserWithEmailAndPassword,
  reauthenticateWithCredential,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updatePassword,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  increment,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import {
  INITIAL_FAQS,
  INITIAL_PACKAGES,
  INITIAL_PHOTOS,
  INITIAL_REVIEWS,
  INITIAL_SERVICES,
  INITIAL_SETTINGS,
  INITIAL_VIDEOS,
} from '../../server/seed';
import type {
  CategoryItem,
  EnquiryItem,
  EntityId,
  FaqItem,
  PackageItem,
  PhotoItem,
  PhotosChunkResponse,
  ReviewItem,
  ServiceItem,
  SiteSettings,
  StudioContent,
  VideoItem,
} from '../types';

export const ADMIN_AUTH_EMAIL = 'vermashreyansh580@gmail.com';

const INITIAL_CATEGORIES = [
  {
    slug: 'bridal',
    name: 'Bridal',
    description: 'Fine-art bridal portraits, velvet lehengas, kundan jewellery, mehndi & veil reveals.',
    coverUrl: '/assets/images/real/real_26_studio_frame_6767_16.jpg',
    sortOrder: 1,
  },
  {
    slug: 'wedding-reception',
    name: 'Wedding & Reception',
    description: 'Sacred mandap pheras, romantic stage dances, jaimala celebrations & reception portraits.',
    coverUrl: '/assets/images/real/wedding_01_stage_dance_dip.jpg',
    sortOrder: 2,
  },
  {
    slug: 'haldi-ceremony',
    name: 'Haldi Ceremony',
    description: 'Joyful turmeric rituals, candid water splashes, floral backdrops & lively family moments.',
    coverUrl: '/assets/images/real/haldi_01_groom_lotus_family.jpg',
    sortOrder: 3,
  },
  {
    slug: 'maternity',
    name: 'Maternity',
    description: 'Designer trailing gown motherhood sessions in Gorakhpur & Maharajganj.',
    coverUrl: '/assets/images/real/real_09_studio_frame_8314_1.jpg',
    sortOrder: 4,
  },
  {
    slug: 'studio-awards',
    name: 'Studio & Awards',
    description: 'Founder R Sandeep, Nikon Z Cinema rigs, state honors & happy wedding families.',
    coverUrl: '/assets/images/founder/sandeep_camera_action.jpg',
    sortOrder: 5,
  },
];

function buildSeedPhotos(): PhotoItem[] {
  return INITIAL_PHOTOS.map((p, idx) => ({
    id: `seed-photo-${String(idx + 1).padStart(3, '0')}`,
    title: p.title,
    category: p.category,
    url: p.url,
    thumbUrl: '',
    alt: p.alt,
    isHero: p.isHero,
    sortOrder: p.sortOrder,
  }));
}

function buildSeedCategories(): CategoryItem[] {
  return INITIAL_CATEGORIES.map((c) => ({
    id: c.slug,
    name: c.name,
    slug: c.slug,
    description: c.description,
    coverUrl: c.coverUrl,
    sortOrder: c.sortOrder,
    photoCount: INITIAL_PHOTOS.filter((p) => p.category.toLowerCase() === c.name.toLowerCase()).length,
  }));
}

function buildSeedStudioContent(): StudioContent {
  const allPhotos = buildSeedPhotos();
  return {
    settings: { ...INITIAL_SETTINGS },
    categories: buildSeedCategories(),
    photos: allPhotos.filter((p) => p.isHero === 1),
    totalPhotoCount: allPhotos.length,
    services: INITIAL_SERVICES.map((s, idx) => ({ id: s.slug || `svc-${idx + 1}`, ...s })),
    videos: INITIAL_VIDEOS.map((v, idx) => ({ id: `vid-${v.youtubeId || idx + 1}`, ...v })),
    packages: INITIAL_PACKAGES.map((p, idx) => ({ id: `pkg-${idx + 1}`, ...p })),
    reviews: INITIAL_REVIEWS.map((r, idx) => ({ id: `rev-${idx + 1}`, ...r })),
    faqs: INITIAL_FAQS.map((f, idx) => ({ id: `faq-${idx + 1}`, ...f })),
    source: 'seed',
  };
}

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80) || 'album'
  );
}

function makeSafeId(prefix: string): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 16)
      : Math.random().toString(36).slice(2, 12);
  return `${prefix}-${Date.now().toString(36)}-${rand}`.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 100);
}

function clampStr(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function isSafeUrl(val: string): boolean {
  if (!val) return true;
  if (val.startsWith('https://') || val.startsWith('http://')) return true;
  return /^\/[a-zA-Z0-9/_\-.%]+$/.test(val);
}

function cleanUrl(val: unknown, maxLen = 500): string {
  const s = clampStr(val, maxLen);
  return isSafeUrl(s) ? s : '';
}

function extractYouTubeId(input: string): string {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const parsed = new URL(trimmed);
    const v = parsed.searchParams.get('v');
    if (v && /^[a-zA-Z0-9_-]{6,20}$/.test(v)) return v;
    const parts = parsed.pathname.split('/').filter(Boolean);
    const last = parts[parts.length - 1] || '';
    if (/^[a-zA-Z0-9_-]{6,20}$/.test(last)) return last;
  } catch {
    // ignore malformed URL
  }
  return trimmed.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 20);
}

function timestampToIso(val: unknown): string {
  if (val && typeof val === 'object' && 'toDate' in val && typeof (val as { toDate: () => Date }).toDate === 'function') {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  if (typeof val === 'string') return val;
  return '';
}

// ---------- Password-Only Firebase Auth (Zero Google Sign-In UI) ----------
export async function checkIsCurrentUserAdmin(user: User | null = auth.currentUser): Promise<boolean> {
  if (!user) return false;
  if (user.email === ADMIN_AUTH_EMAIL && user.emailVerified) return true;
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function signInAdminWithPassword(password: string): Promise<{ user: User; isAdmin: boolean; needsVerification: boolean }> {
  const cred = await signInWithEmailAndPassword(auth, ADMIN_AUTH_EMAIL, password);
  const isAdmin = await checkIsCurrentUserAdmin(cred.user);
  return {
    user: cred.user,
    isAdmin,
    needsVerification: !isAdmin && !cred.user.emailVerified,
  };
}

export async function setupAdminWithPassword(password: string): Promise<{ user: User; isAdmin: boolean; verificationSent: boolean }> {
  const cred = await createUserWithEmailAndPassword(auth, ADMIN_AUTH_EMAIL, password);
  let verificationSent = false;
  try {
    await sendEmailVerification(cred.user);
    verificationSent = true;
  } catch {
    verificationSent = false;
  }
  const isAdmin = await checkIsCurrentUserAdmin(cred.user);
  return { user: cred.user, isAdmin, verificationSent };
}

export async function resendAdminVerificationEmail(): Promise<void> {
  if (!auth.currentUser) throw new Error('Please sign in first.');
  await sendEmailVerification(auth.currentUser);
}

export async function sendAdminPasswordResetEmail(): Promise<void> {
  await sendPasswordResetEmail(auth, ADMIN_AUTH_EMAIL);
}

export async function changeAdminPasswordInFirebase(currentPassword: string, newPassword: string): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.email) throw new Error('Admin session expired. Please sign in again.');
  if (newPassword.trim().length < 6) throw new Error('New password must be at least 6 characters.');
  const credential = EmailAuthProvider.credential(user.email, currentPassword);
  await reauthenticateWithCredential(user, credential);
  await updatePassword(user, newPassword.trim());
}

export async function signOutAdmin(): Promise<void> {
  await signOut(auth);
}

export async function getAdminIdToken(): Promise<string | null> {
  if (!auth.currentUser) return null;
  return auth.currentUser.getIdToken();
}

// ---------- Public Studio Reads (Bounded & Fallback-Safe) ----------
export async function fetchStudioContent(): Promise<StudioContent> {
  const seed = buildSeedStudioContent();

  try {
    const [settingsSnap, catsSnap, heroSnap, photoCountSnap, servicesSnap, videosSnap, packagesSnap, reviewsSnap, faqsSnap] =
      await Promise.all([
        getDoc(doc(db, 'settings', 'studio')).catch((err) => {
          handleFirestoreError(err, OperationType.GET, 'settings/studio');
        }),
        getDocs(query(collection(db, 'categories'), limit(100))).catch((err) => {
          handleFirestoreError(err, OperationType.LIST, 'categories');
        }),
        getDocs(query(collection(db, 'photos'), where('isHero', '==', 1), limit(20))).catch((err) => {
          handleFirestoreError(err, OperationType.LIST, 'photos');
        }),
        getCountFromServer(collection(db, 'photos')).catch(() => null),
        getDocs(query(collection(db, 'services'), limit(50))).catch((err) => {
          handleFirestoreError(err, OperationType.LIST, 'services');
        }),
        getDocs(query(collection(db, 'videos'), limit(100))).catch((err) => {
          handleFirestoreError(err, OperationType.LIST, 'videos');
        }),
        getDocs(query(collection(db, 'packages'), limit(50))).catch((err) => {
          handleFirestoreError(err, OperationType.LIST, 'packages');
        }),
        getDocs(query(collection(db, 'reviews'), limit(100))).catch((err) => {
          handleFirestoreError(err, OperationType.LIST, 'reviews');
        }),
        getDocs(query(collection(db, 'faqs'), limit(100))).catch((err) => {
          handleFirestoreError(err, OperationType.LIST, 'faqs');
        }),
      ]);

    const hasFirestoreData = Boolean(
      settingsSnap?.exists() ||
        (catsSnap && !catsSnap.empty) ||
        (photoCountSnap && photoCountSnap.data().count > 0)
    );

    if (!hasFirestoreData) {
      return seed;
    }

    const settingsData = settingsSnap?.exists() ? (settingsSnap.data() as Partial<SiteSettings>) : {};
    const mergedSettings: SiteSettings = { ...seed.settings, ...settingsData };
    const settings: SiteSettings = {
      ...mergedSettings,
      maharajganjPhone: /9551356171/.test(mergedSettings.maharajganjPhone || '')
        ? '+91 94153 62280'
        : mergedSettings.maharajganjPhone,
    };

    const categories: CategoryItem[] =
      catsSnap && !catsSnap.empty
        ? catsSnap.docs
            .map((d) => {
              const data = d.data();
              return {
                id: d.id,
                name: String(data.name || ''),
                slug: String(data.slug || d.id),
                description: String(data.description || ''),
                coverUrl: String(data.coverUrl || ''),
                sortOrder: Number(data.sortOrder ?? 0),
                photoCount: Math.max(0, Number(data.photoCount ?? 0)),
              };
            })
            .sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name))
        : seed.categories;

    const heroPhotos: PhotoItem[] =
      heroSnap && !heroSnap.empty
        ? heroSnap.docs
            .map((d) => {
              const data = d.data();
              return {
                id: d.id,
                title: String(data.title || ''),
                category: String(data.category || ''),
                url: String(data.url || ''),
                thumbUrl: String(data.thumbUrl || ''),
                alt: String(data.alt || ''),
                isHero: Number(data.isHero ?? 0),
                sortOrder: Number(data.sortOrder ?? 0),
                createdAt: timestampToIso(data.createdAt),
              };
            })
            .sort((a, b) => a.sortOrder - b.sortOrder)
        : seed.photos;

    const totalPhotoCount = photoCountSnap ? Number(photoCountSnap.data().count) : seed.totalPhotoCount;

    const services: ServiceItem[] =
      servicesSnap && !servicesSnap.empty
        ? servicesSnap.docs
            .map((d) => {
              const data = d.data();
              return {
                id: d.id,
                title: String(data.title || ''),
                slug: String(data.slug || d.id),
                shortDescription: String(data.shortDescription || ''),
                fullDescription: String(data.fullDescription || ''),
                coverUrl: String(data.coverUrl || ''),
                startingPrice: String(data.startingPrice || ''),
                categoryLink: String(data.categoryLink || 'Bridal'),
                sortOrder: Number(data.sortOrder ?? 0),
              };
            })
            .sort((a, b) => a.sortOrder - b.sortOrder)
        : seed.services;

    const videos: VideoItem[] =
      videosSnap && !videosSnap.empty
        ? videosSnap.docs
            .map((d) => {
              const data = d.data();
              return {
                id: d.id,
                title: String(data.title || ''),
                youtubeId: String(data.youtubeId || ''),
                venue: String(data.venue || ''),
                category: String(data.category || 'Wedding'),
                thumbnailUrl: String(data.thumbnailUrl || ''),
                sortOrder: Number(data.sortOrder ?? 0),
              };
            })
            .sort((a, b) => a.sortOrder - b.sortOrder)
        : seed.videos;

    const packages: PackageItem[] =
      packagesSnap && !packagesSnap.empty
        ? packagesSnap.docs
            .map((d) => {
              const data = d.data();
              return {
                id: d.id,
                name: String(data.name || ''),
                price: String(data.price || ''),
                subtitle: String(data.subtitle || ''),
                features: String(data.features || ''),
                isFeatured: Number(data.isFeatured ?? 0),
                sortOrder: Number(data.sortOrder ?? 0),
              };
            })
            .sort((a, b) => a.sortOrder - b.sortOrder)
        : seed.packages;

    const reviews: ReviewItem[] =
      reviewsSnap && !reviewsSnap.empty
        ? reviewsSnap.docs
            .map((d) => {
              const data = d.data();
              return {
                id: d.id,
                clientName: String(data.clientName || ''),
                eventInfo: String(data.eventInfo || ''),
                quote: String(data.quote || ''),
                rating: Math.min(5, Math.max(1, Number(data.rating ?? 5))),
                sortOrder: Number(data.sortOrder ?? 0),
              };
            })
            .sort((a, b) => a.sortOrder - b.sortOrder)
        : seed.reviews;

    const faqs: FaqItem[] =
      faqsSnap && !faqsSnap.empty
        ? faqsSnap.docs
            .map((d) => {
              const data = d.data();
              return {
                id: d.id,
                question: String(data.question || ''),
                answer: String(data.answer || ''),
                sortOrder: Number(data.sortOrder ?? 0),
              };
            })
            .sort((a, b) => a.sortOrder - b.sortOrder)
        : seed.faqs;

    return {
      settings,
      categories,
      photos: heroPhotos,
      totalPhotoCount,
      services,
      videos,
      packages,
      reviews,
      faqs,
      source: 'firestore',
    };
  } catch (err) {
    console.warn('Falling back to bundled real catalog because Firestore read failed:', err);
    return seed;
  }
}

export async function fetchPhotosChunk(params: {
  category: string;
  offset: number;
  limit: number;
  useSeedFallback?: boolean;
}): Promise<PhotosChunkResponse> {
  const cat = params.category.trim();
  const offset = Math.max(0, Math.floor(params.offset));
  const chunkLimit = Math.min(48, Math.max(1, Math.floor(params.limit)));
  const isAll = !cat || cat.toLowerCase() === 'all';

  if (params.useSeedFallback) {
    const allSeed = buildSeedPhotos();
    const filtered = isAll
      ? allSeed
      : allSeed.filter((p) => p.category.toLowerCase() === cat.toLowerCase());
    const slice = filtered.slice(offset, offset + chunkLimit);
    return {
      photos: slice,
      total: filtered.length,
      offset,
      limit: chunkLimit,
      hasMore: offset + slice.length < filtered.length,
    };
  }

  try {
    // Use single-field filter (avoids mandatory composite index on fresh Firestore databases)
    const q = isAll
      ? query(collection(db, 'photos'), limit(300))
      : query(collection(db, 'photos'), where('category', '==', cat), limit(300));
    const snap = await getDocs(q);

    if (snap.empty) {
      const totalDbCount = await getCountFromServer(collection(db, 'photos')).catch(() => null);
      if (!totalDbCount || totalDbCount.data().count === 0) {
        return fetchPhotosChunk({ ...params, useSeedFallback: true });
      }
      return { photos: [], total: 0, offset, limit: chunkLimit, hasMore: false };
    }

    const mapped: PhotoItem[] = snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: String(data.title || ''),
          category: String(data.category || ''),
          url: String(data.url || ''),
          thumbUrl: String(data.thumbUrl || ''),
          alt: String(data.alt || ''),
          isHero: Number(data.isHero ?? 0),
          sortOrder: Number(data.sortOrder ?? 0),
          createdAt: timestampToIso(data.createdAt),
        };
      })
      .sort((a, b) => a.sortOrder - b.sortOrder || (b.createdAt || '').localeCompare(a.createdAt || ''));

    const slice = mapped.slice(offset, offset + chunkLimit);
    return {
      photos: slice,
      total: mapped.length,
      offset,
      limit: chunkLimit,
      hasMore: offset + slice.length < mapped.length,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'photos');
  }
}

// ---------- Public Booking Enquiry Create (PII Create-Only) ----------
export async function submitEnquiryToFirestore(input: {
  name: string;
  phone: string;
  email?: string;
  eventType: string;
  packageName?: string;
  eventDate?: string;
  venue?: string;
  message?: string;
}): Promise<string> {
  const id = makeSafeId('enq');
  const payload = {
    name: clampStr(input.name, 120),
    phone: clampStr(input.phone, 32),
    email: clampStr(input.email || '', 160),
    eventType: clampStr(input.eventType, 120) || 'Wedding Photography',
    eventDate: clampStr(input.eventDate || '', 60),
    venue: clampStr(input.venue || '', 180),
    packageName: clampStr(input.packageName || '', 120),
    message: clampStr(input.message || '', 1500),
    status: 'new',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'enquiries', id), payload);
    return id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `enquiries/${id}`);
  }
}

// ---------- Admin Enquiries CRUD ----------
export async function fetchAdminEnquiries(): Promise<EnquiryItem[]> {
  try {
    const snap = await getDocs(query(collection(db, 'enquiries'), limit(100)));
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          name: String(data.name || ''),
          phone: String(data.phone || ''),
          email: String(data.email || ''),
          eventType: String(data.eventType || ''),
          eventDate: String(data.eventDate || ''),
          venue: String(data.venue || ''),
          packageName: String(data.packageName || ''),
          message: String(data.message || ''),
          status: (data.status as EnquiryItem['status']) || 'new',
          createdAt: timestampToIso(data.createdAt),
        };
      })
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'enquiries');
  }
}

export async function updateEnquiryStatusInFirestore(
  id: EntityId,
  status: EnquiryItem['status']
): Promise<void> {
  const path = `enquiries/${String(id)}`;
  try {
    await updateDoc(doc(db, 'enquiries', String(id)), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function deleteEnquiryInFirestore(id: EntityId): Promise<void> {
  const path = `enquiries/${String(id)}`;
  try {
    await deleteDoc(doc(db, 'enquiries', String(id)));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

// ---------- Admin One-Time Seed Helper (Explicit Action Only) ----------
export async function seedInitialCatalogToFirestore(): Promise<void> {
  try {
    const existing = await getDoc(doc(db, 'settings', 'studio'));
    if (existing.exists() && existing.data()?.seeded === true) {
      return;
    }

    const ops: Array<{ ref: ReturnType<typeof doc>; data: Record<string, unknown> }> = [];

    for (const c of INITIAL_CATEGORIES) {
      const count = INITIAL_PHOTOS.filter((p) => p.category.toLowerCase() === c.name.toLowerCase()).length;
      ops.push({
        ref: doc(db, 'categories', c.slug),
        data: {
          name: c.name,
          slug: c.slug,
          description: c.description,
          coverUrl: c.coverUrl,
          sortOrder: c.sortOrder,
          photoCount: count,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
      });
    }

    INITIAL_PHOTOS.forEach((p, idx) => {
      const id = `seed-photo-${String(idx + 1).padStart(3, '0')}`;
      ops.push({
        ref: doc(db, 'photos', id),
        data: {
          title: clampStr(p.title, 160),
          category: clampStr(p.category, 80),
          url: cleanUrl(p.url),
          thumbUrl: '',
          alt: clampStr(p.alt, 300),
          isHero: p.isHero ? 1 : 0,
          sortOrder: p.sortOrder,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
      });
    });

    INITIAL_SERVICES.forEach((s) => {
      ops.push({
        ref: doc(db, 'services', s.slug),
        data: {
          title: clampStr(s.title, 120),
          slug: slugify(s.slug),
          shortDescription: clampStr(s.shortDescription, 500),
          fullDescription: clampStr(s.fullDescription, 1500),
          coverUrl: cleanUrl(s.coverUrl),
          startingPrice: clampStr(s.startingPrice, 80),
          categoryLink: clampStr(s.categoryLink, 80),
          sortOrder: s.sortOrder,
          createdAt: serverTimestamp(),
        },
      });
    });

    INITIAL_VIDEOS.forEach((v) => {
      ops.push({
        ref: doc(db, 'videos', `vid-${v.youtubeId}`),
        data: {
          title: clampStr(v.title, 200),
          youtubeId: extractYouTubeId(v.youtubeId),
          venue: clampStr(v.venue, 160),
          category: clampStr(v.category, 60),
          thumbnailUrl: cleanUrl(v.thumbnailUrl),
          sortOrder: v.sortOrder,
          createdAt: serverTimestamp(),
        },
      });
    });

    INITIAL_PACKAGES.forEach((p, idx) => {
      ops.push({
        ref: doc(db, 'packages', `pkg-${idx + 1}`),
        data: {
          name: clampStr(p.name, 120),
          price: clampStr(p.price, 60),
          subtitle: clampStr(p.subtitle, 160),
          features: clampStr(p.features, 2000),
          isFeatured: p.isFeatured ? 1 : 0,
          sortOrder: p.sortOrder,
          createdAt: serverTimestamp(),
        },
      });
    });

    INITIAL_REVIEWS.forEach((r, idx) => {
      ops.push({
        ref: doc(db, 'reviews', `rev-${idx + 1}`),
        data: {
          clientName: clampStr(r.clientName, 120),
          eventInfo: clampStr(r.eventInfo, 160),
          quote: clampStr(r.quote, 1200),
          rating: Math.min(5, Math.max(1, r.rating)),
          sortOrder: r.sortOrder,
          createdAt: serverTimestamp(),
        },
      });
    });

    INITIAL_FAQS.forEach((f, idx) => {
      ops.push({
        ref: doc(db, 'faqs', `faq-${idx + 1}`),
        data: {
          question: clampStr(f.question, 300),
          answer: clampStr(f.answer, 2000),
          sortOrder: f.sortOrder,
          createdAt: serverTimestamp(),
        },
      });
    });

    // Put settings/studio last so `seeded: true` is only written after all catalog docs succeed
    ops.push({
      ref: doc(db, 'settings', 'studio'),
      data: {
        ...INITIAL_SETTINGS,
        seeded: true,
        updatedAt: serverTimestamp(),
      },
    });

    // Commit in small batches (<= 15 ops) so Firestore rules always stay under per-batch read limits
    const CHUNK_SIZE = 15;
    for (let i = 0; i < ops.length; i += CHUNK_SIZE) {
      const batch = writeBatch(db);
      ops.slice(i, i + CHUNK_SIZE).forEach((op) => {
        batch.set(op.ref, op.data);
      });
      await batch.commit();
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'seed');
  }
}

// ---------- Admin Settings ----------
export async function saveSettingsInFirestore(settings: SiteSettings): Promise<void> {
  try {
    await setDoc(doc(db, 'settings', 'studio'), {
      brandName: clampStr(settings.brandName, 120) || 'R Sandeep Photography',
      tagline: clampStr(settings.tagline, 160),
      heroHeading: clampStr(settings.heroHeading, 200),
      heroSubheading: clampStr(settings.heroSubheading, 260),
      aboutHeading: clampStr(settings.aboutHeading, 120),
      aboutBody: clampStr(settings.aboutBody, 2000),
      aboutExtended: clampStr(settings.aboutExtended, 2000),
      founderName: clampStr(settings.founderName, 120),
      founderRole: clampStr(settings.founderRole, 160),
      founderQuote: clampStr(settings.founderQuote, 500),
      founderBio: clampStr(settings.founderBio, 2000),
      primaryPhone: clampStr(settings.primaryPhone, 40) || '+91 94153 62280',
      secondaryPhone: clampStr(settings.secondaryPhone, 40),
      maharajganjPhone: clampStr(settings.maharajganjPhone, 40) || '+91 94153 62280',
      whatsappNumber: clampStr(settings.whatsappNumber, 24) || '919415362280',
      email: clampStr(settings.email, 160),
      instagramUrl: cleanUrl(settings.instagramUrl),
      instagramHandle: clampStr(settings.instagramHandle, 80),
      youtubeUrl: cleanUrl(settings.youtubeUrl),
      facebookUrl: cleanUrl(settings.facebookUrl),
      gorakhpurAddress: clampStr(settings.gorakhpurAddress, 400),
      gorakhpurMapsUrl: cleanUrl(settings.gorakhpurMapsUrl),
      maharajganjAddress: clampStr(settings.maharajganjAddress, 400),
      maharajganjMapsUrl: cleanUrl(settings.maharajganjMapsUrl),
      heroVideoUrl: cleanUrl(settings.heroVideoUrl),
      logoUrl: cleanUrl(settings.logoUrl),
      domainUrl: cleanUrl(settings.domainUrl, 300),
      alternateDomain: cleanUrl(settings.alternateDomain, 300),
      experienceYears: clampStr(settings.experienceYears, 30),
      filmsDelivered: clampStr(settings.filmsDelivered, 30),
      instagramFollowers: clampStr(settings.instagramFollowers, 30),
      serviceAreas: clampStr(settings.serviceAreas, 2000),
      seeded: true,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'settings/studio');
  }
}

// ---------- Admin Categories CRUD ----------
export async function createCategoryInFirestore(input: {
  name: string;
  description?: string;
  coverUrl?: string;
}): Promise<CategoryItem> {
  const name = clampStr(input.name, 80);
  if (!name) throw new Error('Please enter an album name.');
  const slug = slugify(name);
  const id = slug;
  try {
    const existing = await getDoc(doc(db, 'categories', id));
    const finalId = existing.exists() ? makeSafeId(slug) : id;
    await setDoc(doc(db, 'categories', finalId), {
      name,
      slug: finalId,
      description: clampStr(input.description || '', 300),
      coverUrl: cleanUrl(input.coverUrl || ''),
      sortOrder: 50,
      photoCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return {
      id: finalId,
      name,
      slug: finalId,
      description: clampStr(input.description || '', 300),
      coverUrl: cleanUrl(input.coverUrl || ''),
      sortOrder: 50,
      photoCount: 0,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `categories/${id}`);
  }
}

export async function updateCategoryInFirestore(input: {
  id: EntityId;
  oldName: string;
  name: string;
  description?: string;
  coverUrl?: string;
}): Promise<void> {
  const catId = String(input.id);
  const newName = clampStr(input.name, 80);
  if (!newName) throw new Error('Album name cannot be empty.');
  try {
    const updatePayload: Record<string, unknown> = {
      name: newName,
      updatedAt: serverTimestamp(),
    };
    if (input.description !== undefined) updatePayload.description = clampStr(input.description, 300);
    if (input.coverUrl !== undefined) updatePayload.coverUrl = cleanUrl(input.coverUrl);

    await updateDoc(doc(db, 'categories', catId), updatePayload);

    if (input.oldName && input.oldName !== newName) {
      const photosSnap = await getDocs(query(collection(db, 'photos'), where('category', '==', input.oldName), limit(300)));
      if (!photosSnap.empty) {
        const batch = writeBatch(db);
        photosSnap.docs.forEach((d) => {
          batch.update(d.ref, { category: newName, updatedAt: serverTimestamp() });
        });
        await batch.commit();
      }
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `categories/${catId}`);
  }
}

export async function deleteCategoryInFirestore(input: {
  cat: CategoryItem;
  mode: 'move' | 'delete';
  moveToCat?: CategoryItem;
}): Promise<void> {
  const catId = String(input.cat.id);
  try {
    const photosSnap = await getDocs(query(collection(db, 'photos'), where('category', '==', input.cat.name), limit(300)));
    const batch = writeBatch(db);
    if (input.mode === 'move' && input.moveToCat) {
      photosSnap.docs.forEach((d) => {
        batch.update(d.ref, { category: input.moveToCat!.name, updatedAt: serverTimestamp() });
      });
      if (!photosSnap.empty) {
        batch.update(doc(db, 'categories', String(input.moveToCat.id)), {
          photoCount: increment(photosSnap.size),
          updatedAt: serverTimestamp(),
        });
      }
    } else {
      photosSnap.docs.forEach((d) => batch.delete(d.ref));
    }
    batch.delete(doc(db, 'categories', catId));
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `categories/${catId}`);
  }
}

// ---------- Admin Photos CRUD + Bulk ----------
export async function bulkCreatePhotosInFirestore(input: {
  category: CategoryItem;
  items: Array<{ title: string; url: string; thumbUrl?: string; isHero?: boolean }>;
}): Promise<void> {
  if (input.items.length === 0) return;
  try {
    const batch = writeBatch(db);
    let added = 0;
    for (const item of input.items) {
      const url = cleanUrl(item.url);
      if (!url) continue;
      const id = makeSafeId('photo');
      const title = clampStr(item.title, 160) || 'Studio Photograph';
      const thumbUrl = cleanUrl(item.thumbUrl || '');
      batch.set(doc(db, 'photos', id), {
        title,
        category: clampStr(input.category.name, 80),
        url,
        thumbUrl,
        alt: clampStr(`${title} — R Sandeep Photography Gorakhpur`, 300),
        isHero: item.isHero ? 1 : 0,
        sortOrder: 0,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      added++;
    }
    if (added > 0) {
      const catUpdates: Record<string, unknown> = {
        photoCount: increment(added),
        updatedAt: serverTimestamp(),
      };
      if (!input.category.coverUrl && input.items[0]) {
        catUpdates.coverUrl = cleanUrl(input.items[0].thumbUrl || input.items[0].url);
      }
      batch.update(doc(db, 'categories', String(input.category.id)), catUpdates);
    }
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'photos');
  }
}

export async function updatePhotoInFirestore(input: {
  photo: PhotoItem;
  title: string;
  categoryName: string;
  categories: CategoryItem[];
  isHero: boolean;
}): Promise<void> {
  const id = String(input.photo.id);
  try {
    const batch = writeBatch(db);
    batch.update(doc(db, 'photos', id), {
      title: clampStr(input.title, 160),
      category: clampStr(input.categoryName, 80),
      url: cleanUrl(input.photo.url),
      thumbUrl: cleanUrl(input.photo.thumbUrl || ''),
      alt: clampStr(`${input.title} — R Sandeep Photography Gorakhpur`, 300),
      isHero: input.isHero ? 1 : 0,
      updatedAt: serverTimestamp(),
    });
    if (input.photo.category !== input.categoryName) {
      const oldCat = input.categories.find((c) => c.name === input.photo.category);
      const newCat = input.categories.find((c) => c.name === input.categoryName);
      if (oldCat) {
        batch.update(doc(db, 'categories', String(oldCat.id)), {
          photoCount: Math.max(0, oldCat.photoCount - 1),
          updatedAt: serverTimestamp(),
        });
      }
      if (newCat) {
        batch.update(doc(db, 'categories', String(newCat.id)), {
          photoCount: increment(1),
          updatedAt: serverTimestamp(),
        });
      }
    }
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `photos/${id}`);
  }
}

export async function bulkMovePhotosInFirestore(input: {
  photos: PhotoItem[];
  targetCat: CategoryItem;
  categories: CategoryItem[];
}): Promise<void> {
  if (input.photos.length === 0) return;
  try {
    const batch = writeBatch(db);
    const decrementByCat = new Map<string, number>();
    let movedToTarget = 0;

    for (const p of input.photos) {
      if (p.category === input.targetCat.name) continue;
      batch.update(doc(db, 'photos', String(p.id)), {
        category: input.targetCat.name,
        updatedAt: serverTimestamp(),
      });
      decrementByCat.set(p.category, (decrementByCat.get(p.category) || 0) + 1);
      movedToTarget++;
    }

    for (const [oldName, count] of decrementByCat.entries()) {
      const oldCat = input.categories.find((c) => c.name === oldName);
      if (oldCat) {
        batch.update(doc(db, 'categories', String(oldCat.id)), {
          photoCount: Math.max(0, oldCat.photoCount - count),
          updatedAt: serverTimestamp(),
        });
      }
    }
    if (movedToTarget > 0) {
      batch.update(doc(db, 'categories', String(input.targetCat.id)), {
        photoCount: increment(movedToTarget),
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, 'photos');
  }
}

export async function bulkDeletePhotosInFirestore(input: {
  photos: PhotoItem[];
  categories: CategoryItem[];
}): Promise<void> {
  if (input.photos.length === 0) return;
  try {
    const batch = writeBatch(db);
    const decrementByCat = new Map<string, number>();
    for (const p of input.photos) {
      batch.delete(doc(db, 'photos', String(p.id)));
      decrementByCat.set(p.category, (decrementByCat.get(p.category) || 0) + 1);
    }
    for (const [catName, count] of decrementByCat.entries()) {
      const cat = input.categories.find((c) => c.name === catName);
      if (cat) {
        batch.update(doc(db, 'categories', String(cat.id)), {
          photoCount: Math.max(0, cat.photoCount - count),
          updatedAt: serverTimestamp(),
        });
      }
    }
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, 'photos');
  }
}

// ---------- Admin Videos / Packages / Reviews / FAQs CRUD ----------
export async function addVideoInFirestore(input: {
  title: string;
  youtubeId: string;
  venue: string;
  category: string;
}): Promise<void> {
  const yt = extractYouTubeId(input.youtubeId);
  if (!yt || yt.length < 6) throw new Error('Enter a valid YouTube link or video ID.');
  const id = makeSafeId('vid');
  try {
    await setDoc(doc(db, 'videos', id), {
      title: clampStr(input.title, 200),
      youtubeId: yt,
      venue: clampStr(input.venue, 160),
      category: clampStr(input.category, 60) || 'Wedding',
      thumbnailUrl: `https://i.ytimg.com/vi/${yt}/hqdefault.jpg`,
      sortOrder: 0,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `videos/${id}`);
  }
}

export async function deleteVideoInFirestore(id: EntityId): Promise<void> {
  try {
    await deleteDoc(doc(db, 'videos', String(id)));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `videos/${String(id)}`);
  }
}

export async function addPackageInFirestore(input: {
  name: string;
  price: string;
  subtitle: string;
  features: string;
  isFeatured: boolean;
}): Promise<void> {
  const id = makeSafeId('pkg');
  try {
    await setDoc(doc(db, 'packages', id), {
      name: clampStr(input.name, 120),
      price: clampStr(input.price, 60),
      subtitle: clampStr(input.subtitle, 160),
      features: clampStr(input.features, 2000),
      isFeatured: input.isFeatured ? 1 : 0,
      sortOrder: 10,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `packages/${id}`);
  }
}

export async function deletePackageInFirestore(id: EntityId): Promise<void> {
  try {
    await deleteDoc(doc(db, 'packages', String(id)));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `packages/${String(id)}`);
  }
}

export async function addReviewInFirestore(input: {
  clientName: string;
  eventInfo: string;
  quote: string;
  rating: number;
}): Promise<void> {
  const id = makeSafeId('rev');
  try {
    await setDoc(doc(db, 'reviews', id), {
      clientName: clampStr(input.clientName, 120),
      eventInfo: clampStr(input.eventInfo, 160),
      quote: clampStr(input.quote, 1200),
      rating: Math.min(5, Math.max(1, Number(input.rating) || 5)),
      sortOrder: 0,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `reviews/${id}`);
  }
}

export async function deleteReviewInFirestore(id: EntityId): Promise<void> {
  try {
    await deleteDoc(doc(db, 'reviews', String(id)));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `reviews/${String(id)}`);
  }
}

export async function addFaqInFirestore(input: { question: string; answer: string }): Promise<void> {
  const id = makeSafeId('faq');
  try {
    await setDoc(doc(db, 'faqs', id), {
      question: clampStr(input.question, 300),
      answer: clampStr(input.answer, 2000),
      sortOrder: 10,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `faqs/${id}`);
  }
}

export async function deleteFaqInFirestore(id: EntityId): Promise<void> {
  try {
    await deleteDoc(doc(db, 'faqs', String(id)));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `faqs/${String(id)}`);
  }
}
