import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_PHOTOS,
  type GalleryCategory,
  type GalleryPhoto,
} from '../data/restaurant';

const GALLERY_FILTERS: GalleryCategory[] = [
  'All',
  'Exterior',
  'Dining Halls',
  'Booth Seating',
  'Lighting & Decor',
];

export function LightboxModal({
  photos,
  activeIndex,
  onClose,
  onSelectIndex,
}: {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, onClose, onSelectIndex, photos.length]);

  if (activeIndex === null) return null;
  const photo = photos[activeIndex];
  if (!photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${photo.title} photo preview`}
      className="fixed inset-0 z-[100] bg-[#0E0D0C]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close photo preview"
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-10 w-11 h-11 rounded-full border border-[#FCF9F4]/25 bg-[#151413]/80 text-[#FCF9F4] hover:border-[#C8A252] hover:text-[#DCBC76] inline-flex items-center justify-center transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      <div
        className="relative w-full max-w-5xl flex flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full flex items-center justify-center">
          <button
            type="button"
            onClick={() =>
              onSelectIndex((activeIndex - 1 + photos.length) % photos.length)
            }
            aria-label="Previous photograph"
            className="absolute left-2 sm:-left-14 z-10 w-11 h-11 rounded-full border border-[#FCF9F4]/25 bg-[#151413]/80 text-[#FCF9F4] hover:border-[#C8A252] hover:text-[#DCBC76] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <img
            src={photo.src}
            alt={photo.alt}
            referrerPolicy="no-referrer"
            className="max-h-[72vh] w-auto max-w-full object-contain rounded-sm border border-[#C8A252]/25 shadow-2xl"
          />

          <button
            type="button"
            onClick={() => onSelectIndex((activeIndex + 1) % photos.length)}
            aria-label="Next photograph"
            className="absolute right-2 sm:-right-14 z-10 w-11 h-11 rounded-full border border-[#FCF9F4]/25 bg-[#151413]/80 text-[#FCF9F4] hover:border-[#C8A252] hover:text-[#DCBC76] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="text-center max-w-2xl px-4">
          <p className="text-xs tracking-[0.16em] uppercase text-[#DCBC76] tabular-nums">
            {photo.category} · {activeIndex + 1} / {photos.length}
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FCF9F4] mt-1">
            {photo.title}
          </h3>
          <p className="text-sm text-[#EDE4D5]/80 mt-1.5 leading-relaxed">
            {photo.caption}
          </p>
        </div>
      </div>
    </div>
  );
}

export function GallerySection({
  onOpenPhoto,
}: {
  onOpenPhoto: (indexInAll: number) => void;
}) {
  const [filter, setFilter] = useState<GalleryCategory>('All');

  const visiblePhotos =
    filter === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === filter);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#151413] text-[#FCF9F4] py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b border-[#FCF9F4]/12">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#DCBC76] font-semibold mb-3">
              Restaurant Ambience · Photo Gallery
            </p>
            <h2
              id="gallery-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] font-semibold text-[#FCF9F4]"
            >
              Step Inside Our Beautiful Dining Space
            </h2>
            <p className="text-sm sm:text-[15px] text-[#EDE4D5]/80 mt-3 leading-relaxed">
              Original exterior and interior photographs showcasing our arched
              entrance, burgundy velvet seating, warm lighting, and botanical
              decor. Click any photograph to inspect full screen.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery photos"
            className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
          >
            {GALLERY_FILTERS.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={filter === category}
                onClick={() => setFilter(category)}
                className={`px-4 py-2 text-xs sm:text-[13px] font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  filter === category
                    ? 'bg-[#C8A252] text-[#141312]'
                    : 'bg-[#22201E] text-[#EDE4D5] hover:bg-[#35312E]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Curated Grid showcasing all 9 authentic photographs */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visiblePhotos.map((photo) => {
            const globalIndex = GALLERY_PHOTOS.findIndex(
              (item) => item.id === photo.id
            );
            const isHeroWide = filter === 'All' && photo.featuredSpan === 'wide';

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => onOpenPhoto(globalIndex)}
                className={`group relative overflow-hidden rounded-sm bg-[#22201E] text-left border border-[#C8A252]/15 hover:border-[#C8A252]/55 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A252] cursor-pointer ${
                  isHeroWide
                    ? 'sm:col-span-2 aspect-[16/10]'
                    : 'aspect-[4/5]'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C]/90 via-[#0E0D0C]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
                />

                <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#151413]/75 border border-[#FCF9F4]/20 text-[#FCF9F4] inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[11px] tracking-[0.14em] uppercase text-[#DCBC76]">
                    {photo.category}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#FCF9F4] mt-0.5 leading-snug">
                    {photo.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
