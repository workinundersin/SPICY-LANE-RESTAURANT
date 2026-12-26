import { motion } from 'framer-motion';
import { IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { LiquidGlassCard } from './LiquidGlassCard';
import { SafeImage } from './SafeImage';

const HIGHLIGHTS = [
  {
    value: '₹200–400',
    label: 'Budget Per Person',
    detail: 'Generous portions and family-friendly pricing reported by Google guests.',
  },
  {
    value: '100% Veg',
    label: 'Pure Vegetarian Kitchen',
    detail: 'Dedicated tandoor starters, rich paneer curries, pizzas, soups, and Chinese favourites.',
  },
  {
    value: 'NH58',
    label: 'Easy Access & Parking',
    detail: 'Convenient Kankar Khera location with ample parking for family dinners and celebrations.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-transparent py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Liquid Glass Editorial Story Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <LiquidGlassCard strong className="flex h-full flex-col justify-center p-8 sm:p-11">
              <p className="text-xs font-medium tracking-[0.22em] text-[#E5A93C]">OUR STORY</p>
              <h2 className="font-display text-balance mt-4 text-[clamp(2.1rem,4vw,3.3rem)] font-semibold leading-[1.08] tracking-[-0.015em] text-[#FAF6F1]">
                MORE THAN
                <br />
                JUST FOOD.
              </h2>

              <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#D4C7BE] sm:text-base">
                <p>
                  Located on NH58 opposite Krishna School in Kankar Khera, Meerut,{' '}
                  <strong className="font-semibold text-[#FAF6F1]">{RESTAURANT_INFO.name}</strong>{' '}
                  was created as a warm, welcoming destination where families and friends gather
                  over bold, comforting vegetarian dishes.
                </p>
                <p>
                  From smoky Ajwaini, Malai, and Surkh Paneer Tikka to golden pizzas, crisp chilli
                  garlic noodles, slow-simmered Dal Makhani, and festive birthday dinners, every
                  plate balances authentic spice warmth with pocket-friendly hospitality and polite
                  service.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/12 pt-6 text-sm text-[#E2D6CC]">
                {RESTAURANT_INFO.services.map((service, idx) => (
                  <span key={service} className="inline-flex items-center gap-5">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-[#EA580C]">
                        ·
                      </span>
                    )}
                    <span>{service}</span>
                  </span>
                ))}
              </div>
            </LiquidGlassCard>
          </motion.div>

          {/* Liquid Glass Framed Real Celebration + Dining Photography */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6 lg:col-span-6"
          >
            <LiquidGlassCard className="group flex-1 p-3.5">
              <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl">
                <SafeImage
                  src={IMAGES.interior}
                  alt="Warm inviting evening dining ambience at Spicy Lane Restaurant"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090707]/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-editorial text-xl italic text-[#FAF6F1]">
                    “Neat, clean atmosphere with polite & welcoming staff.”
                  </p>
                  <p className="mt-1 text-xs text-[#E5A93C]">Dine-in Comfort · Kankar Khera</p>
                </div>
              </div>
            </LiquidGlassCard>
          </motion.div>
        </div>

        {/* Highlights Strip in Refractive Glass */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HIGHLIGHTS.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
            >
              <LiquidGlassCard className="h-full p-7">
                <span className="font-display text-3xl font-semibold tabular-nums text-[#E5A93C]">
                  {item.value}
                </span>
                <h3 className="mt-2 text-base font-semibold text-[#FAF6F1]">{item.label}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#C8BCB4]">{item.detail}</p>
              </LiquidGlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
