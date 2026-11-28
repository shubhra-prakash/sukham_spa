import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
  User,
} from 'lucide-react';
import { PATIA_BRANCH } from '../data/branch';
import { SERVICES } from '../data/services';

const TIME_SLOTS = [
  '10:30 AM',
  '11:30 AM',
  '12:30 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
  '08:00 PM',
  '09:00 PM',
];

function getUpcomingDates(count = 7) {
  const days = [];
  const base = new Date();
  for (let i = 0; i < count; i += 1) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const iso = d.toISOString().split('T')[0];
    const label =
      i === 0
        ? 'Today'
        : i === 1
        ? 'Tomorrow'
        : d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
    days.push({ iso, label });
  }
  return days;
}

export default function BookingSection({ prefill }) {
  const quickDates = useMemo(() => getUpcomingDates(6), []);

  const [serviceId, setServiceId] = useState(SERVICES[0].id);
  const [durationIdx, setDurationIdx] = useState(0);
  const [visitType, setVisitType] = useState('Patia Spa Sanctuary');
  const [date, setDate] = useState(quickDates[0].iso);
  const [timeSlot, setTimeSlot] = useState('05:00 PM');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    if (!prefill?.service) return;
    setServiceId(prefill.service.id);
    const idx = prefill.service.options.findIndex(
      (o) => o.duration === prefill.option?.duration
    );
    setDurationIdx(idx >= 0 ? idx : 0);
    if (prefill.visitType) {
      setVisitType(prefill.visitType);
    } else if (prefill.service.id === 'home-hotel-visit') {
      setVisitType('Home / Hotel Visit (Patia & Nearby)');
    } else {
      setVisitType('Patia Spa Sanctuary');
    }
    setConfirmation(null);
  }, [prefill]);

  const selectedService = useMemo(
    () => SERVICES.find((s) => s.id === serviceId) || SERVICES[0],
    [serviceId]
  );
  const selectedOption = selectedService.options[durationIdx] || selectedService.options[0];

  const handleServiceChange = (newId) => {
    setServiceId(newId);
    setDurationIdx(0);
    if (newId === 'home-hotel-visit') {
      setVisitType('Home / Hotel Visit (Patia & Nearby)');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceId: selectedService.id,
          serviceName: selectedService.name,
          duration: selectedOption.duration,
          price: selectedOption.price,
          visitType,
          date,
          timeSlot,
          name,
          phone,
          email,
          notes,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.success) {
        setErrorMsg(
          (payload.errors && payload.errors.join(' ')) ||
            'Could not complete request. Please check your details.'
        );
        return;
      }

      setConfirmation(payload);
    } catch {
      const fallbackText = [
        'Hello Sukham Spa Patia! I would like to book an appointment:',
        `Name: ${name}`,
        `Phone: +91 ${phone}`,
        `Therapy: ${selectedService.name} (${selectedOption.duration})`,
        `Est. Rate: ₹${selectedOption.price}`,
        `Visit Type: ${visitType}`,
        `Date & Time: ${date} at ${timeSlot}`,
        notes ? `Notes: ${notes}` : null,
      ]
        .filter(Boolean)
        .join('\n');

      setConfirmation({
        referenceId: 'WHATSAPP-DIRECT',
        whatsappUrl: `https://wa.me/${PATIA_BRANCH.whatsappNumber}?text=${encodeURIComponent(
          fallbackText
        )}`,
        emailStatus: {
          sent: false,
          mode: 'whatsapp-fallback',
          note: 'Server unreachable right now — tap Confirm on WhatsApp below to send directly to Patia desk.',
        },
        booking: {
          name,
          phone,
          serviceName: selectedService.name,
          duration: selectedOption.duration,
          price: selectedOption.price,
          visitType,
          date,
          timeSlot,
        },
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="book" className="bg-sand-50 py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
            Reserve Your Patia Session
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold text-terracotta-950 sm:text-5xl">
            Book Online via Email &amp; WhatsApp
          </h2>
          <p className="mt-2.5 text-sm text-charcoal-700 sm:text-base">
            Pick your therapy, date, and slot. We email your request to our Patia desk and prepare a
            one-tap WhatsApp confirmation.
          </p>
        </div>

        {/* Mobile Compact Live Selection Banner */}
        <div className="mt-6 flex items-center justify-between rounded-2xl bg-terracotta-950 px-4 py-3 text-sand-50 lg:hidden">
          <div className="min-w-0 pr-3">
            <p className="truncate text-xs font-semibold text-gold-300">
              {selectedService.name}
            </p>
            <p className="text-[11px] text-sand-200">
              {selectedOption.duration} • {date} • {timeSlot}
            </p>
          </div>
          <span className="shrink-0 font-display text-2xl font-bold text-gold-400">
            ₹{selectedOption.price.toLocaleString('en-IN')}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-12">
          {/* Left: Form or Confirmation */}
          <div className="rounded-3xl border border-sand-200 bg-white p-5 shadow-soft sm:p-8 lg:col-span-8">
            {confirmation ? (
              <div className="py-2 sm:py-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Booking Request Generated
                </div>
                <h3 className="mt-4 font-display text-3xl font-semibold text-terracotta-950">
                  Thank You, {confirmation.booking.name}!
                </h3>
                <p className="mt-1.5 text-sm text-charcoal-700">
                  Reference ID:{' '}
                  <span className="font-semibold text-terracotta-900">
                    {confirmation.referenceId}
                  </span>
                </p>

                <div className="mt-5 space-y-2 rounded-2xl border border-sand-200 bg-sand-50 p-4 text-xs sm:p-5 sm:text-sm">
                  <div className="flex justify-between gap-2">
                    <span className="text-charcoal-700">Therapy</span>
                    <span className="text-right font-semibold text-terracotta-950">
                      {confirmation.booking.serviceName} ({confirmation.booking.duration})
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-charcoal-700">Date &amp; Slot</span>
                    <span className="font-semibold text-terracotta-950">
                      {confirmation.booking.date} • {confirmation.booking.timeSlot}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-charcoal-700">Visit Mode</span>
                    <span className="text-right font-semibold text-terracotta-950">
                      {confirmation.booking.visitType}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2 border-t border-sand-200 pt-2">
                    <span className="text-charcoal-700">Email Dispatch</span>
                    <span className="font-medium text-terracotta-800">
                      {confirmation.emailStatus?.sent
                        ? `Sent to ${PATIA_BRANCH.email}`
                        : 'Ready for WhatsApp confirmation'}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={confirmation.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow transition hover:brightness-95"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Confirm Now on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="rounded-full border border-sand-300 px-6 py-3.5 text-sm font-semibold text-charcoal-800 hover:bg-sand-100"
                  >
                    Book Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* 1. Therapy & Duration */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700">
                    1. Select Therapy &amp; Duration
                  </label>
                  <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <select
                      value={serviceId}
                      onChange={(e) => handleServiceChange(e.target.value)}
                      className="min-h-[46px] w-full rounded-xl border border-sand-300 bg-sand-50/70 px-3.5 py-2.5 text-base font-medium text-terracotta-950 focus:border-gold-500 focus:outline-none sm:text-sm"
                    >
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.id}>
                          {svc.name}
                        </option>
                      ))}
                    </select>

                    <div className="grid grid-cols-2 gap-2">
                      {selectedService.options.map((opt, idx) => (
                        <button
                          key={opt.duration}
                          type="button"
                          onClick={() => setDurationIdx(idx)}
                          className={`min-h-[46px] rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                            idx === durationIdx
                              ? 'border-terracotta-900 bg-terracotta-900 text-sand-50'
                              : 'border-sand-300 bg-white text-charcoal-800 hover:border-gold-500'
                          }`}
                        >
                          {opt.duration} (₹{opt.price.toLocaleString('en-IN')})
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 2. Visit Type */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700">
                    2. Where would you like your session?
                  </label>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {[
                      'Patia Spa Sanctuary',
                      'Home / Hotel Visit (Patia & Nearby)',
                    ].map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setVisitType(mode)}
                        className={`min-h-[44px] rounded-xl border px-4 py-2.5 text-left text-xs font-semibold transition sm:text-sm ${
                          visitType === mode
                            ? 'border-terracotta-900 bg-terracotta-900 text-sand-50'
                            : 'border-sand-300 bg-sand-50/50 text-charcoal-800 hover:border-gold-500'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Date & Time Slot */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700">
                    3. Preferred Date &amp; Time Slot
                  </label>
                  <div className="no-scrollbar -mx-1 mt-2.5 flex items-center gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap">
                    {quickDates.map((d) => (
                      <button
                        key={d.iso}
                        type="button"
                        onClick={() => setDate(d.iso)}
                        className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                          date === d.iso
                            ? 'border-terracotta-900 bg-terracotta-900 text-sand-50'
                            : 'border-sand-300 bg-white text-charcoal-800 hover:border-gold-500'
                        }`}
                      >
                        {d.label}
                      </button>
                    ))}
                    <div className="relative shrink-0">
                      <Calendar className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-charcoal-700" />
                      <input
                        type="date"
                        min={quickDates[0].iso}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="rounded-full border border-sand-300 bg-white py-1.5 pl-8 pr-3 text-xs font-medium text-charcoal-800 focus:border-gold-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`min-h-[40px] rounded-xl border py-2 text-xs font-semibold transition ${
                          timeSlot === slot
                            ? 'border-gold-500 bg-gold-500 text-terracotta-950'
                            : 'border-sand-200 bg-sand-50 text-charcoal-800 hover:border-gold-400'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Guest Details (16px font on mobile to prevent iOS input zoom) */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700">
                    4. Your Contact Details
                  </label>
                  <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-700/60" />
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full Name *"
                        className="min-h-[46px] w-full rounded-xl border border-sand-300 bg-sand-50/50 py-2.5 pl-10 pr-4 text-base focus:border-gold-500 focus:bg-white focus:outline-none sm:text-sm"
                      />
                    </div>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-700/60" />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-Digit Mobile Number *"
                        className="min-h-[46px] w-full rounded-xl border border-sand-300 bg-sand-50/50 py-2.5 pl-10 pr-4 text-base focus:border-gold-500 focus:bg-white focus:outline-none sm:text-sm"
                      />
                    </div>
                    <div className="relative sm:col-span-2">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-700/60" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email Address (optional — for booking receipt)"
                        className="min-h-[46px] w-full rounded-xl border border-sand-300 bg-sand-50/50 py-2.5 pl-10 pr-4 text-base focus:border-gold-500 focus:bg-white focus:outline-none sm:text-sm"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Any preferences? (e.g., firm pressure, couple room, hotel address)"
                      className="w-full rounded-xl border border-sand-300 bg-sand-50/50 px-4 py-3 text-base sm:col-span-2 focus:border-gold-500 focus:bg-white focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-terracotta-900 py-4 text-sm font-semibold text-sand-50 shadow-soft transition hover:bg-terracotta-800 disabled:opacity-60"
                >
                  <Sparkles className="h-4 w-4 text-gold-400" />
                  {submitting
                    ? 'Preparing Booking & Email...'
                    : 'Request Appointment (Email + WhatsApp)'}
                </button>
              </form>
            )}
          </div>

          {/* Right: Desktop Live Booking Summary */}
          <aside className="hidden flex-col justify-between rounded-3xl bg-terracotta-950 p-8 text-sand-50 lg:col-span-4 lg:flex">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-400">
                Live Booking Summary
              </span>
              <h3 className="mt-2 font-display text-3xl font-semibold">
                {selectedService.name}
              </h3>
              <p className="mt-1 text-xs text-sand-200">{selectedService.tagline}</p>

              <div className="mt-6 space-y-3 border-y border-white/10 py-5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-sand-200/80">Branch</span>
                  <span className="font-semibold text-sand-50">Patia, Bhubaneswar</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sand-200/80">Duration</span>
                  <span className="font-semibold text-sand-50">{selectedOption.duration}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sand-200/80">Date &amp; Slot</span>
                  <span className="font-semibold text-gold-300">
                    {date} • {timeSlot}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sand-200/80">Mode</span>
                  <span className="text-right font-semibold text-sand-50">{visitType}</span>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-2">
                  <span className="text-sand-200/80">Demo Estimate</span>
                  <span className="font-display text-3xl font-bold text-gold-400">
                    ₹{selectedOption.price.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-2.5 text-xs leading-relaxed text-sand-200/80">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>
                  Pay conveniently at the Patia desk via UPI, Card, or Cash after your session.
                </span>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-terracotta-900/70 p-4">
              <p className="text-xs font-semibold text-gold-300">Need immediate slot confirmation?</p>
              <div className="mt-3 flex flex-col gap-2">
                <a
                  href={`tel:${PATIA_BRANCH.phoneRaw}`}
                  className="flex items-center justify-center gap-2 rounded-full border border-white/20 py-2 text-xs font-semibold text-sand-50 hover:bg-white/10"
                >
                  <Phone className="h-3.5 w-3.5 text-gold-400" />
                  Call {PATIA_BRANCH.phoneDisplay}
                </a>
                <a
                  href={`https://wa.me/${PATIA_BRANCH.whatsappNumber}?text=${encodeURIComponent(
                    `Hi Sukham Spa Patia, I'd like to check slot availability for ${selectedService.name}.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-gold-500 py-2 text-xs font-semibold text-terracotta-950 hover:bg-gold-400"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Quick Chat on WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
