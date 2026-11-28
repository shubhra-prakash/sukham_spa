import { useState } from 'react';
import { CalendarCheck2, Check, Clock, Info, X } from 'lucide-react';

export function ServiceCard({ service, onBookService, onOpenDetails, className = '' }) {
  const [selectedOptionIdx, setSelectedOptionIdx] = useState(0);
  const currentOption = service.options[selectedOptionIdx] || service.options[0];

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft ${className}`}
    >
      {/* Photo */}
      <div className="relative h-48 overflow-hidden bg-sand-100 sm:h-52">
        <img
          src={service.image}
          alt={service.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-terracotta-950/65 via-transparent to-transparent" />
        {service.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-sand-50/95 px-2.5 py-1 text-[11px] font-semibold text-terracotta-950 shadow-sm">
            {service.badge}
          </span>
        )}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between text-sand-50">
          <span className="rounded-full bg-terracotta-950/75 px-2.5 py-1 text-[11px] font-medium backdrop-blur-sm">
            {currentOption.duration}
          </span>
          <span className="font-display text-2xl font-bold tracking-tight text-gold-300 drop-shadow">
            ₹{currentOption.price.toLocaleString('en-IN')}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="font-display text-2xl font-semibold leading-snug text-terracotta-950">
          {service.name}
        </h3>
        <p className="mt-1 text-xs font-medium text-gold-600">{service.tagline}</p>
        <p className="mt-2 text-xs leading-relaxed text-charcoal-700 line-clamp-2 sm:text-sm">
          {service.description}
        </p>

        {/* Benefits */}
        <ul className="mt-3 space-y-1">
          {service.benefits.slice(0, 2).map((benefit) => (
            <li key={benefit} className="flex items-center gap-2 text-xs text-charcoal-800">
              <Check className="h-3.5 w-3.5 shrink-0 text-terracotta-700" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>

        {/* Interactive Duration Switcher */}
        <div className="mt-4 border-t border-sand-100 pt-3.5">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-charcoal-700">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3 text-gold-600" />
              Duration
            </span>
            <span className="text-terracotta-800">Demo Rate</span>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {service.options.map((opt, idx) => {
              const active = idx === selectedOptionIdx;
              return (
                <button
                  key={opt.duration}
                  type="button"
                  onClick={() => setSelectedOptionIdx(idx)}
                  className={`rounded-xl border px-2 py-2 text-[11px] font-semibold transition sm:text-xs ${
                    active
                      ? 'border-terracotta-900 bg-terracotta-900 text-sand-50'
                      : 'border-sand-200 bg-sand-50 text-charcoal-800 hover:border-gold-500'
                  }`}
                >
                  {opt.duration} • ₹{opt.price.toLocaleString('en-IN')}
                </button>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              onBookService({
                service,
                option: currentOption,
              })
            }
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gold-500 px-4 py-2.5 text-xs font-semibold text-terracotta-950 transition hover:bg-gold-400 active:scale-[0.99]"
          >
            <CalendarCheck2 className="h-4 w-4" />
            Book Session
          </button>
          <button
            type="button"
            onClick={() => onOpenDetails({ service, option: currentOption })}
            aria-label={`View details for ${service.name}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sand-200 text-charcoal-700 transition hover:border-terracotta-800 hover:text-terracotta-900"
          >
            <Info className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function ServiceDetailModal({ detailItem, onClose, onBookService }) {
  if (!detailItem) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-terracotta-950/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-t-3xl bg-sand-50 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-10 rounded-full bg-terracotta-950/70 p-2 text-sand-50 hover:bg-terracotta-950"
        >
          <X className="h-4 w-4" />
        </button>
        <img
          src={detailItem.service.image}
          alt={detailItem.service.name}
          className="h-52 w-full object-cover sm:h-56"
        />
        <div className="p-5 sm:p-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-600">
            Sukham Patia Therapy Guide
          </span>
          <h3 className="mt-1 font-display text-3xl font-semibold text-terracotta-950">
            {detailItem.service.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-charcoal-700">
            {detailItem.service.description}
          </p>
          <ul className="mt-3 space-y-1.5">
            {detailItem.service.benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2 text-xs text-charcoal-800">
                <Check className="h-3.5 w-3.5 shrink-0 text-terracotta-700" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 rounded-2xl border border-sand-200 bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-700">
              Available Durations (Demo Rates)
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {detailItem.service.options.map((opt) => (
                <span
                  key={opt.duration}
                  className="rounded-full bg-sand-100 px-3 py-1 text-xs font-semibold text-terracotta-900"
                >
                  {opt.duration} — ₹{opt.price.toLocaleString('en-IN')}
                </span>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              onBookService(detailItem);
              onClose();
            }}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-terracotta-900 py-3.5 text-sm font-semibold text-sand-50 transition hover:bg-terracotta-800"
          >
            <CalendarCheck2 className="h-4 w-4 text-gold-400" />
            Book {detailItem.service.name}
          </button>
        </div>
      </div>
    </div>
  );
}
