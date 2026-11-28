import { useState } from 'react';
import { Check, Clock, Copy, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { PATIA_BRANCH } from '../data/branch';

export default function LocationMap() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(PATIA_BRANCH.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="location" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Info Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-sand-200 bg-sand-50 p-6 sm:p-9 lg:col-span-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                Visit Us in Patia
              </span>
              <h2 className="mt-2 font-display text-4xl font-semibold text-terracotta-950">
                Patia Sanctuary &amp; Directions
              </h2>
              <p className="mt-2 text-sm text-charcoal-700">{PATIA_BRANCH.landmark}</p>

              <div className="mt-7 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <div>
                    <p className="font-semibold text-terracotta-950">Address</p>
                    <p className="mt-0.5 text-charcoal-700">{PATIA_BRANCH.address}</p>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta-800 hover:text-gold-600"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          Address Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Address
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <div>
                    <p className="font-semibold text-terracotta-950">Opening Hours</p>
                    <p className="mt-0.5 text-charcoal-700">{PATIA_BRANCH.hoursDisplay}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <div>
                    <p className="font-semibold text-terracotta-950">Patia Reception</p>
                    <a
                      href={`tel:${PATIA_BRANCH.phoneRaw}`}
                      className="mt-0.5 block font-medium text-terracotta-900 hover:text-gold-600"
                    >
                      {PATIA_BRANCH.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <div>
                    <p className="font-semibold text-terracotta-950">Email</p>
                    <a
                      href={`mailto:${PATIA_BRANCH.email}`}
                      className="mt-0.5 block text-charcoal-700 hover:text-gold-600"
                    >
                      {PATIA_BRANCH.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={PATIA_BRANCH.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-terracotta-900 px-5 py-3 text-xs font-semibold text-sand-50 transition hover:bg-terracotta-800"
              >
                <Navigation className="h-4 w-4 text-gold-400" />
                Get Directions
              </a>
              <a
                href={`https://wa.me/${PATIA_BRANCH.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-terracotta-900/20 bg-white px-5 py-3 text-xs font-semibold text-terracotta-900 hover:bg-sand-100"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                WhatsApp Patia
              </a>
            </div>
          </div>

          {/* Google Map Embed */}
          <div className="min-h-[380px] overflow-hidden rounded-3xl border border-sand-200 shadow-sm lg:col-span-7">
            <iframe
              title="Sukham Spa Patia Bhubaneswar Map"
              src={PATIA_BRANCH.googleMapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full min-h-[380px] border-0"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
