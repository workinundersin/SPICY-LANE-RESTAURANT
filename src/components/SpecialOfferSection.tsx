import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';
import { formatInr, IMAGES, SPECIAL_OFFER_COMBO, type MenuItem } from '../data/restaurantData';
import { LiquidBackground } from './LiquidBackground';
import { LiquidGlassCard } from './LiquidGlassCard';
import { MagneticButton } from './MagneticButton';
import { SafeImage } from './SafeImage';

interface SpecialOfferSectionProps {
  onOrderSpecial: (item: MenuItem) => void;
}

export function SpecialOfferSection({ onOrderSpecial }: SpecialOfferSectionProps) {
  return (
    <section className="relative overflow-hidden bg-transparent py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 z-0 opacity-70">
        <LiquidBackground intensity="section" interactive={false} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <LiquidGlassCard strong className="overflow-hidden">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6 lg:p-14"
            >
              <p className="text-xs font-medium tracking-[0.22em] text-[#E5A93C]">
                FEATURED PARTY COMBO · OFFICIAL MENU
              </p>

              <h2 className="font-display text-balance mt-4 text-[clamp(2rem,3.8vw,3.2rem)] font-semibold leading-[1.06] text-[#FAF6F1]">
                FEEL THE HEAT.
                <span className="block text-[#EA580C]">LOVE THE TASTE.</span>
              </h2>

              <p className="mt-5 text-[15px] leading-relaxed text-[#D6CBC2] sm:text-base">
                {SPECIAL_OFFER_COMBO.description}
              </p>

              <div className="mt-7 flex flex-wrap items-baseline gap-4 border-t border-white/12 pt-6">
                <span className="font-display text-3xl font-semibold tabular-nums text-[#E5A93C] sm:text-4xl">
                  {formatInr(SPECIAL_OFFER_COMBO.priceInr)}
                </span>
                <span className="text-xs font-medium tracking-wide text-[#C8BCB4]">
                  Farmhouse Party Combo · Mini Combo also available at ₹295
                </span>
              </div>

              <div className="mt-8">
                <MagneticButton
                  variant="primary"
                  onClick={() => onOrderSpecial(SPECIAL_OFFER_COMBO)}
                  className="px-8 py-3.5 text-sm"
                >
                  Order Now
                </MagneticButton>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="relative min-h-[300px] overflow-hidden lg:col-span-6 lg:min-h-[420px]"
            >
              <SafeImage
                src={IMAGES.menuPagePizza}
                alt="Spicy Lane Pizza Combos and Premium Pizzas printed menu sheet"
                className="h-full w-full object-cover object-bottom transition-transform duration-700 hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#120b0a]/85 via-transparent to-[#090707]/25" />

              <div className="absolute right-6 top-6 flex h-28 w-28 items-center justify-center sm:right-8 sm:top-8 sm:h-32 sm:w-32">
                <svg
                  viewBox="0 0 120 120"
                  aria-hidden="true"
                  className="animate-ember-spin absolute inset-0 h-full w-full text-[#E5A93C]"
                >
                  <defs>
                    <path
                      id="offerCirclePath"
                      d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <circle
                    cx="60"
                    cy="60"
                    r="56"
                    fill="rgba(9, 7, 7, 0.72)"
                    stroke="rgba(229, 169, 60, 0.55)"
                    strokeWidth="1"
                  />
                  <text fill="#E5A93C" fontSize="9.2" fontWeight="600" letterSpacing="2.2">
                    <textPath href="#offerCirclePath">
                      PARTY COMBO · SPICY LANE · ₹450 ·
                    </textPath>
                  </text>
                </svg>
                <div className="relative z-10 flex flex-col items-center justify-center text-center">
                  <Flame className="h-5 w-5 text-[#EA580C]" aria-hidden="true" />
                  <span className="font-display mt-0.5 text-lg font-bold leading-none tabular-nums text-[#FAF6F1]">
                    ₹450
                  </span>
                  <span className="text-[10px] font-semibold tracking-widest text-[#E5A93C]">
                    COMBO
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </LiquidGlassCard>
      </div>
    </section>
  );
}
