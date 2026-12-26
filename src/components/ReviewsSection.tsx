import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useState } from 'react';
import { GOOGLE_REVIEWS, RESTAURANT_INFO } from '../data/restaurantData';
import { LiquidGlassCard } from './LiquidGlassCard';
import { SafeImage } from './SafeImage';

export function ReviewsSection() {
  const [showAll, setShowAll] = useState(false);

  const displayedReviews = showAll ? GOOGLE_REVIEWS : GOOGLE_REVIEWS.slice(0, 6);

  return (
    <section id="reviews" className="relative overflow-hidden bg-transparent py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <p className="text-xs font-medium tracking-[0.22em] text-[#E5A93C]">
              GOOGLE REVIEWS · VERIFIED GUEST SCREENSHOTS
            </p>
            <h2 className="font-display text-balance mt-3 text-[clamp(2.1rem,4vw,3.3rem)] font-semibold leading-[1.08] text-[#FAF6F1]">
              Words From Our Guests
            </h2>
            <p className="mt-3 text-sm text-[#CFC3BB] sm:text-base">
              Real feedback shared by diners at Spicy Lane Restaurant, Kankar Khera.
            </p>
          </motion.div>

          <LiquidGlassCard className="px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="font-display text-3xl font-semibold tabular-nums text-[#E5A93C]">
                {RESTAURANT_INFO.ratingSummary.score}
              </span>
              <div>
                <div className="flex items-center gap-0.5 text-[#E5A93C]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-0.5 text-xs text-[#CFC3BB]">
                  {RESTAURANT_INFO.ratingSummary.breakdown}
                </p>
              </div>
            </div>
          </LiquidGlassCard>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayedReviews.map((review, index) => (
            <motion.figure
              key={review.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: Math.min(index, 5) * 0.06 }}
              className="h-full"
            >
              <LiquidGlassCard className="flex h-full flex-col justify-between p-6 transition-transform duration-300 hover:-translate-y-1">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5 text-[#E5A93C]"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < review.rating ? 'fill-current' : 'opacity-30'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#B6ABA3]">{review.timeAgo}</span>
                  </div>

                  {review.photo && (
                    <div className="mt-4 overflow-hidden rounded-xl border border-white/12">
                      <SafeImage
                        src={review.photo}
                        alt={`Celebration photo shared by ${review.guestName}`}
                        className="h-44 w-full object-cover object-top"
                      />
                    </div>
                  )}

                  <blockquote className="font-editorial mt-4 text-lg italic leading-relaxed text-[#F2EAE2]">
                    “{review.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-white/12 pt-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#D92B11] to-[#E5A93C] text-xs font-bold text-[#090707]">
                      {review.guestName.charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display truncate text-base font-semibold text-[#FAF6F1]">
                        {review.guestName}
                      </p>
                      <p className="truncate text-xs text-[#B6ABA3]">{review.meta}</p>
                    </div>
                  </div>
                  {review.highlight && (
                    <p className="mt-2.5 text-xs font-medium text-[#EA580C]">{review.highlight}</p>
                  )}
                </figcaption>
              </LiquidGlassCard>
            </motion.figure>
          ))}
        </div>

        {GOOGLE_REVIEWS.length > 6 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="liquid-glass-pill rounded-full px-7 py-3 text-sm font-medium text-[#FAF6F1] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C]"
            >
              {showAll
                ? 'Show Fewer Reviews'
                : `View All ${GOOGLE_REVIEWS.length} Google Reviews`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
