import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  FileImage,
  RotateCcw,
  ShieldCheck,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Booking, Trip, VerificationStatus } from '../types/app';
import {
  detectDuplicateBookings,
  isValidTenDigitIqama,
} from '../utils/calculations';

interface DevVerificationTabProps {
  selectedTrip: Trip;
  tripBookings: Booking[];
}

export const DevVerificationTab: React.FC<DevVerificationTabProps> = ({
  selectedTrip,
  tripBookings,
}) => {
  const { bookings, updateBooking, deleteBooking, showToast } = useApp();
  const [filterMode, setFilterMode] = useState<'all' | 'pending' | 'approved' | 'correction'>(
    'all'
  );
  const [zoomPhoto, setZoomPhoto] = useState<{ src: string; label: string } | null>(null);
  const [correctionNotes, setCorrectionNotes] = useState<Record<string, string>>({});
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const visibleBookings = tripBookings.filter((b) => {
    const vStatus: VerificationStatus =
      b.verificationStatus ?? (b.status === 'Confirmed' ? 'Approved' : 'Pending Review');
    if (filterMode === 'pending') return vStatus === 'Pending Review';
    if (filterMode === 'approved') return vStatus === 'Approved';
    if (filterMode === 'correction')
      return vStatus === 'Needs Correction' || vStatus === 'Rejected';
    return true;
  });

  const pendingCount = tripBookings.filter(
    (b) => (b.verificationStatus ?? 'Pending Review') === 'Pending Review'
  ).length;

  return (
    <div className="space-y-6">
      {/* Header & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
            Booking &amp; ID Verification Queue ({visibleBookings.length})
          </h2>
          <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
            Inspect uploaded Iqama/Passport photos, verify 10-digit Saudi Iqama format &amp; duplicates for {selectedTrip.title}.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: `All (${tripBookings.length})` },
              { id: 'pending', label: `Pending Review (${pendingCount})` },
              { id: 'approved', label: 'Approved' },
              { id: 'correction', label: 'Needs Correction / Rejected' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilterMode(f.id)}
              className={`rounded-xl px-3 py-2 text-xs font-semibold luxury-transition ${
                filterMode === f.id
                  ? 'bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                  : 'bg-[#EDE6D5] dark:bg-[#071D17] text-[#5C6B66] dark:text-[#A9BDB5]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {visibleBookings.length === 0 ? (
        <div className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-8 text-center text-sm text-[#5C6B66] dark:text-[#A9BDB5]">
          No bookings match this verification filter.
        </div>
      ) : (
        <div className="space-y-5">
          {visibleBookings.map((b) => {
            const vStatus: VerificationStatus =
              b.verificationStatus ?? (b.status === 'Confirmed' ? 'Approved' : 'Pending Review');
            const dupRefs = detectDuplicateBookings(b, bookings);
            const checkedCopy = Boolean(b.verificationChecked);
            const draftNote = correctionNotes[b.id] ?? b.organiserReply ?? '';

            return (
              <article
                key={b.id}
                className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-5 shadow-sm"
              >
                {/* Top Summary */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#082920]/10 dark:border-[#DFC082]/15 pb-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#B8924A] dark:text-[#DFC082] tabular-nums">
                        {b.bookingRef}
                      </span>
                      <span
                        className={`rounded-lg px-2.5 py-0.5 text-[11px] font-bold ${
                          vStatus === 'Approved'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : vStatus === 'Needs Correction'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                            : vStatus === 'Rejected'
                            ? 'bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300'
                            : 'bg-[#EDE6D5] text-[#082920] dark:bg-[#071D17] dark:text-[#DFC082]'
                        }`}
                      >
                        {vStatus}
                      </span>
                      {dupRefs.length > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-red-100 dark:bg-red-950/60 px-2.5 py-0.5 text-[11px] font-bold text-red-700 dark:text-red-300">
                          <AlertTriangle className="h-3 w-3" />
                          Possible Duplicate with {dupRefs.join(', ')}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                      {b.familyHeadName}
                    </h3>
                    <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5] tabular-nums">
                      Mobile: {b.mobile} · Emergency: {b.emergencyContactName || 'N/A'}{' '}
                      {b.emergencyContact ? `(${b.emergencyContact})` : ''} · Seats:{' '}
                      <strong>{b.passengers.map((p) => p.seatNumber).join(', ')}</strong>
                    </p>
                  </div>

                  {/* SNB Payment Slip Preview */}
                  <div className="flex flex-wrap items-center gap-2">
                    {b.paymentSlipDataUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setZoomPhoto({
                            src: b.paymentSlipDataUrl!,
                            label: `${b.familyHeadName} — Bank Transfer Slip (${b.paymentSlipName || 'Receipt'})`,
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8924A] px-3 py-2 text-xs font-semibold text-[#B8924A] dark:text-[#DFC082]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View Bank Slip
                      </button>
                    )}

                    {confirmDeleteId === b.id ? (
                      <div className="inline-flex items-center gap-1.5 rounded-xl bg-red-700 px-3 py-2 text-xs font-semibold text-white">
                        <button
                          type="button"
                          onClick={() => {
                            deleteBooking(b.id);
                            setConfirmDeleteId(null);
                            showToast(`Deleted booking ${b.bookingRef}`);
                          }}
                        >
                          Confirm Delete
                        </button>
                        <button type="button" onClick={() => setConfirmDeleteId(null)}>
                          · Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(b.id)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-red-400/35 px-3 py-2 text-xs font-semibold text-red-700 dark:text-red-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete Request
                      </button>
                    )}
                  </div>
                </div>

                {/* Travellers & ID Copies Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {b.passengers.map((p) => {
                    const iqamaCheck = isValidTenDigitIqama(p.idOrIqama);
                    const isPassport = p.idDocType === 'Passport + Visa';
                    return (
                      <div
                        key={p.id}
                        className="rounded-2xl border border-[#082920]/10 dark:border-[#DFC082]/15 bg-[#F6F2E7]/75 dark:bg-[#071D17] p-4 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1 min-w-0">
                          <p className="text-sm font-bold text-[#082920] dark:text-[#F5F1E6] truncate">
                            {p.fullName}{' '}
                            <span className="text-xs font-medium text-[#B8924A] dark:text-[#DFC082] tabular-nums">
                              · Seat {p.seatNumber}
                            </span>
                          </p>
                          <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                            {p.category || p.gender} · {p.nationality || 'Expat'} ·{' '}
                            {p.preferredLanguage || 'English'}
                          </p>
                          <p className="text-xs font-mono font-semibold tabular-nums">
                            {p.idDocType || 'Iqama'}: {p.idOrIqama || 'Not provided'}
                          </p>
                          {!isPassport && (
                            <p
                              className={`text-[11px] font-semibold ${
                                iqamaCheck.valid
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : 'text-amber-700 dark:text-amber-300'
                              }`}
                            >
                              {iqamaCheck.reason}
                            </p>
                          )}
                        </div>

                        {p.idPhotoDataUrl ? (
                          <button
                            type="button"
                            onClick={() =>
                              setZoomPhoto({
                                src: p.idPhotoDataUrl!,
                                label: `${p.fullName} — ${p.idDocType || 'ID'} (${p.idOrIqama || 'No Number'})`,
                              })
                            }
                            className="group relative shrink-0 overflow-hidden rounded-xl border border-[#B8924A]/50"
                            title="Tap to zoom ID copy"
                          >
                            <img
                              src={p.idPhotoDataUrl}
                              alt={`ID for ${p.fullName}`}
                              className="h-16 w-24 object-cover group-hover:scale-105 transition-transform"
                            />
                            <span className="absolute inset-x-0 bottom-0 bg-[#041410]/75 py-0.5 text-center text-[10px] font-semibold text-[#F6F2E7]">
                              Zoom ID
                            </span>
                          </button>
                        ) : (
                          <div className="shrink-0 flex flex-col items-center justify-center rounded-xl border border-dashed border-amber-500/50 px-3 py-2 text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                            <FileImage className="h-4 w-4 mb-0.5" />
                            <span>No ID Photo</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Mandatory Verification Checkbox + Organiser Actions */}
                <div className="rounded-2xl border border-[#082920]/10 dark:border-[#DFC082]/15 bg-[#EDE6D5]/55 dark:bg-[#071D17] p-4 space-y-3">
                  <label className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#082920] dark:text-[#F5F1E6] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checkedCopy}
                      onChange={(e) =>
                        updateBooking(b.id, { verificationChecked: e.target.checked })
                      }
                      className="h-4 w-4 accent-[#082920] dark:accent-[#DFC082]"
                    />
                    <span>I checked the copy: name, number and photo match</span>
                  </label>

                  <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-3 items-center">
                    <input
                      type="text"
                      value={draftNote}
                      onChange={(e) =>
                        setCorrectionNotes((prev) => ({ ...prev, [b.id]: e.target.value }))
                      }
                      placeholder="Organiser verification note / correction message for pilgrim..."
                      className="rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] px-3.5 py-2 text-xs"
                    />

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={!checkedCopy}
                        onClick={() => {
                          updateBooking(b.id, {
                            verificationStatus: 'Approved',
                            status: 'Confirmed',
                            verificationChecked: true,
                            organiserReply:
                              draftNote.trim() ||
                              'Documents verified & seats confirmed by Abu Asma Desk.',
                          });
                          showToast(`Approved ${b.familyHeadName} (${b.bookingRef})`);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white disabled:opacity-40"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Approve
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          updateBooking(b.id, {
                            verificationStatus: 'Needs Correction',
                            organiserReply:
                              draftNote.trim() ||
                              'Please upload a clearer photo matching the Iqama/Passport number.',
                          });
                          showToast(`Sent ${b.bookingRef} back for correction`);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-amber-600 px-3.5 py-2 text-xs font-semibold text-amber-800 dark:text-amber-300"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Send back for correction
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          updateBooking(b.id, {
                            verificationStatus: 'Rejected',
                            status: 'Cancelled',
                            organiserReply:
                              draftNote.trim() || 'Booking rejected by organiser.',
                          });
                          showToast(`Rejected ${b.bookingRef}`);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-red-500 px-3.5 py-2 text-xs font-semibold text-red-700 dark:text-red-400"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Zoom Modal */}
      {zoomPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="ID Photo Zoom Preview"
          onClick={() => setZoomPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041410]/85 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-3xl border border-[#B8924A]/50 bg-[#FFFFFF] dark:bg-[#0B261E] p-5 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="inline-flex items-center gap-2 text-sm font-bold text-[#082920] dark:text-[#F5F1E6]">
                <ShieldCheck className="h-4 w-4 text-[#B8924A]" />
                {zoomPhoto.label}
              </p>
              <button
                type="button"
                onClick={() => setZoomPhoto(null)}
                aria-label="Close ID preview"
                className="h-9 w-9 inline-flex items-center justify-center rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[75vh] overflow-auto rounded-2xl bg-[#041410] p-2 flex items-center justify-center">
              <img
                src={zoomPhoto.src}
                alt={zoomPhoto.label}
                className="max-h-[70vh] w-auto object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
