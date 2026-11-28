import { useEffect, useState } from 'react';
import { ArrowRight, Clock, MapPin, Star } from 'lucide-react';
import { PATIA_BRANCH } from '../data/branch';

const HERO_SLIDES = [
  {
    image: '/images/hero-spa.jpg',
    alt: 'Candlelit sanctuary lounge at Sukham Spa Patia, Bhubaneswar',
    caption: 'Patia Sanctuary • Gayatri Vihar',
  },
  {
    image: '/images/thai-massage.jpg',
    alt: 'Traditional Thai stretching therapy suite at Sukham Spa Patia',
    caption: 'Traditional Thai & Stretching',
  },
  {
    image: '/images/ayurveda-kerala.jpg',
    alt: 'Authentic Kerala Ayurvedic herbal oil therapy at Sukham Spa',
    caption: 'Kerala Ayurvedic Healing',
  },
  {
    image: '/images/jacuzzi-couple.jpg',
    alt: 'Private candlelit couple spa and Jacuzzi suite in Patia',
    caption: 'Private Couple & Jacuzzi Suites',
  },
];

export default function Hero({ onBookClick, onViewServices }) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[86vh] items-end overflow-hidden bg-terracotta-950 pt-24 pb-12 sm:min-h-[90vh] sm:items-center sm:pb-16"
    >
      {/* Cross-fading Background Slideshow */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide;
          return (
            <img
              key={slide.image}
              src={slide.image}
              alt={slide.alt}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
                isActive ? 'opacity-65 animate-hero-zoom' : 'opacity-0'
              }`}
            />
          );
        })}
        {/* Clean atmospheric scrims for crisp readability on mobile & desktop */}
        <div className="absolute inset-0 bg-gradient-to-t from-terracotta-950 via-terracotta-950/60 to-terracotta-950/35 sm:bg-gradient-to-r sm:from-terracotta-950/90 sm:via-terracotta-950/65 sm:to-terracotta-950/25" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
            <MapPin className="h-3.5 w-3.5 text-gold-400" />
            Patia Chhak, Bhubaneswar
          </p>

          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-sand-50 sm:mt-4 sm:text-6xl">
            Authentic Thai &amp; Ayurvedic Spa in Patia
          </h1>

          <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-sand-100/90 sm:mt-5 sm:text-base">
            Quiet private suites, certified therapists, and over 10 years of holistic healing at
            Gayatri Vihar. Open daily 10:00 AM – 10:00 PM.
          </p>

          {/* Touch-friendly buttons on mobile, inline on desktop */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-semibold text-terracotta-950 transition hover:bg-gold-400 active:scale-[0.99] sm:w-auto"
            >
              Book Appointment
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onViewServices}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-sand-50 backdrop-blur-sm transition hover:bg-white/20 sm:w-auto"
            >
              Explore Therapies
            </button>
          </div>

          {/* Clean single-row metadata + slideshow controls */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 text-xs text-sand-200 sm:mt-9">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <span className="inline-flex items-center gap-1.5 font-medium text-sand-50">
                <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
                {PATIA_BRANCH.googleRating} ({PATIA_BRANCH.reviewCountLabel})
              </span>
              <span className="text-white/30">•</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-gold-400" />
                10 AM – 10 PM Daily
              </span>
            </div>

            {/* Minimal slide selector dots */}
            <div className="flex items-center gap-2" aria-label="Hero slideshow controls">
              <span className="hidden text-[11px] text-gold-300/90 sm:inline">
                {HERO_SLIDES[activeSlide].caption}
              </span>
              <div className="flex items-center gap-1.5">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.image}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeSlide ? 'w-6 bg-gold-400' : 'w-1.5 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
