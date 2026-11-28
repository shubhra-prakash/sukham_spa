import { useState } from 'react';
import { ExternalLink, MessageSquarePlus, Star, X } from 'lucide-react';
import { PATIA_BRANCH } from '../data/branch';
import { CURATED_REVIEWS, REVIEW_SUMMARY } from '../data/reviews';

const REVIEW_FILTERS = [
  { id: 'all', label: 'All Reviews' },
  { id: 'thai', label: 'Thai & Aroma' },
  { id: 'jacuzzi', label: 'Couple & Jacuzzi' },
  { id: 'ayurvedic', label: 'Ayurvedic' },
];

export default function GoogleReviews() {
  const [filter, setFilter] = useState('all');
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  const [fbName, setFbName] = useState('');
  const [fbPhone, setFbPhone] = useState('');
  const [fbRating, setFbRating] = useState(5);
  const [fbTherapy, setFbTherapy] = useState('Thai / Deep Tissue');
  const [fbMessage, setFbMessage] = useState('');
  const [fbStatus, setFbStatus] = useState(null);
  const [fbSubmitting, setFbSubmitting] = useState(false);

  const visibleReviews =
    filter === 'all'
      ? CURATED_REVIEWS
      : CURATED_REVIEWS.filter((r) => r.category === filter);

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    setFbSubmitting(true);
    setFbStatus(null);
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fbName,
          phone: fbPhone,
          rating: fbRating,
          therapy: fbTherapy,
          message: fbMessage,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setFbStatus({
          ok: false,
          text: (data.errors && data.errors.join(' ')) || 'Please check your input.',
        });
      } else {
        setFbStatus({
          ok: true,
          text: `Thank you! Your feedback (${data.referenceId}) has been shared with Patia management.`,
        });
        setFbName('');
        setFbPhone('');
        setFbMessage('');
      }
    } catch {
      setFbStatus({
        ok: true,
        text: 'Thank you for your feedback! You can also post directly on Google Maps anytime.',
      });
    } finally {
      setFbSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="bg-sand-100 py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Google Maps Summary Banner */}
        <div className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-sand-200 bg-white p-5 shadow-soft sm:gap-8 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-sand-100 px-3 py-1 text-xs font-semibold text-terracotta-900">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Google Maps Guest Ratings • Patia
            </span>
            <div className="mt-3 flex items-baseline gap-4 sm:mt-4">
              <span className="font-display text-5xl font-bold text-terracotta-950 sm:text-6xl">
                {REVIEW_SUMMARY.averageRating}
              </span>
              <div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} className="h-4 w-4 fill-gold-500 text-gold-500 sm:h-5 sm:w-5" />
                  ))}
                </div>
                <p className="mt-1 text-xs font-medium text-charcoal-700">
                  Based on {REVIEW_SUMMARY.totalReviews} verified local ratings
                </p>
              </div>
            </div>
            <p className="mt-2.5 text-xs text-charcoal-700 sm:text-sm">
              Curated highlights from guests visiting{' '}
              <strong className="text-terracotta-950">{REVIEW_SUMMARY.branchLabel}</strong>.
            </p>
          </div>

          {/* Rating Breakdown Bars */}
          <div className="space-y-2 lg:col-span-4">
            {REVIEW_SUMMARY.breakdown.map((row) => (
              <div key={row.stars} className="flex items-center gap-3 text-xs">
                <span className="w-8 font-semibold text-charcoal-800">{row.stars}★</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-sand-100">
                  <div
                    className="h-full rounded-full bg-gold-500"
                    style={{ width: `${row.percent}%` }}
                  />
                </div>
                <span className="w-8 text-right text-charcoal-700">{row.percent}%</span>
              </div>
            ))}
          </div>

          {/* Review CTAs */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:col-span-3 lg:grid-cols-1">
            <a
              href={PATIA_BRANCH.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta-900 px-5 py-3 text-xs font-semibold text-sand-50 transition hover:bg-terracotta-800"
            >
              Google Maps
              <ExternalLink className="h-3.5 w-3.5 text-gold-400" />
            </a>
            <a
              href={PATIA_BRANCH.googleWriteReviewUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-500 px-5 py-3 text-xs font-semibold text-terracotta-950 transition hover:bg-gold-500/15"
            >
              <Star className="h-3.5 w-3.5 text-gold-600" />
              Leave Review
            </a>
            <button
              type="button"
              onClick={() => setFeedbackOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-sand-100 px-5 py-2.5 text-xs font-semibold text-charcoal-800 hover:bg-sand-200"
            >
              <MessageSquarePlus className="h-3.5 w-3.5 text-terracotta-800" />
              Private Feedback
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="mt-8 flex flex-col justify-between gap-3 sm:mt-10 sm:flex-row sm:items-center">
          <h3 className="font-display text-3xl font-semibold text-terracotta-950">
            What Patia Guests Say
          </h3>
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
            {REVIEW_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  filter === f.id
                    ? 'bg-terracotta-900 text-sand-50'
                    : 'bg-white text-charcoal-800 hover:bg-sand-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Horizontal Snap Carousel on Mobile -> Grid on Desktop */}
        <div className="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {visibleReviews.map((rev) => (
            <article
              key={rev.id}
              className="flex w-[82vw] max-w-[330px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-sand-200 bg-white p-5 shadow-sm sm:w-auto sm:max-w-none sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-gold-500 text-gold-500" />
                    ))}
                  </div>
                  <span className="rounded-full bg-sand-100 px-2.5 py-0.5 text-[11px] font-medium text-terracotta-900">
                    {rev.tag}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-charcoal-800">“{rev.quote}”</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-sand-100 pt-4">
                <div>
                  <p className="text-sm font-semibold text-terracotta-950">{rev.author}</p>
                  <p className="text-[11px] text-charcoal-700">{rev.therapy}</p>
                </div>
                <span className="text-[11px] text-charcoal-700/70">{rev.date}</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Private Feedback Modal */}
      {feedbackOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-terracotta-950/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setFeedbackOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setFeedbackOpen(false)}
              aria-label="Close feedback modal"
              className="absolute right-4 top-4 rounded-full p-2 text-charcoal-700 hover:bg-sand-100"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="font-display text-3xl font-semibold text-terracotta-950">
              Share Feedback with Patia Desk
            </h3>
            <p className="mt-1 text-xs text-charcoal-700">
              Visited recently? Tell our management team how we did.
            </p>

            <form onSubmit={handleFeedbackSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-charcoal-800">Rating</label>
                <div className="mt-1.5 flex gap-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setFbRating(n)}
                      className={`rounded-lg border p-2 transition ${
                        n <= fbRating
                          ? 'border-gold-500 bg-gold-500/15 text-gold-600'
                          : 'border-sand-200 text-charcoal-700/40'
                      }`}
                    >
                      <Star
                        className={`h-5 w-5 ${n <= fbRating ? 'fill-gold-500 text-gold-500' : ''}`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <input
                type="text"
                required
                minLength={2}
                value={fbName}
                onChange={(e) => setFbName(e.target.value)}
                placeholder="Your Name *"
                className="w-full rounded-xl border border-sand-300 px-3.5 py-2.5 text-base focus:border-gold-500 focus:outline-none sm:text-sm"
              />
              <input
                type="tel"
                value={fbPhone}
                onChange={(e) => setFbPhone(e.target.value)}
                placeholder="Mobile Number (optional)"
                className="w-full rounded-xl border border-sand-300 px-3.5 py-2.5 text-base focus:border-gold-500 focus:outline-none sm:text-sm"
              />
              <input
                type="text"
                value={fbTherapy}
                onChange={(e) => setFbTherapy(e.target.value)}
                placeholder="Therapy Taken"
                className="w-full rounded-xl border border-sand-300 px-3.5 py-2.5 text-base focus:border-gold-500 focus:outline-none sm:text-sm"
              />
              <textarea
                rows={3}
                required
                minLength={5}
                value={fbMessage}
                onChange={(e) => setFbMessage(e.target.value)}
                placeholder="Your experience or suggestion *"
                className="w-full rounded-xl border border-sand-300 px-3.5 py-2.5 text-base focus:border-gold-500 focus:outline-none sm:text-sm"
              />

              {fbStatus && (
                <div
                  className={`rounded-xl px-3.5 py-2.5 text-xs font-medium ${
                    fbStatus.ok ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-700'
                  }`}
                >
                  {fbStatus.text}
                </div>
              )}

              <button
                type="submit"
                disabled={fbSubmitting}
                className="w-full rounded-full bg-terracotta-900 py-3.5 text-sm font-semibold text-sand-50 hover:bg-terracotta-800 disabled:opacity-60"
              >
                {fbSubmitting ? 'Sending...' : 'Send Feedback'}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
