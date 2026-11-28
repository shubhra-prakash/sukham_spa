import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';

const GALLERY_FILTERS = ['All', 'Interiors', 'Suites', 'Therapies', 'Rituals'];

export default function SpaGallery() {
  const [filter, setFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleItems =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i + 1) % visibleItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) => (i - 1 + visibleItems.length) % visibleItems.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, visibleItems.length]);

  const activePhoto = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="bg-sand-100 py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
              Inside Our Gayatri Vihar Sanctuary
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-terracotta-950 sm:text-5xl">
              Step Inside the Calm
            </h2>
          </div>

          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
            {GALLERY_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  setLightboxIndex(null);
                }}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  filter === cat
                    ? 'bg-terracotta-900 text-sand-50'
                    : 'bg-white text-charcoal-800 hover:bg-sand-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Horizontal Snap Strip on Mobile -> 3-Column Grid on Desktop */}
        <div className="no-scrollbar -mx-4 mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative w-[78vw] max-w-[320px] shrink-0 snap-start overflow-hidden rounded-2xl bg-terracotta-950 text-left shadow-sm focus:outline-none focus:ring-2 focus:ring-gold-500 sm:w-auto sm:max-w-none"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-64 w-full object-cover opacity-95 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-80 sm:h-72"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-terracotta-950/90 via-terracotta-950/20 to-transparent" />
              <span className="absolute right-3 top-3 rounded-full bg-white/15 p-2 text-sand-50 backdrop-blur-sm sm:opacity-0 sm:transition sm:group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-gold-300">
                  {item.category}
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold text-sand-50">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-sand-200 line-clamp-2">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-terracotta-950/90 p-3 backdrop-blur-md sm:p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-terracotta-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery preview"
              className="absolute right-3 top-3 z-10 rounded-full bg-black/55 p-2 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="max-h-[70vh] w-full object-cover"
              />
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightboxIndex((i) => (i - 1 + visibleItems.length) % visibleItems.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2.5 text-white hover:bg-black"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setLightboxIndex((i) => (i + 1) % visibleItems.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2.5 text-white hover:bg-black"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-2 p-4 sm:flex-row sm:items-center sm:p-5">
              <div>
                <h3 className="font-display text-2xl font-semibold text-sand-50">
                  {activePhoto.title}
                </h3>
                <p className="text-xs text-sand-200">{activePhoto.caption}</p>
              </div>
              <span className="text-xs font-medium text-gold-300">
                {lightboxIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
