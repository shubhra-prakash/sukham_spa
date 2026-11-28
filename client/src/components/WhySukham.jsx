import { Award, Droplets, HeartHandshake, ShieldCheck } from 'lucide-react';

const PILLARS = [
  {
    icon: Award,
    title: '10+ Years Heritage',
    text: 'Over a decade serving Bhubaneswar with authentic Kerala Ayurvedic and Thai bodywork.',
  },
  {
    icon: ShieldCheck,
    title: 'Sanitized Suites',
    text: 'Fresh laundered linens, disposable spa kits, and private shower rooms for every session.',
  },
  {
    icon: Droplets,
    title: 'Pure Herbal Oils',
    text: 'Warm medicated Ayurvedic oils and soothing essential oil blends tailored to your skin.',
  },
  {
    icon: HeartHandshake,
    title: 'Certified Therapists',
    text: 'Trained professionals who adjust pressure and temperature to your comfort.',
  },
];

export default function WhySukham() {
  return (
    <section className="border-y border-sand-200/70 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
            The Sukham Standard
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold text-terracotta-950 sm:text-4xl">
            Why Guests Trust Our Patia Sanctuary
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-sand-200 bg-sand-50/70 p-4 transition hover:border-gold-400/60 hover:bg-sand-50 sm:p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-terracotta-900 text-gold-300 sm:h-11 sm:w-11">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold text-terracotta-950 sm:mt-4 sm:text-2xl">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-charcoal-700 sm:mt-2 sm:text-sm">
                  {pillar.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
