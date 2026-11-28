import { useEffect, useState } from 'react';
import { CalendarCheck2, Menu, Phone, X } from 'lucide-react';
import { PATIA_BRANCH, isPatiaOpenNow } from '../data/branch';

const NAV_LINKS = [
  { id: 'home', label: 'Home', type: 'home' },
  { id: 'services-page', label: 'All Services', type: 'services' },
  { id: '#gallery', label: 'Sanctuary', type: 'section' },
  { id: '#reviews', label: 'Reviews', type: 'section' },
  { id: '#location', label: 'Patia Map', type: 'section' },
  { id: '#faq', label: 'FAQ', type: 'section' },
];

export default function Navbar({ currentPage, onNavigateHome, onNavigateServices, onBookClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const openNow = isPatiaOpenNow();
  const isLightHeader = scrolled || currentPage === 'services' || mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (link) => {
    setMobileOpen(false);
    if (link.type === 'home') {
      onNavigateHome('#top');
    } else if (link.type === 'services') {
      onNavigateServices();
    } else {
      onNavigateHome(link.id);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isLightHeader
          ? 'border-b border-sand-200/80 bg-sand-50/95 backdrop-blur-md shadow-sm'
          : 'bg-gradient-to-b from-terracotta-950/85 via-terracotta-950/40 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigateHome('#top');
          }}
          className="flex items-center gap-2.5 text-left"
        >
          <div className="rounded-xl border border-sand-200/70 bg-white/95 px-2.5 py-1 shadow-sm">
            <img
              src="/images/logo.webp"
              alt="Sukham Beauty & Holistic Healing"
              className="h-8 w-auto object-contain sm:h-10"
            />
          </div>
          <span
            className={`hidden text-[11px] font-semibold uppercase tracking-wider sm:inline-block ${
              isLightHeader ? 'text-charcoal-700' : 'text-gold-300'
            }`}
          >
            Patia
          </span>
        </button>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive =
              (link.type === 'services' && currentPage === 'services') ||
              (link.type === 'home' && currentPage === 'home');
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link)}
                className={`text-sm font-medium transition-colors hover:text-gold-500 ${
                  isLightHeader
                    ? isActive
                      ? 'font-semibold text-terracotta-950'
                      : 'text-charcoal-800'
                    : isActive
                    ? 'font-semibold text-gold-300'
                    : 'text-sand-100'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
              isLightHeader
                ? 'border-sand-200 bg-white text-terracotta-900'
                : 'border-white/20 bg-white/10 text-sand-50 backdrop-blur-sm'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                openNow ? 'bg-emerald-500' : 'bg-amber-400'
              }`}
            />
            {openNow ? 'Open Till 10 PM' : 'Opens 10 AM'}
          </span>

          <a
            href={`tel:${PATIA_BRANCH.phoneRaw}`}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition ${
              isLightHeader
                ? 'text-terracotta-900 hover:bg-sand-200/70'
                : 'text-sand-50 hover:bg-white/10'
            }`}
          >
            <Phone className="h-3.5 w-3.5 text-gold-400" />
            {PATIA_BRANCH.phoneDisplay}
          </a>

          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-xs font-semibold tracking-wide text-terracotta-950 transition hover:bg-gold-400"
          >
            <CalendarCheck2 className="h-4 w-4" />
            Book Session
          </button>
        </div>

        {/* Mobile Right Pill + Menu Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${
              isLightHeader
                ? 'border-sand-200 bg-white text-terracotta-900'
                : 'border-white/20 bg-terracotta-950/60 text-sand-50 backdrop-blur-sm'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                openNow ? 'bg-emerald-500' : 'bg-amber-400'
              }`}
            />
            {openNow ? 'Open' : '10 AM'}
          </span>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className={`rounded-lg p-2 ${
              isLightHeader ? 'text-terracotta-950' : 'text-sand-50'
            }`}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-sand-200 bg-sand-50 px-4 py-4 shadow-lg lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link)}
                className="rounded-xl border border-sand-200/80 bg-white px-3.5 py-2.5 text-left text-sm font-medium text-charcoal-900 active:bg-sand-100"
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="mt-3 flex gap-2 border-t border-sand-200 pt-3">
            <a
              href={`tel:${PATIA_BRANCH.phoneRaw}`}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-terracotta-800/20 bg-white py-2.5 text-xs font-semibold text-terracotta-900"
            >
              <Phone className="h-3.5 w-3.5 text-gold-600" />
              Call Patia
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-terracotta-900 py-2.5 text-xs font-semibold text-sand-50"
            >
              <CalendarCheck2 className="h-3.5 w-3.5 text-gold-400" />
              Book Slot
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
