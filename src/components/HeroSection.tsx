import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Clock, MapPin, Star } from 'lucide-react';
import { useRef } from 'react';
import { IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { LiquidBackground } from './LiquidBackground';
import { LiquidGlassCard } from './LiquidGlassCard';
import { MagneticButton } from './MagneticButton';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-transparent pt-28 pb-20"
    >
      {/* Parallax Ambient Dining & Paneer Tikka Hero Backdrop */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <SafeImage
          src={IMAGES.interior}
          alt="Warm candlelit interior of Spicy Lane Restaurant in Kankar Khera, Meerut"
          loading="eager"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090707]/95 via-[#090707]/68 to-[#090707]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090707] via-transparent to-[#090707]/60" />
      </motion.div>

      {/* Organic Gooey Ambient Liquid Blobs behind glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden opacity-65"
        style={{ filter: 'url(#spicy-liquid-goo)' }}
      >
        <div className="animate-liquid-one absolute -left-24 top-1/4 h-[28rem] w-[28rem] bg-gradient-to-tr from-[#991B1B]/70 via-[#D92B11]/55 to-[#EA580C]/30 blur-3xl" />
        <div className="animate-liquid-two absolute -right-20 bottom-10 h-[32rem] w-[32rem] bg-gradient-to-bl from-[#EA580C]/55 via-[#D92B11]/40 to-[#E5A93C]/28 blur-3xl" />
      </div>

      {/* Mouse-Responsive Canvas Liquid Waves */}
      <div className="pointer-events-none absolute inset-0 z-[2]">
        <LiquidBackground intensity="hero" interactive />
      </div>

      {/* Liquid Glass Hero Content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4 text-xs font-medium tracking-[0.26em] text-[#E5A93C] sm:text-sm"
            >
              SPICY LANE RESTAURANT · MEERUT
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-balance text-[clamp(2.8rem,6.4vw,5.4rem)] font-semibold leading-[1.03] tracking-[-0.02em] text-[#FAF6F1]"
            >
              IGNITE YOUR
              <span className="mt-1 block bg-gradient-to-r from-[#FAF6F1] via-[#F2B857] to-[#EA580C] bg-clip-text text-transparent">
                TASTE.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-editorial mt-5 max-w-xl text-xl italic leading-relaxed text-[#E7DBD1] sm:text-2xl"
            >
              {RESTAURANT_INFO.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-lg text-sm leading-relaxed text-[#CEC2B9] sm:text-base"
            >
              100% vegetarian clay tandoor starters, wood-fired pizzas, Indo-Chinese favourites,
              and rich North Indian curries served in a warm family-friendly dining room on NH58,
              Kankar Khera.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton href="#menu" variant="primary" className="px-7 py-3.5 text-sm">
                Explore Menu
              </MagneticButton>
              <MagneticButton
                href="#reservations"
                variant="secondary"
                className="liquid-glass-pill px-7 py-3.5 text-sm"
              >
                Reserve a Table
              </MagneticButton>
            </motion.div>
          </div>

          {/* Floating Liquid Glass Signature Showcase Panel */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <LiquidGlassCard strong className="p-4 sm:p-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <SafeImage
                  src={IMAGES.paneerTikka}
                  alt="Charred Spicy Paneer Tikka served at Spicy Lane Restaurant"
                  loading="eager"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090707]/80 via-transparent to-transparent" />
                <p className="absolute bottom-3 left-4 font-display text-lg font-semibold text-[#FAF6F1]">
                  Paneer Tikka Trio
                </p>
                <p className="absolute bottom-3 right-4 text-sm font-semibold tabular-nums text-[#E5A93C]">
                  ₹285
                </p>
              </div>

              <div className="mt-4 space-y-2.5 px-1 text-xs text-[#E2D6CC] sm:text-sm">
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 shrink-0 fill-[#E5A93C] text-[#E5A93C]" />
                  <span className="font-semibold text-[#FAF6F1]">
                    {RESTAURANT_INFO.ratingSummary.score} / 5
                  </span>
                  <span className="text-[#B6ABA3]">
                    · {RESTAURANT_INFO.ratingSummary.totalReviews} Google reviews · {RESTAURANT_INFO.priceRange}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-[#EA580C]" />
                  <span>{RESTAURANT_INFO.hours} · {RESTAURANT_INFO.services.join(' · ')}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" />
                  <span className="text-[#CFC3BB]">
                    NH58, opposite Krishna School, Kankar Khera, Meerut
                  </span>
                </div>
              </div>
            </LiquidGlassCard>
          </motion.div>
        </div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs tracking-[0.2em] text-[#C8BCB4]/80 transition-colors hover:text-[#E5A93C]"
      >
        <span className="hidden sm:inline">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" strokeWidth={1.6} />
        </motion.span>
      </motion.a>
    </section>
  );
}
