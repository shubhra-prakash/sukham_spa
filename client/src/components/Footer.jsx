import { PATIA_BRANCH } from '../data/branch';

export default function Footer({ onNavigateHome, onNavigateServices }) {
  return (
    <footer className="bg-terracotta-950 pb-24 pt-16 text-sand-200 lg:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-3">
          <div>
            <div className="inline-block rounded-2xl bg-white/95 px-3.5 py-2 shadow-sm">
              <img
                src="/images/logo.webp"
                alt="Sukham Beauty & Holistic Healing"
                className="h-11 w-auto object-contain"
              />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-sand-200/80">
              {PATIA_BRANCH.legalName}. Authentic Thai, Kerala Ayurvedic, and luxury wellness
              therapies in Patia, Bhubaneswar.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-gold-400">
              Patia Sanctuary (Primary)
            </h4>
            <p className="mt-3 text-sm text-sand-100">{PATIA_BRANCH.address}</p>
            <p className="mt-2 text-sm text-sand-200/80">{PATIA_BRANCH.hoursDisplay}</p>
            <p className="mt-1 text-sm font-semibold text-gold-300">
              {PATIA_BRANCH.phoneDisplay} • {PATIA_BRANCH.email}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-gold-400">
              Sister Branch
            </h4>
            <p className="mt-3 text-sm font-medium text-sand-100">
              {PATIA_BRANCH.sisterBranch.name}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-sand-200/80">
              {PATIA_BRANCH.sisterBranch.address}
            </p>
            <p className="mt-1 text-xs text-sand-200/80">
              {PATIA_BRANCH.sisterBranch.hours} • {PATIA_BRANCH.sisterBranch.phoneDisplay}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-sand-200/65 sm:flex-row">
          <p>© {new Date().getFullYear()} Sukham Spa Patia. All rights reserved.</p>
          <div className="flex gap-5">
            <button
              type="button"
              onClick={onNavigateServices}
              className="hover:text-gold-300"
            >
              All Therapies
            </button>
            <button
              type="button"
              onClick={() => onNavigateHome('#book')}
              className="hover:text-gold-300"
            >
              Book Appointment
            </button>
            <button
              type="button"
              onClick={() => onNavigateHome('#reviews')}
              className="hover:text-gold-300"
            >
              Google Reviews
            </button>
            <button
              type="button"
              onClick={() => onNavigateHome('#location')}
              className="hover:text-gold-300"
            >
              Directions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
