import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../config/hotelConfig';
import { SITE_IMAGES } from '../config/images';
import { PageHero } from '../components/PageHero';
import { PhotoFrame } from '../components/PhotoFrame';
import { usePageMeta } from '../hooks/usePageMeta';

export function GalleryPage() {
  usePageMeta({
    title: 'Photography Gallery – Hotel Radoli House, Jaipur',
    description:
      'Browse the photography gallery of Hotel Radoli House, Jaipur across Hotel Exterior, Rooms, Flame Onn Restaurant, Rooftop, Common Swimming Pool, Interiors, and Hotel Areas.',
  });

  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredItems = GALLERY_ITEMS.filter((item) =>
    selectedCategory === 'All' ? true : item.category === selectedCategory
  );

  const closeLightbox = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);
  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] : null;
  const activeAsset = activeItem ? SITE_IMAGES[activeItem.imageKey] : null;

  return (
    <div className="fade-in-view">
      <PageHero
        kicker="Visual Showcase"
        title="Hotel Gallery"
        subtitle="Explore exterior views, rooms, Flame Onn Restaurant, the rooftop terrace, common swimming pool, and heritage interiors at Hotel Radoli House."
        imageKey="hotelExteriorNight"
      />

      {/* Transparent Placeholder Notice */}
      <section className="bg-[#f4ece0] border-b border-[#ddd0bc] py-4">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex items-start gap-3 text-xs sm:text-sm text-[#614b3e]">
          <Info className="w-4 h-4 text-[#856527] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            Images labeled as illustrative previews or placeholder plates are temporary slots
            ready to be replaced with original Hotel Radoli House photographs inside{' '}
            <code className="font-mono text-[#3e2418] bg-[#fbf7f0] px-1">src/config/images.ts</code>.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#fbf7f0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap gap-2 mb-10 pb-5 border-b border-[#e3d7c5]"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setActiveIndex(null);
                  }}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#3e2418] text-[#fbf7f0] border-[#3e2418]'
                      : 'bg-white text-[#614b3e] border-[#ddd0bc] hover:text-[#3e2418] hover:border-[#a7823a]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Responsive Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <figure key={item.id} className="group bg-white border border-[#ddd0bc]">
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Open ${item.title} in lightbox`}
                  className="block w-full text-left overflow-hidden focus-visible:outline-2 focus-visible:outline-[#a7823a]"
                >
                  <PhotoFrame
                    imageKey={item.imageKey}
                    aspectClass="aspect-[4/3]"
                    placeholderTitle={item.title}
                    showPreviewLabel
                    imgClassName="group-hover:scale-[1.03]"
                  />
                </button>
                <figcaption className="p-4 flex items-baseline justify-between gap-3">
                  <span className="font-display text-xl font-medium text-[#3e2418]">
                    {item.title}
                  </span>
                  <span className="text-[11px] text-[#856527] shrink-0">
                    {item.category}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && activeAsset && (
        <div
          className="fixed inset-0 z-50 bg-[#1a0e08]/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close gallery lightbox"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 flex items-center justify-center text-[#fbf7f0] bg-[#2a170e]/80 border border-[#a7823a]/40 hover:bg-[#3e2418] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center text-[#fbf7f0] bg-[#2a170e]/80 border border-[#a7823a]/40 hover:bg-[#3e2418] transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next image"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center text-[#fbf7f0] bg-[#2a170e]/80 border border-[#a7823a]/40 hover:bg-[#3e2418] transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div
            className="w-full max-w-4xl bg-[#fbf7f0] border border-[#a7823a]/40 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <PhotoFrame
              imageKey={activeItem.imageKey}
              aspectClass="aspect-[16/10]"
              placeholderTitle={activeItem.title}
              loading="eager"
            />
            <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[#ddd0bc]">
              <div>
                <h3 className="font-display text-2xl font-medium text-[#3e2418]">
                  {activeItem.title}
                </h3>
                <p className="text-xs text-[#614b3e] mt-0.5">{activeAsset.caption}</p>
              </div>
              <p className="text-xs text-[#856527] tabular-nums shrink-0">
                {activeItem.category} · {(activeIndex ?? 0) + 1} / {filteredItems.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
