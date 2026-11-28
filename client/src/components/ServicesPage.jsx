import { useMemo, useState } from 'react';
import { ArrowLeft, CalendarCheck2, Search } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/services';
import { ServiceCard, ServiceDetailModal } from './ServiceCard';

export default function ServicesPage({ onBackHome, onBookService }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [detailItem, setDetailItem] = useState(null);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-sand-50 pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Back Navigation & Page Header */}
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-terracotta-900 hover:text-gold-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Patia Home
        </button>

        <div className="mt-5 flex flex-col justify-between gap-6 border-b border-sand-200 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
              Complete Menu • Sukham Spa Patia
            </span>
            <h1 className="mt-2 font-display text-4xl font-semibold text-terracotta-950 sm:text-5xl">
              All Spa Therapies &amp; Packages
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-charcoal-700 sm:text-base">
              Browse all {SERVICES.length} treatments offered at our Patia Sanctuary and on-demand
              home/hotel visits. Demo rates are shown for duration guidance.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-700/60" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Thai, Jacuzzi, Aroma..."
              className="w-full rounded-full border border-sand-300 bg-white py-2.5 pl-10 pr-4 text-sm text-charcoal-900 placeholder:text-charcoal-700/50 focus:border-gold-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {SERVICE_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'bg-terracotta-900 text-sand-50'
                    : 'border border-sand-200 bg-white text-charcoal-800 hover:border-gold-500'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* All Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-sand-200 bg-white p-10 text-center">
            <p className="font-display text-2xl text-terracotta-950">No matching therapies found</p>
            <p className="mt-1 text-sm text-charcoal-700">
              Try clearing your search or switching back to All Therapies.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-4 rounded-full bg-terracotta-900 px-5 py-2 text-xs font-semibold text-sand-50"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onBookService={onBookService}
                onOpenDetails={setDetailItem}
              />
            ))}
          </div>
        )}

        {/* Bottom Booking Banner */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-3xl bg-terracotta-950 p-7 text-sand-50 sm:flex-row sm:p-9">
          <div>
            <h2 className="font-display text-3xl font-semibold">
              Not sure which therapy suits you best?
            </h2>
            <p className="mt-1 text-sm text-sand-200">
              Reserve your slot and our Patia therapist will tailor pressure &amp; oils upon arrival.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onBookService({ service: SERVICES[0], option: SERVICES[0].options[0] })}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-terracotta-950 hover:bg-gold-400"
          >
            <CalendarCheck2 className="h-4 w-4" />
            Book Patia Slot
          </button>
        </div>
      </div>

      <ServiceDetailModal
        detailItem={detailItem}
        onClose={() => setDetailItem(null)}
        onBookService={onBookService}
      />
    </main>
  );
}
