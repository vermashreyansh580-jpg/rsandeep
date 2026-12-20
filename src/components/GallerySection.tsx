import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, FolderOpen, Images, Loader2, X } from 'lucide-react';
import { fetchPhotosChunk } from '../services/firestoreStudio';
import type { CategoryItem, PhotoItem } from '../types';

interface GallerySectionProps {
  categories: CategoryItem[];
  totalPhotoCount: number;
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  refreshToken?: number;
  isSeedSource?: boolean;
}

const CHUNK_SIZE = 12;

export default function GallerySection({
  categories,
  totalPhotoCount,
  activeCategory,
  onCategoryChange,
  refreshToken = 0,
  isSeedSource = false,
}: GallerySectionProps) {
  const [albumPhotos, setAlbumPhotos] = useState<PhotoItem[]>([]);
  const [albumTotal, setAlbumTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [fetchError, setFetchError] = useState('');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const isAlbumOpen = activeCategory !== 'Albums' && activeCategory !== '';
  const activeMeta = categories.find((c) => c.name.toLowerCase() === activeCategory.toLowerCase());

  const fetchChunk = useCallback(
    async (category: string, offset: number, append: boolean) => {
      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
        setFetchError('');
      }
      try {
        const data = await fetchPhotosChunk({
          category,
          offset,
          limit: CHUNK_SIZE,
          useSeedFallback: isSeedSource,
        });
        setAlbumPhotos((prev) => {
          if (!append) return data.photos;
          const seen = new Set(prev.map((p) => p.id));
          const next = data.photos.filter((p) => !seen.has(p.id));
          return [...prev, ...next];
        });
        setAlbumTotal(data.total);
        setHasMore(data.hasMore);
      } catch {
        setFetchError('Could not load album photographs. Please try again.');
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [isSeedSource]
  );

  useEffect(() => {
    if (!isAlbumOpen) {
      setAlbumPhotos([]);
      setAlbumTotal(0);
      setHasMore(false);
      setLightboxIndex(null);
      return;
    }
    fetchChunk(activeCategory, 0, false);
  }, [activeCategory, isAlbumOpen, fetchChunk, refreshToken]);

  const handleLoadMore = useCallback(async () => {
    if (loadingMore || !hasMore) return;
    await fetchChunk(activeCategory, albumPhotos.length, true);
  }, [loadingMore, hasMore, fetchChunk, activeCategory, albumPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => {
          if (prev === null || albumPhotos.length === 0) return prev;
          const nextIdx = prev + 1;
          if (nextIdx >= albumPhotos.length - 2 && hasMore && !loadingMore) {
            void handleLoadMore();
          }
          return nextIdx % albumPhotos.length;
        });
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null || albumPhotos.length === 0 ? prev : (prev - 1 + albumPhotos.length) % albumPhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, albumPhotos.length, hasMore, loadingMore, handleLoadMore]);

  const activePhoto = lightboxIndex !== null ? albumPhotos[lightboxIndex] : null;
  const remaining = Math.max(0, albumTotal - albumPhotos.length);

  return (
    <section id="portfolio" className="py-20 md:py-24 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#181515]">Portfolio Albums</h2>
          <div className="w-14 h-0.5 bg-[#9E1B32] mx-auto mt-4 mb-5" />
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            {isAlbumOpen
              ? 'Showing full, uncropped photographs loaded in fast chunks. Click any frame to view in full resolution.'
              : `Explore ${categories.length} curated studio albums (${totalPhotoCount} real photographs). Select any album to view every full, uncropped photograph inside.`}
          </p>
        </div>

        {/* Default View: Clean Album / Category Cover Cards */}
        {!isAlbumOpen ? (
          <>
            {categories.length === 0 ? (
              <p className="text-center text-stone-500 mt-12">No portfolio albums created yet.</p>
            ) : (
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onCategoryChange(cat.name)}
                    className="group text-left bg-white rounded-xl overflow-hidden border border-stone-200 hover:border-[#9E1B32]/60 shadow-xs hover:shadow-md transition-all flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E1B32]"
                  >
                    {/* Full uncropped cover showcase on a warm neutral mat */}
                    <div className="w-full h-64 sm:h-72 bg-[#F2EFEA] flex items-center justify-center p-3 overflow-hidden">
                      {cat.coverUrl ? (
                        <img
                          src={cat.coverUrl}
                          alt={`${cat.name} album — R Sandeep Photography Gorakhpur`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="max-w-full max-h-full w-auto h-auto object-contain rounded transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <FolderOpen className="w-12 h-12 text-stone-300" />
                      )}
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-xl font-semibold text-[#181515] group-hover:text-[#9E1B32] transition-colors">
                          {cat.name}
                        </h3>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-stone-600 tabular-nums shrink-0">
                          <Images className="w-3.5 h-3.5 text-[#9E1B32]" />
                          {cat.photoCount}
                        </span>
                      </div>
                      {cat.description && (
                        <p className="mt-2 text-sm text-stone-600 leading-relaxed flex-1">{cat.description}</p>
                      )}
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E1B32]">
                        Open Album ({cat.photoCount} {cat.photoCount === 1 ? 'Photo' : 'Photos'}) →
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          /* Inside Selected Album: Full Uncropped Masonry Grid loaded in Chunks */
          <div className="mt-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onCategoryChange('Albums')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium bg-white border border-stone-300 hover:border-[#9E1B32] hover:text-[#9E1B32] text-[#181515] rounded-md transition-colors cursor-pointer shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" />
                  All Albums
                </button>
                <div className="min-w-0">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#181515] truncate">
                    {activeCategory === 'All' ? 'All Photographs' : activeCategory}
                  </h3>
                  <p className="text-xs text-stone-500 tabular-nums">
                    Showing {albumPhotos.length} of {albumTotal} full uncropped photographs
                    {activeMeta?.description ? ` · ${activeMeta.description}` : ''}
                  </p>
                </div>
              </div>

              {/* Compact album switcher */}
              <div className="flex flex-wrap items-center gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onCategoryChange(cat.name)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                      activeCategory.toLowerCase() === cat.name.toLowerCase()
                        ? 'bg-[#181515] text-white'
                        : 'bg-white text-stone-700 border border-stone-200 hover:border-[#9E1B32]'
                    }`}
                  >
                    {cat.name} ({cat.photoCount})
                  </button>
                ))}
              </div>
            </div>

            {fetchError && (
              <p role="alert" className="mt-6 text-center text-sm text-[#9E1B32]">
                {fetchError}
              </p>
            )}

            {loading ? (
              <div className="py-20 flex flex-col items-center justify-center gap-3 text-stone-500">
                <Loader2 className="w-7 h-7 animate-spin text-[#9E1B32]" />
                <p className="text-sm">Loading album photographs...</p>
              </div>
            ) : albumPhotos.length === 0 ? (
              <div className="py-16 text-center text-stone-500">
                <p className="text-sm">No photographs in this album yet.</p>
                <button
                  type="button"
                  onClick={() => onCategoryChange('Albums')}
                  className="mt-4 px-4 py-2 text-xs font-medium border border-stone-300 rounded-md hover:border-[#9E1B32] cursor-pointer"
                >
                  Back to Albums
                </button>
              </div>
            ) : (
              /* True uncropped natural aspect-ratio masonry columns — zero chopped heads or sides */
              <div className="mt-8 columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
                {albumPhotos.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="group block w-full break-inside-avoid text-left bg-white rounded-lg overflow-hidden border border-stone-200/90 hover:border-[#9E1B32]/50 shadow-xs transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E1B32]"
                  >
                    <img
                      src={photo.thumbUrl || photo.url}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                    <div className="px-4 py-2.5 flex items-baseline justify-between gap-3 border-t border-stone-100">
                      <span className="text-sm font-medium text-[#181515] truncate">{photo.title}</span>
                      <span className="text-[11px] text-stone-500 shrink-0">{photo.category}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {hasMore && !loading && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  disabled={loadingMore}
                  onClick={handleLoadMore}
                  className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold bg-[#181515] hover:bg-[#9E1B32] disabled:opacity-60 text-white rounded-md transition-colors cursor-pointer tabular-nums"
                >
                  {loadingMore && <Loader2 className="w-4 h-4 animate-spin" />}
                  {loadingMore
                    ? 'Loading Next Chunk...'
                    : `Load Next ${Math.min(CHUNK_SIZE, remaining)} Photos (${remaining} remaining)`}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Fullscreen Uncropped Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo viewer: ${activePhoto.title}`}
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close photo viewer"
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/15 hover:bg-[#9E1B32] text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex - 1 + albumPhotos.length) % albumPhotos.length);
            }}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            className="max-w-5xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.url}
              alt={activePhoto.alt}
              referrerPolicy="no-referrer"
              className="max-h-[82vh] w-auto max-w-full object-contain rounded"
            />
            <div className="text-center text-white">
              <p className="text-base font-medium">{activePhoto.title}</p>
              <p className="text-xs text-white/70 mt-1 tabular-nums">
                {activePhoto.category} · {lightboxIndex + 1} / {albumTotal || albumPhotos.length}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              const nextIdx = lightboxIndex + 1;
              if (nextIdx >= albumPhotos.length - 2 && hasMore && !loadingMore) {
                void handleLoadMore();
              }
              setLightboxIndex(nextIdx % albumPhotos.length);
            }}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
}
