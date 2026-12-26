import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Check, Flame, Plus, Search, ShoppingBag, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  formatInr,
  IMAGES,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
} from '../data/restaurantData';
import { CulinaryMotif } from './CulinaryMotif';
import { LiquidGlassCard } from './LiquidGlassCard';
import { SafeImage } from './SafeImage';

interface MenuSectionProps {
  onAddToOrder: (item: MenuItem, sizeLabel?: 'Personal' | 'Medium') => void;
  totalItems: number;
  onOpenOrderDrawer: () => void;
}

const PRINTED_MENU_PAGES = [
  {
    title: 'Pizza, Combos, Tandoor & Indian Premium',
    src: IMAGES.menuPagePizza,
  },
  {
    title: 'Vegetarian Snacks, Soup, Chinese & Desserts',
    src: IMAGES.menuPageSnacks,
  },
  {
    title: 'Vegetables, Rice, Paneer, Dal & Indian Breads',
    src: IMAGES.menuPageMains,
  },
];

export function MenuSection({
  onAddToOrder,
  totalItems,
  onOpenOrderDrawer,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Highlights');
  const [searchQuery, setSearchQuery] = useState('');
  const [pizzaSize, setPizzaSize] = useState<Record<string, 'Personal' | 'Medium'>>({});
  const [recentlyAddedKey, setRecentlyAddedKey] = useState<string | null>(null);
  const [menuViewerOpen, setMenuViewerOpen] = useState(false);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      return MENU_ITEMS.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.subGroup.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      );
    }
    if (activeCategory === 'Highlights') {
      return MENU_ITEMS.filter((item) => item.featured);
    }
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory, searchQuery]);

  const handleAdd = (item: MenuItem) => {
    const size = item.mediumPriceInr ? pizzaSize[item.id] ?? 'Personal' : undefined;
    onAddToOrder(item, size);
    const key = `${item.id}-${size ?? 'std'}`;
    setRecentlyAddedKey(key);
    window.setTimeout(() => {
      setRecentlyAddedKey((prev) => (prev === key ? null : prev));
    }, 1000);
  };

  return (
    <section id="menu" className="relative overflow-hidden bg-transparent py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading + Actions */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <p className="text-xs font-medium tracking-[0.22em] text-[#E5A93C]">
              OFFICIAL MENU · 100% VEGETARIAN
            </p>
            <h2 className="font-display text-balance mt-3 text-[clamp(2.1rem,4vw,3.3rem)] font-semibold leading-[1.08] text-[#FAF6F1]">
              Crafted for Every Craving
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#CFC3BB] sm:text-base">
              Complete menu and INR prices from Spicy Lane Restaurant&apos;s printed menu cards.
              Choose your size on classic pizzas or view the original menu sheets anytime.
            </p>
          </motion.div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuViewerOpen(true)}
              className="liquid-glass-pill inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-sm font-medium text-[#FAF6F1] transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]"
            >
              <BookOpen className="h-4 w-4 text-[#E5A93C]" aria-hidden="true" />
              <span>Original Menu Cards</span>
            </button>

            <button
              type="button"
              onClick={onOpenOrderDrawer}
              className="liquid-glass-pill inline-flex items-center gap-2.5 whitespace-nowrap rounded-full px-5 py-3 text-sm font-medium text-[#FAF6F1] transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]"
            >
              <ShoppingBag className="h-4 w-4 text-[#E5A93C]" aria-hidden="true" />
              <span>Order Bag</span>
              <span className="font-semibold tabular-nums text-[#EA580C]">({totalItems})</span>
            </button>
          </div>
        </div>

        {/* Search + Category Liquid Glass Bar */}
        <div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex items-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:pb-0"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = !searchQuery.trim() && activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory(category);
                  }}
                  className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C] sm:text-sm ${
                    isActive ? 'text-[#FAF6F1]' : 'text-[#C8BCB4] hover:text-[#FAF6F1]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menuLiquidCategory"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-[#991B1B] via-[#D92B11] to-[#EA580C] shadow-[0_6px_24px_-6px_rgba(234,88,12,0.85)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full shrink-0 lg:w-64">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C8BCB4]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes..."
              aria-label="Search menu dishes"
              className="liquid-glass w-full rounded-full py-2.5 pl-10 pr-4 text-sm text-[#FAF6F1] placeholder:text-[#9E9289] focus:border-[#E5A93C] focus:outline-none focus:ring-1 focus:ring-[#E5A93C]"
            />
          </div>
        </div>

        {/* Result Count */}
        <p className="mt-5 text-xs text-[#B6ABA3]">
          Showing{' '}
          <span className="font-semibold tabular-nums text-[#E5A93C]">{filteredItems.length}</span>{' '}
          {searchQuery.trim()
            ? `matches for “${searchQuery.trim()}”`
            : activeCategory === 'Highlights'
            ? 'featured favourites across all kitchens (select a category above for full listings)'
            : `items in ${activeCategory}`}
        </p>

        {/* Dish Grid */}
        {filteredItems.length === 0 ? (
          <LiquidGlassCard className="mt-8 p-12 text-center">
            <p className="font-display text-xl text-[#FAF6F1]">No matching dishes found</p>
            <p className="mt-2 text-sm text-[#C8BCB4]">
              Try searching for Paneer, Pizza, Noodles, Dal, Naan, or Raita.
            </p>
          </LiquidGlassCard>
        ) : (
          <motion.div
            layout
            className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => {
                const selectedSize = item.mediumPriceInr
                  ? pizzaSize[item.id] ?? 'Personal'
                  : undefined;
                const displayPrice =
                  selectedSize === 'Medium' && item.mediumPriceInr
                    ? item.mediumPriceInr
                    : item.priceInr;
                const key = `${item.id}-${selectedSize ?? 'std'}`;
                const isAdded = recentlyAddedKey === key;

                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full"
                  >
                    <LiquidGlassCard className="group flex h-full flex-col transition-transform duration-300 hover:-translate-y-1">
                      <div className="flex h-full flex-col">
                        {item.image && activeCategory === 'Highlights' && !searchQuery.trim() ? (
                          <div className="relative aspect-[16/10] w-full overflow-hidden">
                            <SafeImage
                              src={item.image}
                              alt={item.name}
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120b0a] via-transparent to-transparent" />
                            {item.featuredNote && (
                              <span className="absolute bottom-2.5 left-4 text-xs font-medium tracking-[0.14em] text-[#E5A93C]">
                                {item.featuredNote}
                              </span>
                            )}
                          </div>
                        ) : null}

                        <div className="flex flex-1 flex-col p-6">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-2 text-xs text-[#C8BCB4]">
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E5A93C]/28 bg-[#090707]/50 text-[#E5A93C]">
                                <CulinaryMotif motif={item.motif} className="h-4.5 w-4.5" />
                              </span>
                              <span className="leading-tight">{item.subGroup}</span>
                            </div>

                            {item.spiceLevel && item.spiceLevel > 0 ? (
                              <span
                                className="inline-flex shrink-0 items-center gap-0.5 text-[#EA580C]"
                                aria-label={`Spice level ${item.spiceLevel} out of 3`}
                              >
                                {Array.from({ length: item.spiceLevel }).map((_, i) => (
                                  <Flame key={i} className="h-3.5 w-3.5 fill-current" />
                                ))}
                              </span>
                            ) : (
                              <span className="shrink-0 text-xs text-[#B6ABA3]">Mild</span>
                            )}
                          </div>

                          <h3 className="font-display mt-3.5 text-xl font-semibold text-[#FAF6F1] transition-colors group-hover:text-[#F2B857]">
                            {item.name}
                          </h3>

                          <p className="mt-2 flex-1 text-sm leading-relaxed text-[#C8BCB4]">
                            {item.description}
                          </p>

                          {/* Size Selector for Dual-Priced Pizzas */}
                          {item.mediumPriceInr && (
                            <div className="mt-4 flex items-center gap-2">
                              {(['Personal', 'Medium'] as const).map((sz) => {
                                const active = (pizzaSize[item.id] ?? 'Personal') === sz;
                                const price = sz === 'Medium' ? item.mediumPriceInr! : item.priceInr;
                                return (
                                  <button
                                    key={sz}
                                    type="button"
                                    onClick={() =>
                                      setPizzaSize((prev) => ({ ...prev, [item.id]: sz }))
                                    }
                                    className={`flex-1 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                                      active
                                        ? 'bg-gradient-to-r from-[#D92B11] to-[#EA580C] text-[#FAF6F1]'
                                        : 'border border-white/15 bg-[#090707]/40 text-[#C8BCB4] hover:border-[#E5A93C]/50'
                                    }`}
                                  >
                                    {sz} · <span className="tabular-nums">{formatInr(price)}</span>
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/12 pt-4">
                            <span className="text-lg font-semibold tabular-nums text-[#FAF6F1]">
                              {formatInr(displayPrice)}
                            </span>

                            <button
                              type="button"
                              onClick={() => handleAdd(item)}
                              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C] ${
                                isAdded
                                  ? 'bg-[#E5A93C] text-[#090707]'
                                  : 'liquid-glass-pill text-[#FAF6F1] hover:border-transparent hover:bg-gradient-to-r hover:from-[#D92B11] hover:to-[#EA580C]'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                                  Added
                                </>
                              ) : (
                                <>
                                  <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
                                  Add
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </LiquidGlassCard>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Original Printed Menu Sheets Modal */}
      <AnimatePresence>
        {menuViewerOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Original printed menu cards"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuViewerOpen(false)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-black/88 p-4 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass-strong relative max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-3xl p-5 sm:p-7"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-4">
                <div>
                  <p className="text-xs tracking-[0.18em] text-[#E5A93C]">SPICY LANE RESTAURANT</p>
                  <h3 className="font-display text-xl font-semibold text-[#FAF6F1] sm:text-2xl">
                    Original Printed Menu Cards
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuViewerOpen(false)}
                  aria-label="Close menu cards"
                  className="liquid-glass-pill flex h-10 w-10 items-center justify-center rounded-full text-[#FAF6F1] hover:border-[#E5A93C]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
                {PRINTED_MENU_PAGES.map((page) => (
                  <figure key={page.title} className="overflow-hidden rounded-2xl border border-white/12 bg-[#090707]">
                    <SafeImage
                      src={page.src}
                      alt={page.title}
                      className="w-full object-contain"
                    />
                    <figcaption className="p-3 text-xs text-[#D6CBC2]">{page.title}</figcaption>
                  </figure>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
