import { motion } from 'framer-motion';
import { Clock, ExternalLink, MapPin, MessageCircle, Phone, Wallet } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { LiquidGlassCard } from './LiquidGlassCard';
import { MagneticButton } from './MagneticButton';

export function ContactSection() {
  return (
    <section id="contact" className="relative overflow-hidden bg-transparent py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <LiquidGlassCard strong className="flex h-full flex-col justify-center p-8 sm:p-10">
              <p className="text-xs font-medium tracking-[0.22em] text-[#E5A93C]">
                VISIT US · MEERUT
              </p>
              <h2 className="font-display text-balance mt-3 text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.08] text-[#FAF6F1]">
                Find Spicy Lane
              </h2>

              <ul className="mt-8 space-y-5 text-sm text-[#D6CBC2]">
                <li className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#A99C93]">Address</p>
                    <p className="mt-0.5 text-[#FAF6F1]">{RESTAURANT_INFO.address}</p>
                    <p className="mt-1 text-xs text-[#E5A93C]">{RESTAURANT_INFO.plusCode}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#A99C93]">Phone</p>
                    <a
                      href={RESTAURANT_INFO.phoneHref}
                      className="mt-0.5 block font-medium tabular-nums text-[#FAF6F1] hover:text-[#E5A93C]"
                    >
                      {RESTAURANT_INFO.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#A99C93]">Hours</p>
                    <p className="mt-0.5 text-[#FAF6F1]">{RESTAURANT_INFO.hours}</p>
                    <p className="mt-1 text-xs text-[#CFC3BB]">
                      {RESTAURANT_INFO.services.join(' · ')}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Wallet className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#A99C93]">
                      Typical Spend
                    </p>
                    <p className="mt-0.5 tabular-nums text-[#FAF6F1]">
                      {RESTAURANT_INFO.priceRange}
                    </p>
                    <p className="mt-0.5 text-xs text-[#B6ABA3]">
                      {RESTAURANT_INFO.priceRangeNote}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <MagneticButton variant="primary" href={RESTAURANT_INFO.whatsappHref}>
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp
                  </span>
                </MagneticButton>
                <a
                  href={RESTAURANT_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-[#FAF6F1] transition-colors hover:border-[#E5A93C]"
                >
                  <ExternalLink className="h-4 w-4 text-[#E5A93C]" aria-hidden="true" />
                  Directions
                </a>
              </div>
            </LiquidGlassCard>
          </motion.div>

          {/* Embedded Google Map inside Liquid Glass Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <LiquidGlassCard className="h-full min-h-[380px] p-3">
              <div className="relative h-full min-h-[356px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#090707]">
                <iframe
                  title="Spicy Lane Restaurant Location Map in Kankar Khera, Meerut"
                  src={RESTAURANT_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[356px] w-full border-0 opacity-90 contrast-110 grayscale-[0.25] invert-[0.9] hue-rotate-180"
                />
              </div>
            </LiquidGlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
