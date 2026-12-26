import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/restaurantData';
import { LiquidGlassCard } from './LiquidGlassCard';
import { SafeImage } from './SafeImage';

const GALLERY_FILTERS: Array<'All' | GalleryItem['category']> = [
  'All',
  'Ambiance',
  'Signature Dishes',
  'Celebrations',
  'Menu Cards',
];

export function GallerySection() {
  const [filter, setFilter] = useState<'All' | GalleryItem['category']>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % visibleItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeIndex, visibleItems.length]);

  return (
    <section id="gallery" className="relative overflow-hidden bg-transparent py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-medium tracking-[0.22em] text-[#E5A93C]">VISUAL GALLERY</p>
            <h2 className="font-display text-balance mt-3 text-[clamp(2.1rem,4vw,3.3rem)] font-semibold leading-[1.08] text-[#FAF6F1]">
              Moments & Menu Cards
            </h2>
          </motion.div>

          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {GALLERY_FILTERS.map((cat) => {
              const selected = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setFilter(cat);
                    setActiveIndex(null);
                  }}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 ${
                    selected
                      ? 'bg-gradient-to-r from-[#D92B11] to-[#EA580C] text-[#FAF6F1] shadow-[0_6px_20px_-6px_rgba(234,88,12,0.8)]'
                      : 'liquid-glass-pill text-[#CFC3BB] hover:text-[#FAF6F1]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
              >
                <LiquidGlassCard className="h-full p-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="group relative block h-full w-full overflow-hidden rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]"
                    aria-label={`View larger image of ${item.title}`}
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-[#090707] ${
                        item.isDocument ? 'aspect-[3/4]' : 'aspect-[4/3]'
                      }`}
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${
                          item.isDocument
                            ? 'object-cover object-top'
                            : item.id === 'gal-celebration'
                            ? 'object-cover object-top'
                            : 'object-cover object-center'
                        }`}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090707]/90 via-[#090707]/20 to-transparent" />
                      <span className="liquid-glass-pill absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full text-[#FAF6F1] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <Expand className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                        <p className="text-xs font-medium tracking-[0.14em] text-[#E5A93C]">
                          {item.category}
                        </p>
                        <h3 className="font-display mt-1 text-lg font-semibold text-[#FAF6F1]">
                          {item.title}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs text-[#D6CBC2]">{item.caption}</p>
                      </div>
                    </div>
                  </button>
                </LiquidGlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Liquid Glass Lightbox */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/88 p-4 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass-strong relative w-full max-w-5xl overflow-hidden rounded-3xl"
            >
              <div className="relative max-h-[75vh] w-full bg-[#090707]/85">
                <SafeImage
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="mx-auto max-h-[75vh] w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close lightbox"
                  className="liquid-glass-pill absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-[#FAF6F1] hover:border-[#E5A93C]"
                >
                  <X className="h-5 w-5" />
                </button>
                {visibleItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (activeIndex - 1 + visibleItems.length) % visibleItems.length
                        )
                      }
                      aria-label="Previous gallery photo"
                      className="liquid-glass-pill absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-[#FAF6F1] hover:border-[#E5A93C]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIndex((activeIndex + 1) % visibleItems.length)}
                      aria-label="Next gallery photo"
                      className="liquid-glass-pill absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-[#FAF6F1] hover:border-[#E5A93C]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
              <div className="flex flex-col gap-1 border-t border-white/12 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                  <p className="text-xs tracking-[0.16em] text-[#E5A93C]">{activeItem.category}</p>
                  <h3 className="font-display text-xl font-semibold text-[#FAF6F1]">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#CFC3BB]">{activeItem.caption}</p>
                </div>
                <span className="shrink-0 text-xs tabular-nums text-[#B6ABA3]">
                  {activeIndex + 1} / {visibleItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
