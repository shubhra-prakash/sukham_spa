import { CalendarCheck2, MessageCircle, Phone } from 'lucide-react';
import { PATIA_BRANCH } from '../data/branch';

export default function MobileStickyBar({ onBookClick }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 px-3 lg:hidden">
      <div className="pointer-events-auto mx-auto flex max-w-md items-center gap-2 rounded-full border border-sand-200/90 bg-sand-50/95 p-1.5 shadow-xl backdrop-blur-md">
        <a
          href={`tel:${PATIA_BRANCH.phoneRaw}`}
          className="flex items-center justify-center gap-1.5 rounded-full border border-terracotta-900/15 bg-white px-3.5 py-2.5 text-xs font-semibold text-terracotta-900 active:scale-95"
        >
          <Phone className="h-3.5 w-3.5 text-gold-600" />
          Call
        </a>
        <a
          href={`https://wa.me/${PATIA_BRANCH.whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-2.5 text-xs font-semibold text-white active:scale-95"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={onBookClick}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-terracotta-900 px-4 py-2.5 text-xs font-semibold text-sand-50 active:scale-95"
        >
          <CalendarCheck2 className="h-3.5 w-3.5 text-gold-400" />
          Book Patia
        </button>
      </div>
    </div>
  );
}
