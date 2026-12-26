import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { GooeyLiquidFilter } from './components/LiquidBackground';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { type CartEntry, OrderDrawer } from './components/OrderDrawer';
import { ReservationSection } from './components/ReservationSection';
import { ReviewsSection } from './components/ReviewsSection';
import { SpecialOfferSection } from './components/SpecialOfferSection';
import { formatInr, type MenuItem } from './data/restaurantData';

const CART_STORAGE_KEY = 'spicy_lane_meerut_cart_v2';

export default function App() {
  const [cart, setCart] = useState<CartEntry[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  const totalItems = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.unitPrice * entry.quantity, 0),
    [cart]
  );

  const handleAddToOrder = (item: MenuItem, sizeLabel?: 'Personal' | 'Medium') => {
    const unitPrice =
      sizeLabel === 'Medium' && item.mediumPriceInr ? item.mediumPriceInr : item.priceInr;
    const key = `${item.id}-${sizeLabel ?? 'std'}`;

    setCart((prev) => {
      const existing = prev.find((entry) => entry.key === key);
      if (existing) {
        return prev.map((entry) =>
          entry.key === key ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { key, item, sizeLabel, unitPrice, quantity: 1 }];
    });
  };

  const handleOrderSpecial = (item: MenuItem) => {
    handleAddToOrder(item);
    setDrawerOpen(true);
  };

  const handleUpdateQty = (entryKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.key === entryKey
            ? { ...entry, quantity: Math.max(0, entry.quantity + delta) }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (entryKey: string) => {
    setCart((prev) => prev.filter((entry) => entry.key !== entryKey));
  };

  const handleClearCart = () => setCart([]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#090707] text-[#FAF6F1]">
        {/* Persistent Global Molten-Liquid Backdrop refracted behind EVERY Liquid Glass card */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="animate-liquid-one absolute -left-32 top-[8%] h-[38rem] w-[38rem] bg-gradient-to-tr from-[#991B1B]/45 via-[#D92B11]/32 to-[#EA580C]/20 blur-[120px]" />
          <div className="animate-liquid-two absolute -right-28 top-[32%] h-[42rem] w-[42rem] bg-gradient-to-bl from-[#EA580C]/35 via-[#D92B11]/25 to-[#E5A93C]/22 blur-[135px]" />
          <div className="animate-liquid-three absolute bottom-[4%] left-[22%] h-[34rem] w-[44rem] bg-gradient-to-r from-[#991B1B]/32 via-[#EA580C]/24 to-[#E5A93C]/18 blur-[130px]" />
        </div>

        <a
          href="#menu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-[#E5A93C] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#090707]"
        >
          Skip to menu
        </a>

        <GooeyLiquidFilter />
        <Navbar />

        <main className="relative z-10">
          <HeroSection />
          <AboutSection />
          <MenuSection
            onAddToOrder={handleAddToOrder}
            totalItems={totalItems}
            onOpenOrderDrawer={() => setDrawerOpen(true)}
          />
          <SpecialOfferSection onOrderSpecial={handleOrderSpecial} />
          <GallerySection />
          <ReservationSection />
          <ReviewsSection />
          <ContactSection />
        </main>

        <Footer />

        <AnimatePresence>
          {totalItems > 0 && !drawerOpen && (
            <motion.button
              type="button"
              onClick={() => setDrawerOpen(true)}
              initial={{ opacity: 0, y: 24, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              aria-label={`Open order bag with ${totalItems} items`}
              className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 rounded-full border border-[#E5A93C]/55 bg-gradient-to-r from-[#991B1B]/90 via-[#D92B11]/90 to-[#EA580C]/90 px-5 py-3 text-sm font-semibold text-[#FAF6F1] shadow-[0_14px_38px_-10px_rgba(217,43,17,0.85)] backdrop-blur-xl transition-transform hover:scale-105"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">{totalItems}</span>
              <span aria-hidden="true" className="opacity-60">
                ·
              </span>
              <span className="tabular-nums">{formatInr(subtotal)}</span>
            </motion.button>
          )}
        </AnimatePresence>

        <OrderDrawer
          open={drawerOpen}
          entries={cart}
          onClose={() => setDrawerOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />
      </div>
    </MotionConfig>
  );
}
