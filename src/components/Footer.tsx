import { Flame, MapPin, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/12 bg-[#090707]/65 backdrop-blur-2xl text-[#C8BCB4]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#D92B11] to-[#EA580C] text-[#FAF6F1]">
                <Flame className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <span className="font-display text-2xl font-semibold tracking-wide text-[#FAF6F1]">
                {RESTAURANT_INFO.name}
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B6ABA3]">
              {RESTAURANT_INFO.tagline} Pure vegetarian tandoor, pizzas, Indo-Chinese dishes, and
              North Indian curries in Kankar Khera, Meerut.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5A93C]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition-colors hover:text-[#FAF6F1]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5A93C]">
              Location & Contact
            </h3>
            <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#C8BCB4]">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" />
                <span>{RESTAURANT_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#EA580C]" />
                <a href={RESTAURANT_INFO.phoneHref} className="tabular-nums hover:text-[#E5A93C]">
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
              </p>
              <p className="text-xs text-[#A99C93]">
                {RESTAURANT_INFO.hours} · {RESTAURANT_INFO.priceRange}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-7 text-xs text-[#9E9289] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Spicy Lane Restaurant, Meerut. All rights reserved.</p>
          <p>{RESTAURANT_INFO.services.join(' · ')}</p>
        </div>
      </div>
    </footer>
  );
}
