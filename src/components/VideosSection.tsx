import { useEffect, useState } from 'react';
import { ExternalLink, Play, X } from 'lucide-react';
import type { SiteSettings, VideoItem } from '../types';
import { filterVideosByCategory, safeHref } from '../utils/seo';

interface VideosSectionProps {
  videos: VideoItem[];
  settings: SiteSettings;
}

const VIDEO_CATS = ['All', 'Wedding', 'Pre-Wedding', 'Engagement', 'Anniversary'];

export default function VideosSection({ videos, settings }: VideosSectionProps) {
  const [category, setCategory] = useState('All');
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const filtered = filterVideosByCategory(videos, category);

  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeVideo]);

  return (
    <section id="videos" className="py-20 md:py-24 bg-[#181515] text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-white">Wedding Films &amp; Videos</h2>
          <div className="w-14 h-0.5 bg-[#C89B3C] mx-auto mt-4 mb-5" />
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            Watch real 4K wedding highlights, Nauka Vihar pre-wedding films, engagements, and anniversary teasers filmed
            across Gorakhpur, Maharajganj, Padrauna, Khalilabad, and Varanasi.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {VIDEO_CATS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                category === cat
                  ? 'bg-[#9E1B32] text-white'
                  : 'bg-white/8 text-stone-200 border border-white/15 hover:bg-white/15'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((video) => (
            <button
              key={video.id}
              type="button"
              onClick={() => setActiveVideo(video)}
              className="group text-left bg-[#221D1D] rounded-lg overflow-hidden border border-white/10 hover:border-[#C89B3C]/60 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
            >
              <div className="relative aspect-video bg-black overflow-hidden">
                <img
                  src={video.thumbnailUrl}
                  alt={`${video.title} — ${video.venue}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/45 transition-colors flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full bg-[#9E1B32] text-white flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </span>
                </div>
              </div>
              <div className="p-4">
                <p className="text-xs text-amber-200/85">
                  {video.category} · {video.venue}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-medium text-white leading-snug">{video.title}</h3>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={safeHref(settings.youtubeUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-white/30 text-white hover:bg-white hover:text-[#181515] text-sm font-medium rounded-md transition-colors"
          >
            View All Films on YouTube
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Inline YouTube Cinema Player Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Playing video: ${activeVideo.title}`}
          className="fixed inset-0 z-50 bg-black/92 flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-black rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 bg-[#181515] border-b border-white/10">
              <div className="min-w-0 pr-4">
                <p className="text-sm font-medium text-white truncate">{activeVideo.title}</p>
                <p className="text-xs text-stone-400 truncate">{activeVideo.venue}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#9E1B32] text-white flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
