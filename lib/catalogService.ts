import { db, isConfigValid } from './firebase';
import { collection, onSnapshot, query, doc, getDoc } from 'firebase/firestore';
import { CategoryItem } from '@/components/CategoryGateway';
import { PortfolioItem } from '@/components/MasonryModal';

let catalogInitializedConfirmed = false;

function safeLocalStorageSet(key: string, value: unknown) {
  if (typeof window === 'undefined') return;
  try {
    const json = JSON.stringify(value);
    if (json.length > 2_500_000) return;
    localStorage.setItem(key, json);
  } catch {
    // Ignore localStorage quota overflow
  }
}

async function checkCatalogInitialized(): Promise<boolean> {
  if (catalogInitializedConfirmed) return true;
  if (!isConfigValid || !db) return false;
  try {
    const snap = await getDoc(doc(db, 'settings', 'catalog'));
    if (snap.exists() && snap.data()?.initialized) {
      catalogInitializedConfirmed = true;
      return true;
    }
  } catch {
    // Ignore network error
  }
  return false;
}

function getPhotoTimestamp(photo: PortfolioItem): number {
  if (typeof photo.createdAt === 'number') return photo.createdAt;
  if (photo.id.startsWith('PHOTO_')) {
    const parsed = parseInt(photo.id.split('_')[1], 10);
    if (!Number.isNaN(parsed)) return parsed;
  }
  return 0;
}

export function subscribeToCategories(
  fallback: CategoryItem[],
  onUpdate: (categories: CategoryItem[]) => void
) {
  if (isConfigValid && db) {
    try {
      const q = query(collection(db, 'categories'));
      const unsubscribe = onSnapshot(
        q,
        async (snapshot) => {
          const list: CategoryItem[] = [];
          const seen = new Set<string>();
          snapshot.forEach((docSnap) => {
            if (seen.has(docSnap.id)) return;
            seen.add(docSnap.id);
            const data = docSnap.data() as CategoryItem;
            list.push({ ...data, id: docSnap.id });
          });

          if (list.length > 0) {
            catalogInitializedConfirmed = true;
            onUpdate(list);
            safeLocalStorageSet('rsandeep_categories', list);
            return;
          }

          const initialized = await checkCatalogInitialized();
          if (initialized || !snapshot.metadata.fromCache) {
            onUpdate([]);
            safeLocalStorageSet('rsandeep_categories', []);
          } else {
            loadFromLocalOrFallback(fallback, onUpdate);
          }
        },
        (error) => {
          console.warn('Firestore categories listener error, using local fallback:', error);
          loadFromLocalOrFallback(fallback, onUpdate);
        }
      );
      return unsubscribe;
    } catch (e) {
      console.warn('Firestore subscription failed:', e);
    }
  }

  return loadFromLocalOrFallback(fallback, onUpdate);
}

function loadFromLocalOrFallback(
  fallback: CategoryItem[],
  onUpdate: (categories: CategoryItem[]) => void
) {
  if (typeof window === 'undefined') return () => {};

  const saved = localStorage.getItem('rsandeep_categories');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        onUpdate(parsed);
      } else {
        onUpdate(fallback);
      }
    } catch {
      onUpdate(fallback);
    }
  } else {
    onUpdate(fallback);
  }

  const handleStorage = (e: StorageEvent) => {
    if (e.key === 'rsandeep_categories' && e.newValue) {
      try {
        const parsed = JSON.parse(e.newValue);
        if (Array.isArray(parsed)) {
          onUpdate(parsed);
        }
      } catch {}
    }
  };

  window.addEventListener('storage', handleStorage);
  return () => window.removeEventListener('storage', handleStorage);
}

export function subscribeToPhotos(
  fallback: PortfolioItem[],
  onUpdate: (photos: PortfolioItem[]) => void
) {
  if (isConfigValid && db) {
    try {
      const q = query(collection(db, 'photos'));
      const unsubscribe = onSnapshot(
        q,
        async (snapshot) => {
          const list: PortfolioItem[] = [];
          const seen = new Set<string>();
          snapshot.forEach((docSnap) => {
            if (seen.has(docSnap.id)) return;
            seen.add(docSnap.id);
            const data = docSnap.data() as PortfolioItem;
            list.push({ ...data, id: docSnap.id });
          });

          // Newest uploaded photos appear first
          list.sort((a, b) => getPhotoTimestamp(b) - getPhotoTimestamp(a));

          if (list.length > 0) {
            catalogInitializedConfirmed = true;
            onUpdate(list);
            safeLocalStorageSet('rsandeep_portfolio', list);
            return;
          }

          const initialized = await checkCatalogInitialized();
          if (initialized || !snapshot.metadata.fromCache) {
            onUpdate([]);
            safeLocalStorageSet('rsandeep_portfolio', []);
          } else {
            loadPhotosFromLocalOrFallback(fallback, onUpdate);
          }
        },
        (error) => {
          console.warn('Firestore photos listener error, using local fallback:', error);
          loadPhotosFromLocalOrFallback(fallback, onUpdate);
        }
      );
      return unsubscribe;
    } catch (e) {
      console.warn('Firestore photo subscription failed:', e);
    }
  }

  return loadPhotosFromLocalOrFallback(fallback, onUpdate);
}

function loadPhotosFromLocalOrFallback(
  fallback: PortfolioItem[],
  onUpdate: (photos: PortfolioItem[]) => void
) {
  if (typeof window === 'undefined') return () => {};

  const saved = localStorage.getItem('rsandeep_portfolio');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        onUpdate(parsed);
      } else {
        onUpdate(fallback);
      }
    } catch {
      onUpdate(fallback);
    }
  } else {
    onUpdate(fallback);
  }

  const handleStorage = (e: StorageEvent) => {
    if (e.key === 'rsandeep_portfolio' && e.newValue) {
      try {
        const parsed = JSON.parse(e.newValue);
        if (Array.isArray(parsed)) {
          onUpdate(parsed);
        }
      } catch {}
    }
  };

  window.addEventListener('storage', handleStorage);
  return () => window.removeEventListener('storage', handleStorage);
}
