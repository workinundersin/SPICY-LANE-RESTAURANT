import { motion } from 'framer-motion';
import { CalendarCheck2, CheckCircle2, MessageCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { LiquidGlassCard } from './LiquidGlassCard';
import { MagneticButton } from './MagneticButton';

interface ReservationForm {
  customerName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
}

type FormErrors = Partial<Record<keyof ReservationForm, string>>;

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function ReservationSection() {
  const [form, setForm] = useState<ReservationForm>({
    customerName: '',
    phone: '',
    email: '',
    date: getTodayIso(),
    time: '19:30',
    guests: '4',
    requests: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<ReservationForm | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.customerName.trim() || form.customerName.trim().length < 2) {
      next.customerName = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/[^\d+]/g, '');
    if (!cleanPhone || cleanPhone.length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    if (!emailOk) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.date) next.date = 'Please select a dining date.';
    if (!form.time) next.time = 'Please choose a seating time.';
    const guestCount = Number(form.guests);
    if (!Number.isFinite(guestCount) || guestCount < 1 || guestCount > 30) {
      next.guests = 'Guests must be between 1 and 30.';
    }
    return next;
  };

  const handleChange = (field: keyof ReservationForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData(form);
  };

  const whatsappBookingUrl = submittedData
    ? `https://wa.me/919068333264?text=${encodeURIComponent(
        `Hello Spicy Lane Restaurant, I would like to reserve a table:\nName: ${submittedData.customerName}\nPhone: ${submittedData.phone}\nDate: ${submittedData.date} at ${submittedData.time}\nGuests: ${submittedData.guests}${
          submittedData.requests ? `\nRequests: ${submittedData.requests}` : ''
        }`
      )}`
    : RESTAURANT_INFO.whatsappHref;

  const inputBase =
    'mt-2 w-full rounded-xl border bg-[#090707]/60 px-4 py-3 text-sm text-[#FAF6F1] placeholder:text-[#8E8178] backdrop-blur-md transition-colors focus:border-[#E5A93C] focus:outline-none focus:ring-1 focus:ring-[#E5A93C]';

  return (
    <section id="reservations" className="relative overflow-hidden bg-transparent py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-center lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-[0.22em] text-[#E5A93C]">
              TABLE RESERVATION
            </p>
            <h2 className="font-display text-balance mt-3 text-[clamp(2.1rem,4vw,3.3rem)] font-semibold leading-[1.08] text-[#FAF6F1]">
              Reserve Your Table
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#D4C7BE]">
              Hosting a family dinner or birthday celebration in Kankar Khera? Prepare your table
              request below and confirm instantly via WhatsApp or phone at{' '}
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="font-semibold text-[#E5A93C] hover:underline"
              >
                {RESTAURANT_INFO.phoneDisplay}
              </a>
              .
            </p>

            <div className="mt-7 flex items-start gap-2.5 border-t border-white/12 pt-5 text-sm text-[#C8BCB4]">
              <CalendarCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E5A93C]" />
              <span>
                No automatic booking backend is connected—submitting prepares a ready-to-send
                confirmation request for WhatsApp.
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <LiquidGlassCard strong className="p-6 sm:p-9">
              {submittedData ? (
                <div className="py-6 text-center sm:py-8">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#D92B11] to-[#E5A93C] text-[#090707]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-display mt-5 text-2xl font-semibold text-[#FAF6F1] sm:text-3xl">
                    Booking Request Prepared
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#CFC3BB]">
                    No automated booking has been saved yet. Tap below to send this table request
                    to Spicy Lane Restaurant on WhatsApp for confirmation.
                  </p>

                  <dl className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-4 rounded-2xl border border-white/12 bg-[#090707]/50 p-5 text-left text-sm">
                    <div>
                      <dt className="text-xs text-[#9E9289]">Name</dt>
                      <dd className="mt-0.5 font-medium text-[#FAF6F1]">
                        {submittedData.customerName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#9E9289]">Guests</dt>
                      <dd className="mt-0.5 font-medium tabular-nums text-[#FAF6F1]">
                        {submittedData.guests}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#9E9289]">Date</dt>
                      <dd className="mt-0.5 font-medium tabular-nums text-[#FAF6F1]">
                        {submittedData.date}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#9E9289]">Time</dt>
                      <dd className="mt-0.5 font-medium tabular-nums text-[#FAF6F1]">
                        {submittedData.time}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={whatsappBookingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D92B11] to-[#EA580C] px-7 py-3 text-sm font-semibold text-[#FAF6F1]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="liquid-glass-pill rounded-full px-6 py-3 text-sm font-medium text-[#FAF6F1]"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="res-name" className="block text-xs font-medium text-[#E2D6CC]">
                        Customer Name *
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        placeholder="Your full name"
                        value={form.customerName}
                        onChange={(e) => handleChange('customerName', e.target.value)}
                        className={`${inputBase} ${
                          errors.customerName ? 'border-[#EF4444]' : 'border-white/15'
                        }`}
                      />
                      {errors.customerName && (
                        <p role="alert" className="mt-1.5 text-xs text-[#F87171]">
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="res-phone" className="block text-xs font-medium text-[#E2D6CC]">
                        Phone Number *
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        className={`${inputBase} ${
                          errors.phone ? 'border-[#EF4444]' : 'border-white/15'
                        }`}
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 text-xs text-[#F87171]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="res-email" className="block text-xs font-medium text-[#E2D6CC]">
                      Email *
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      placeholder="name@example.com"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className={`${inputBase} ${
                        errors.email ? 'border-[#EF4444]' : 'border-white/15'
                      }`}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-[#F87171]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div>
                      <label htmlFor="res-date" className="block text-xs font-medium text-[#E2D6CC]">
                        Date *
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        value={form.date}
                        min={getTodayIso()}
                        onChange={(e) => handleChange('date', e.target.value)}
                        className={`${inputBase} tabular-nums ${
                          errors.date ? 'border-[#EF4444]' : 'border-white/15'
                        }`}
                      />
                    </div>
                    <div>
                      <label htmlFor="res-time" className="block text-xs font-medium text-[#E2D6CC]">
                        Time *
                      </label>
                      <input
                        id="res-time"
                        type="time"
                        value={form.time}
                        onChange={(e) => handleChange('time', e.target.value)}
                        className={`${inputBase} tabular-nums ${
                          errors.time ? 'border-[#EF4444]' : 'border-white/15'
                        }`}
                      />
                    </div>
                    <div>
                      <label htmlFor="res-guests" className="block text-xs font-medium text-[#E2D6CC]">
                        Guests *
                      </label>
                      <input
                        id="res-guests"
                        type="number"
                        min={1}
                        max={30}
                        value={form.guests}
                        onChange={(e) => handleChange('guests', e.target.value)}
                        className={`${inputBase} tabular-nums ${
                          errors.guests ? 'border-[#EF4444]' : 'border-white/15'
                        }`}
                      />
                      {errors.guests && (
                        <p role="alert" className="mt-1.5 text-xs text-[#F87171]">
                          {errors.guests}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="res-requests" className="block text-xs font-medium text-[#E2D6CC]">
                      Special Requests
                    </label>
                    <textarea
                      id="res-requests"
                      rows={3}
                      placeholder="Birthday setup, family table, spice preference..."
                      value={form.requests}
                      onChange={(e) => handleChange('requests', e.target.value)}
                      className={`${inputBase} resize-none border-white/15`}
                    />
                  </div>

                  <div className="pt-2">
                    <MagneticButton type="submit" variant="primary" className="w-full py-3.5 text-sm">
                      Submit Reservation Request
                    </MagneticButton>
                  </div>
                </form>
              )}
            </LiquidGlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
