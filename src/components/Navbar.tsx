import { AnimatePresence, motion } from 'framer-motion';
import { Flame, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { MagneticButton } from './MagneticButton';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'reviews', label: 'Reviews', href: '#reviews' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-6 rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'liquid-glass-strong shadow-[0_18px_45px_-18px_rgba(0,0,0,0.9)]'
              : 'liquid-glass bg-[#120b0a]/35'
          }`}
        >
          {/* Zone 1: Clean brand mark */}
          <a
            href="#home"
            className="group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#D92B11] to-[#EA580C] text-[#FAF6F1] shadow-[0_0_20px_-4px_rgba(234,88,12,0.75)] transition-transform duration-300 group-hover:scale-105">
              <Flame className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </span>
            <span className="font-display text-base font-semibold tracking-wider text-[#FAF6F1] sm:text-lg">
              Spicy Lane
            </span>
          </a>

          {/* Zone 2: Floating liquid glass navigation links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C] ${
                    isActive ? 'text-[#FAF6F1]' : 'text-[#CFC3BB] hover:text-[#FAF6F1]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navLiquidGlassPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="liquid-glass-pill absolute inset-0 -z-0 rounded-full"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary action / mobile menu trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden lg:block">
              <MagneticButton
                href="#reservations"
                variant="primary"
                className="px-5 py-2.5 text-xs uppercase tracking-[0.12em]"
              >
                Reserve Now
              </MagneticButton>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="liquid-glass-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-[#FAF6F1] transition-colors hover:border-[#EA580C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="liquid-glass-strong fixed inset-0 z-40 !rounded-none !border-0 lg:hidden"
          >
            <motion.nav
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-full flex-col justify-center gap-5 px-8"
            >
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.04 * idx, duration: 0.3 }}
                  className={`font-display border-b border-white/12 pb-3.5 text-3xl font-medium transition-colors ${
                    activeId === link.id ? 'text-[#E5A93C]' : 'text-[#FAF6F1] hover:text-[#EA580C]'
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="pt-4">
                <MagneticButton
                  href="#reservations"
                  onClick={() => setMobileOpen(false)}
                  variant="primary"
                  className="w-full py-4 text-sm uppercase tracking-[0.14em]"
                >
                  Reserve Now
                </MagneticButton>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
