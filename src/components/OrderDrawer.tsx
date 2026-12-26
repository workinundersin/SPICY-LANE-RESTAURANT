import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatInr, RESTAURANT_INFO, type MenuItem } from '../data/restaurantData';
import { CulinaryMotif } from './CulinaryMotif';
import { MagneticButton } from './MagneticButton';
import { SafeImage } from './SafeImage';

export interface CartEntry {
  key: string;
  item: MenuItem;
  sizeLabel?: 'Personal' | 'Medium';
  unitPrice: number;
  quantity: number;
}

interface OrderDrawerProps {
  open: boolean;
  entries: CartEntry[];
  onClose: () => void;
  onUpdateQty: (entryKey: string, delta: number) => void;
  onRemoveItem: (entryKey: string) => void;
  onClearCart: () => void;
}

export function OrderDrawer({
  open,
  entries,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: OrderDrawerProps) {
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setConfirmed(false);
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const subtotal = entries.reduce((sum, entry) => sum + entry.unitPrice * entry.quantity, 0);

  const whatsappSummary = encodeURIComponent(
    `Hello Spicy Lane Restaurant, I'd like to inquire about this order:\n${entries
      .map(
        (e) =>
          `• ${e.quantity}x ${e.item.name}${e.sizeLabel ? ` (${e.sizeLabel})` : ''} - ${formatInr(
            e.unitPrice * e.quantity
          )}`
      )
      .join('\n')}\nTotal: ${formatInr(subtotal)}`
  );

  const whatsappOrderUrl = `https://wa.me/919068333264?text=${whatsappSummary}`;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[75] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Your order bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/72 backdrop-blur-md"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="liquid-glass-strong relative z-10 flex h-full w-full max-w-md flex-col !rounded-none border-y-0 border-r-0"
          >
            <div className="flex items-center justify-between border-b border-white/12 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#E5A93C]" aria-hidden="true" />
                <h2 className="font-display text-xl font-semibold text-[#FAF6F1]">Order Bag</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close order drawer"
                className="liquid-glass-pill flex h-10 w-10 items-center justify-center rounded-full text-[#FAF6F1] hover:border-[#EA580C]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {confirmed ? (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#D92B11] to-[#E5A93C] text-[#090707]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="font-display mt-5 text-2xl font-semibold text-[#FAF6F1]">
                    Order Summary Ready
                  </h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#CFC3BB]">
                    Online payment is not enabled here. Send your order summary directly on
                    WhatsApp or call {RESTAURANT_INFO.phoneDisplay} to confirm.
                  </p>
                  <p className="mt-4 text-base font-semibold tabular-nums text-[#E5A93C]">
                    Menu Subtotal: {formatInr(subtotal)}
                  </p>
                  <div className="mt-7 flex flex-col gap-3">
                    <a
                      href={whatsappOrderUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D92B11] to-[#EA580C] px-6 py-3 text-sm font-semibold text-[#FAF6F1]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        onClearCart();
                        setConfirmed(false);
                        onClose();
                      }}
                      className="text-xs text-[#C8BCB4] underline hover:text-[#FAF6F1]"
                    >
                      Clear bag & close
                    </button>
                  </div>
                </div>
              ) : entries.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="liquid-glass-pill flex h-16 w-16 items-center justify-center rounded-full text-[#E5A93C]">
                    <ShoppingBag className="h-7 w-7" strokeWidth={1.5} />
                  </div>
                  <p className="font-display mt-4 text-xl text-[#FAF6F1]">Your bag is empty</p>
                  <p className="mt-2 max-w-xs text-sm text-[#C8BCB4]">
                    Add dishes from Spicy Lane&apos;s menu to build your dine-in, pickup, or
                    delivery list.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3.5">
                  {entries.map((entry) => (
                    <li
                      key={entry.key}
                      className="liquid-glass flex gap-3.5 rounded-2xl p-3.5"
                    >
                      {entry.item.image ? (
                        <SafeImage
                          src={entry.item.image}
                          alt={entry.item.name}
                          className="h-16 w-16 shrink-0 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#E5A93C]/22 bg-[#090707]/60 text-[#E5A93C]">
                          <CulinaryMotif motif={entry.item.motif} className="h-7 w-7" />
                        </div>
                      )}

                      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="truncate text-sm font-semibold text-[#FAF6F1]">
                              {entry.item.name}
                            </h3>
                            {entry.sizeLabel && (
                              <p className="text-xs text-[#E5A93C]">{entry.sizeLabel} Size</p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(entry.key)}
                            aria-label={`Remove ${entry.item.name}`}
                            className="shrink-0 text-[#9E9289] hover:text-[#EA580C]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-full border border-white/15 bg-[#090707]/60">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(entry.key, -1)}
                              aria-label={`Decrease quantity of ${entry.item.name}`}
                              className="flex h-7 w-7 items-center justify-center text-[#FAF6F1] hover:text-[#E5A93C]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[1.6rem] text-center text-xs font-semibold tabular-nums text-[#FAF6F1]">
                              {entry.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(entry.key, 1)}
                              aria-label={`Increase quantity of ${entry.item.name}`}
                              className="flex h-7 w-7 items-center justify-center text-[#FAF6F1] hover:text-[#E5A93C]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold tabular-nums text-[#E5A93C]">
                            {formatInr(entry.unitPrice * entry.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {entries.length > 0 && !confirmed && (
              <div className="border-t border-white/12 bg-[#090707]/55 px-6 py-5 backdrop-blur-xl">
                <div className="flex justify-between text-base font-semibold text-[#FAF6F1]">
                  <span>Estimated Subtotal</span>
                  <span className="tabular-nums text-[#E5A93C]">{formatInr(subtotal)}</span>
                </div>
                <p className="mt-1.5 text-xs text-[#B6ABA3]">
                  Taxes &amp; delivery charges confirmed directly with the restaurant.
                </p>
                <div className="mt-4">
                  <MagneticButton
                    onClick={() => setConfirmed(true)}
                    variant="primary"
                    className="w-full py-3.5"
                  >
                    Prepare WhatsApp Order
                  </MagneticButton>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
