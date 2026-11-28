import { useState } from 'react';
import { CalendarCheck2, Home, Sparkles, Waves } from 'lucide-react';
import { SERVICES } from '../data/services';

const SPOTLIGHTS = [
  {
    id: 'couple-suite',
    tabLabel: 'Couple & Jacuzzi',
    icon: Waves,
    badge: 'Most Requested for Celebrations',
    title: 'Private Couple Spa & Floral Jacuzzi Suite',
    description:
      'Step into an exclusive candlelit suite designed for two. Begin with synchronized full-body Aroma or Deep Tissue massages and finish in a steaming stone Jacuzzi with rose & jasmine petals.',
    highlights: [
      'Private sound-insulated suite with dual massage beds',
      'Warm hydrotherapy Jacuzzi soak & fresh floral petals',
      'Plush bathrobes, herbal shower amenities & warm tea',
    ],
    image: '/images/jacuzzi-couple.jpg',
    serviceId: 'couple-jacuzzi',
    cta: 'Reserve Couple Suite',
  },
  {
    id: 'home-hotel',
    tabLabel: 'Home / Hotel Visit',
    icon: Home,
    badge: 'Patia, Infocity & Nearby Hotels',
    title: 'Certified Therapist at Your Home or Hotel',
    description:
      'Prefer complete privacy after a long flight or hectic work week? Our vetted Patia spa therapist arrives at your doorstep or hotel room with fresh linens and botanical oils.',
    highlights: [
      'Available across Patia, KIIT Road, Infocity & nearby hotels',
      'Hygienic portable kit, warm oils & sanitized towels included',
      'Flexible daily appointments from 10:00 AM to 10:00 PM',
    ],
    image: '/images/foot-reflexology.jpg',
    serviceId: 'home-hotel-visit',
    cta: 'Book Home / Hotel Visit',
  },
];

export default function PackagesShowcase({ onBookService }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SPOTLIGHTS[activeIdx];

  const handleBookSpotlight = () => {
    const matched = SERVICES.find((s) => s.id === current.serviceId) || SERVICES[0];
    onBookService({
      service: matched,
      option: matched.options[0],
      visitType:
        current.serviceId === 'home-hotel-visit'
          ? 'Home / Hotel Visit (Patia & Nearby)'
          : 'Patia Spa Sanctuary',
    });
  };

  return (
    <section id="packages" className="bg-terracotta-950 py-14 text-sand-50 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              Signature Patia Experiences
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-sand-50 sm:text-5xl">
              Beyond Ordinary Massage
            </h2>
          </div>

          {/* Segmented Tab Switcher (Full-width clean pills on mobile) */}
          <div className="grid w-full grid-cols-2 gap-1.5 rounded-full border border-white/15 bg-terracotta-900/70 p-1.5 sm:w-auto sm:flex">
            {SPOTLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition sm:px-4 sm:text-sm ${
                    active
                      ? 'bg-gold-500 text-terracotta-950'
                      : 'text-sand-200 hover:text-sand-50'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Spotlight Content */}
        <div className="mt-8 grid grid-cols-1 items-center gap-7 rounded-3xl border border-white/10 bg-terracotta-900/50 p-4 sm:mt-10 sm:gap-10 sm:p-10 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl lg:col-span-6">
            <img
              src={current.image}
              alt={current.title}
              className="h-60 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-96"
            />
          </div>

          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/30 bg-gold-500/15 px-3 py-1 text-[11px] font-semibold text-gold-300 sm:text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              {current.badge}
            </span>
            <h3 className="mt-3 font-display text-3xl font-semibold text-sand-50 sm:mt-4 sm:text-4xl">
              {current.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-sand-200 sm:text-base">
              {current.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              {current.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-xs text-sand-100 sm:text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400 sm:h-2 sm:w-2" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={handleBookSpotlight}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 text-sm font-semibold text-terracotta-950 transition hover:bg-gold-400 sm:w-auto"
              >
                <CalendarCheck2 className="h-4 w-4" />
                {current.cta}
              </button>
              <span className="text-center text-xs text-sand-200/80 sm:text-left">
                Available daily • Patia Reception +91 98611 99309
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
