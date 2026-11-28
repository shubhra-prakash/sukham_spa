import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { ServiceCard, ServiceDetailModal } from './ServiceCard';

const FEATURED_IDS = ['thai-dry', 'kerala-abhyanga', 'deep-tissue', 'couple-jacuzzi'];

export default function ServicesMenu({ onBookService, onViewAllServices }) {
  const [detailItem, setDetailItem] = useState(null);
  const featuredServices = SERVICES.filter((s) => FEATURED_IDS.includes(s.id));

  return (
    <section id="services" className="border-t border-sand-200/70 bg-white py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
              Signature Therapies • Patia
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-terracotta-950 sm:text-5xl">
              Popular Spa Rituals
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal-700 sm:text-base">
              Our most requested therapies at Gayatri Vihar. Swipe or tap a duration to preview
              rates, or explore all {SERVICES.length} treatments.
            </p>
          </div>

          <button
            type="button"
            onClick={onViewAllServices}
            className="hidden shrink-0 items-center gap-2 rounded-full border border-terracotta-900 px-6 py-3 text-xs font-semibold text-terracotta-900 transition hover:bg-terracotta-900 hover:text-sand-50 md:inline-flex"
          >
            See All {SERVICES.length} Services
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile swipe hint */}
        <div className="mt-5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-gold-600 sm:hidden">
          <span>Swipe cards →</span>
          <span>4 Featured</span>
        </div>

        {/* Horizontal Snap Carousel on Mobile -> Clean 4-Card Grid on Tablet/Desktop */}
        <div className="no-scrollbar -mx-4 mt-3 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {featuredServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onBookService={onBookService}
              onOpenDetails={setDetailItem}
              className="w-[82vw] max-w-[320px] shrink-0 snap-start sm:w-auto sm:max-w-none"
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 text-center sm:mt-12">
          <button
            type="button"
            onClick={onViewAllServices}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-terracotta-900 px-8 py-3.5 text-sm font-semibold text-sand-50 transition hover:bg-terracotta-800 sm:w-auto"
          >
            View All Therapies &amp; Packages ({SERVICES.length})
            <ArrowRight className="h-4 w-4 text-gold-400" />
          </button>
        </div>
      </div>

      <ServiceDetailModal
        detailItem={detailItem}
        onClose={() => setDetailItem(null)}
        onBookService={onBookService}
      />
    </section>
  );
}
