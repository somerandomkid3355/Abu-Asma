import React, { useState } from 'react';
import { MessageSquarePlus, Quote, Star, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EditableText } from './EditableText';

export const ReviewsSection: React.FC = () => {
  const { reviews, addReview, t, trips, showToast } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [origin, setOrigin] = useState('');
  const [rating, setRating] = useState(5);
  const [tripTitle, setTripTitle] = useState(trips[0]?.title ?? 'Riyadh Family Umrah Departure');
  const [comment, setComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    addReview({
      name: name.trim(),
      origin: origin.trim() || 'Riyadh Family Pilgrim',
      rating,
      tripTitle: tripTitle.trim() || 'Abu Asma Umrah Journey',
      comment: comment.trim(),
    });
    setName('');
    setOrigin('');
    setRating(5);
    setComment('');
    setModalOpen(false);
    showToast('JazakAllahu Khayran — Your review has been published!');
  };

  return (
    <section className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
            <EditableText
              id="reviews-eyebrow"
              defaultValue="Riyadh Expat Families · Trusted Since 2019 · Real Feedback"
            />
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
            <EditableText id="reviews-title" defaultValue={t.superApp.reviewsTitle} />
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-4 py-2.5 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410] hover:opacity-95 whitespace-nowrap"
        >
          <MessageSquarePlus className="h-4 w-4" />
          <span>Write a Review</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {reviews.map((rev) => (
          <article
            key={rev.id}
            className="flex flex-col justify-between rounded-2xl border border-[#082920]/10 dark:border-[#DFC082]/15 bg-[#F6F2E7]/80 dark:bg-[#071D17] p-5 space-y-3"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-0.5 text-[#B8924A] dark:text-[#DFC082]" aria-label={`${rev.rating} out of 5 stars`}>
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <Quote className="h-4 w-4 text-[#B8924A]/50" />
              </div>
              <p className="text-xs sm:text-sm text-[#082920] dark:text-[#F5F1E6] leading-relaxed">
                <EditableText id={`rev-comment-${rev.id}`} defaultValue={`“${rev.comment}”`} multiline />
              </p>
            </div>
            <div className="border-t border-[#082920]/10 dark:border-[#DFC082]/15 pt-2.5">
              <p className="text-xs font-bold text-[#082920] dark:text-[#F5F1E6]">
                <EditableText id={`rev-name-${rev.id}`} defaultValue={rev.name} />
              </p>
              <p className="text-[11px] text-[#5C6B66] dark:text-[#A9BDB5]">
                <EditableText id={`rev-origin-${rev.id}`} defaultValue={`${rev.origin} · ${rev.tripTitle}`} />
              </p>
            </div>
          </article>
        ))}
      </div>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Write a Pilgrim Review"
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041410]/70 backdrop-blur-sm p-4"
        >
          <form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl border border-[#B8924A]/40 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-7 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#082920]/10 dark:border-[#DFC082]/15 pb-3">
              <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                Share Your Umrah Experience
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close review modal"
                className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-[#082920]/15 dark:border-[#DFC082]/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Your Name / Family *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Br. Imran & Family"
                  className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Riyadh District / Origin</label>
                <input
                  type="text"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder="e.g. Ar Rabwah (Kerala / Colombo)"
                  className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
              <div>
                <label className="block text-xs font-semibold mb-1">Journey Package</label>
                <select
                  value={tripTitle}
                  onChange={(e) => setTripTitle(e.target.value)}
                  className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs font-semibold"
                >
                  {trips.map((tr) => (
                    <option key={tr.id} value={tr.title}>
                      {tr.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <span className="block text-xs font-semibold mb-1">Star Rating</span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-1 text-[#B8924A] dark:text-[#DFC082]"
                    >
                      <Star className={`h-5 w-5 ${star <= rating ? 'fill-current' : 'opacity-30'}`} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Your Review *</label>
              <textarea
                rows={3}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share feedback on coach comfort, Haram shuttle, guidance, and meals..."
                className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-[#082920]/20 px-4 py-2 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#082920] dark:bg-[#DFC082] px-5 py-2 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
              >
                Publish Review
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
};
