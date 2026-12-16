import React, { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  Check,
  Copy,
  FileText,
  Lock,
  Printer,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Booking, SeatChangeRequestItem, Trip } from '../types/app';
import { buildGoogleSheetsTsv, generateCoachSeats } from '../utils/calculations';
import { CoachSeatMap } from './CoachSeatMap';

interface DevBusChartTabProps {
  selectedTrip: Trip;
  tripBookings: Booking[];
}

export const DevBusChartTab: React.FC<DevBusChartTabProps> = ({
  selectedTrip,
  tripBookings,
}) => {
  const {
    bookings,
    swapSeat,
    toggleReservedSeat,
    seatRequests,
    markSeatRequestDone,
    deleteSeatRequest,
    showToast,
  } = useApp();

  const [activePassenger, setActivePassenger] = useState<{
    bookingId: string;
    passengerId: string;
    name: string;
    currentSeat: string;
  } | null>(null);
  const [reserveToggleMode, setReserveToggleMode] = useState(false);

  const [swapModalRequest, setSwapModalRequest] = useState<SeatChangeRequestItem | null>(null);
  const [modalPaxId, setModalPaxId] = useState('');

  const allCoachSeats = useMemo(() => generateCoachSeats(), []);

  const occupiedSeatOwners = useMemo(() => {
    const map: Record<string, string> = {};
    tripBookings
      .filter((b) => b.status !== 'Cancelled')
      .forEach((b) => {
        b.passengers.forEach((p) => {
          if (p.seatNumber && p.seatNumber !== 'Unassigned') {
            map[p.seatNumber] = p.fullName;
          }
        });
      });
    return map;
  }, [tripBookings]);

  const passengerLookupBySeat = useMemo(() => {
    const map: Record<string, { bookingId: string; passengerId: string; name: string }> = {};
    tripBookings
      .filter((b) => b.status !== 'Cancelled')
      .forEach((b) => {
        b.passengers.forEach((p) => {
          if (p.seatNumber && p.seatNumber !== 'Unassigned') {
            map[p.seatNumber] = {
              bookingId: b.id,
              passengerId: p.id,
              name: p.fullName,
            };
          }
        });
      });
    return map;
  }, [tripBookings]);

  const handleVisualChartSeatClick = (seatId: string) => {
    if (reserveToggleMode) {
      if (occupiedSeatOwners[seatId]) {
        showToast(`Seat ${seatId} is occupied by ${occupiedSeatOwners[seatId]}`);
        return;
      }
      toggleReservedSeat(selectedTrip.id, seatId);
      showToast(`Toggled RSVD status for seat ${seatId}`);
      return;
    }

    if (activePassenger) {
      swapSeat(activePassenger.bookingId, activePassenger.passengerId, seatId);
      showToast(`Moved ${activePassenger.name} to seat ${seatId}`);
      setActivePassenger(null);
      return;
    }

    const holder = passengerLookupBySeat[seatId];
    if (holder) {
      setActivePassenger({
        bookingId: holder.bookingId,
        passengerId: holder.passengerId,
        name: holder.name,
        currentSeat: seatId,
      });
    } else {
      showToast('Select a booked pilgrim first, then click any target seat to move/swap.');
    }
  };

  const copyBusChartForSheets = () => {
    const reserved = selectedTrip.reservedSeats ?? [];
    const headers = ['Seat', 'Section', 'Status', 'Pilgrim Name', 'Booking Ref', 'Mobile'];
    const rows = allCoachSeats.map((s) => {
      const holderBooking = tripBookings.find(
        (b) =>
          b.status !== 'Cancelled' && b.passengers.some((p) => p.seatNumber === s.id)
      );
      const holderPax = holderBooking?.passengers.find((p) => p.seatNumber === s.id);
      const status = holderPax
        ? 'Booked'
        : reserved.includes(s.id)
        ? 'RSVD'
        : 'Available';
      return [
        s.id,
        s.section,
        status,
        holderPax?.fullName ?? '',
        holderBooking?.bookingRef ?? '',
        holderBooking?.mobile ?? '',
      ];
    });
    const tsv = buildGoogleSheetsTsv(headers, rows);
    navigator.clipboard?.writeText(tsv).catch(() => {});
    showToast('Bus seating chart copied for Google Sheets');
  };

  const downloadBusGoogleDocHtml = () => {
    const reserved = selectedTrip.reservedSeats ?? [];
    const rowsHtml = allCoachSeats
      .map((s) => {
        const holderBooking = tripBookings.find(
          (b) =>
            b.status !== 'Cancelled' && b.passengers.some((p) => p.seatNumber === s.id)
        );
        const holderPax = holderBooking?.passengers.find((p) => p.seatNumber === s.id);
        const status = holderPax
          ? 'Booked'
          : reserved.includes(s.id)
          ? 'RSVD'
          : 'Available';
        return `<tr><td><strong>${s.id}</strong></td><td>${status}</td><td>${holderPax?.fullName ?? '—'}</td><td>${holderBooking?.bookingRef ?? '—'}</td></tr>`;
      })
      .join('');

    const html = `<!doctype html><html><head><meta charset="utf-8"><title>Bus Chart — ${selectedTrip.title}</title>
    <style>body{font-family:Arial,sans-serif;padding:24px;color:#082920}table{width:100%;border-collapse:collapse;margin-top:16px;font-size:13px}th,td{border:1px solid #d7d0be;padding:7px 10px;text-align:left}th{background:#EDE6D5}</style>
    </head><body><h1>ABU ASMA — Coach Bus Seating Chart</h1><p>${selectedTrip.title} · ${selectedTrip.dateLabel}</p>
    <table><thead><tr><th>Seat</th><th>Status</th><th>Pilgrim</th><th>Booking Ref</th></tr></thead><tbody>${rowsHtml}</tbody></table></body></html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `abu-asma-bus-chart-${selectedTrip.id}.html`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Printable Bus Chart Google Doc (.html) downloaded');
  };

  const swapTargetBooking: Booking | undefined = swapModalRequest
    ? bookings.find((b) => b.id === swapModalRequest.bookingId)
    : undefined;

  return (
    <div className="space-y-8 print-only-full">
      {/* Interactive Visual Bus Seating Chart */}
      <section className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-5 shadow-sm">
        <div className="no-print flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              Visual Bus Seating Chart ({Object.keys(occupiedSeatOwners).length} / 45 Booked)
            </h2>
            <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
              Tap any booked seat to pick up that pilgrim, then tap any empty or occupied seat to move/swap immediately.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setReserveToggleMode((v) => !v);
                setActivePassenger(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                reserveToggleMode
                  ? 'border-amber-600 bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300'
                  : 'border-[#082920]/20 dark:border-[#DFC082]/25'
              }`}
            >
              <Lock className="h-3.5 w-3.5" />
              {reserveToggleMode ? 'RSVD Toggle Mode: ON' : 'Toggle RSVD Seats'}
            </button>

            <button
              type="button"
              onClick={copyBusChartForSheets}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-3.5 py-2 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
            >
              <Copy className="h-3.5 w-3.5" />
              Copy for Google Sheets
            </button>

            <button
              type="button"
              onClick={downloadBusGoogleDocHtml}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 px-3.5 py-2 text-xs font-semibold"
            >
              <FileText className="h-3.5 w-3.5" />
              Google Doc (.html)
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 px-3.5 py-2 text-xs font-semibold"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / PDF
            </button>
          </div>
        </div>

        {activePassenger && (
          <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#B8924A] bg-[#EDE6D5] dark:bg-[#071D17] px-4 py-3 text-xs sm:text-sm">
            <span>
              Moving <strong>{activePassenger.name}</strong> (currently{' '}
              <strong className="tabular-nums">{activePassenger.currentSeat}</strong>) — tap any seat below to assign or swap.
            </span>
            <button
              type="button"
              onClick={() => setActivePassenger(null)}
              className="rounded-lg bg-[#082920] dark:bg-[#DFC082] px-3 py-1 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
            >
              Cancel Selection
            </button>
          </div>
        )}

        <CoachSeatMap
          occupiedSeatOwners={occupiedSeatOwners}
          selectedSeats={activePassenger ? [activePassenger.currentSeat] : []}
          onToggleSeat={handleVisualChartSeatClick}
          reservedSeats={selectedTrip.reservedSeats ?? []}
          allowOccupiedClick={!reserveToggleMode}
          allowReservedClick={reserveToggleMode || Boolean(activePassenger)}
          showPassengerNames={true}
          highlightSeat={activePassenger?.currentSeat ?? null}
        />
      </section>

      {/* Seat Change Requests Queue */}
      <section className="no-print rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
            Seat Change Requests Queue
          </h3>
          <span className="text-xs font-semibold tabular-nums text-[#B8924A] dark:text-[#DFC082]">
            {seatRequests.filter((r) => r.status === 'Open').length} Open
          </span>
        </div>

        {seatRequests.length === 0 ? (
          <p className="text-sm text-[#5C6B66] dark:text-[#A9BDB5]">
            No seat change requests right now.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {seatRequests.map((req) => (
              <div
                key={req.id}
                className="rounded-2xl border border-[#082920]/10 dark:border-[#DFC082]/15 bg-[#F6F2E7] dark:bg-[#071D17] p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-[#082920] dark:text-[#F5F1E6]">
                      {req.pilgrimName}{' '}
                      <span className="tabular-nums text-xs font-medium text-[#5C6B66] dark:text-[#A9BDB5]">
                        ({req.bookingRef})
                      </span>
                    </p>
                    <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5] tabular-nums">
                      Current seats: {req.currentSeats.join(', ')}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-bold ${
                      req.status === 'Done'
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    {req.status}
                  </span>
                </div>
                <p className="text-sm italic text-[#082920] dark:text-[#F5F1E6]">“{req.note}”</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const bk = bookings.find((b) => b.id === req.bookingId);
                      setSwapModalRequest(req);
                      setModalPaxId(bk?.passengers[0]?.id ?? '');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-3.5 py-2 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
                  >
                    <ArrowLeftRight className="h-3.5 w-3.5" />
                    Rearrange seats
                  </button>
                  {req.status !== 'Done' && (
                    <button
                      type="button"
                      onClick={() => {
                        markSeatRequestDone(req.id);
                        showToast('Marked seat request done');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 px-3.5 py-2 text-xs font-semibold"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Mark done
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      deleteSeatRequest(req.id);
                      showToast('Seat request deleted');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-red-400/35 px-3 py-2 text-xs font-semibold text-red-700 dark:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Seat Swapper Modal */}
      {swapModalRequest && swapTargetBooking && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Rearrange Pilgrim Seats"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041410]/70 backdrop-blur-sm p-4"
          onClick={() => setSwapModalRequest(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto luxury-scroll rounded-3xl border border-[#B8924A]/40 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-5 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#B8924A] dark:text-[#DFC082]">
                  Interactive Seat Swapper · {swapTargetBooking.bookingRef}
                </p>
                <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                  Rearrange Seats for {swapTargetBooking.familyHeadName}
                </h3>
                <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                  Request: “{swapModalRequest.note}”
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSwapModalRequest(null)}
                aria-label="Close seat swapper"
                className="h-9 w-9 inline-flex items-center justify-center rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {swapTargetBooking.passengers.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setModalPaxId(p.id)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                    modalPaxId === p.id
                      ? 'border-[#B8924A] bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                      : 'border-[#082920]/15 dark:border-[#DFC082]/20'
                  }`}
                >
                  {p.fullName} · Seat {p.seatNumber}
                </button>
              ))}
            </div>

            <CoachSeatMap
              occupiedSeatOwners={occupiedSeatOwners}
              selectedSeats={swapTargetBooking.passengers.map((p) => p.seatNumber)}
              onToggleSeat={(seatId) => {
                if (!modalPaxId) return;
                swapSeat(swapModalRequest.bookingId, modalPaxId, seatId);
                showToast(`Seat updated to ${seatId}`);
              }}
              reservedSeats={selectedTrip.reservedSeats ?? []}
              allowOccupiedClick={true}
              allowReservedClick={true}
              showPassengerNames={true}
              highlightSeat={
                swapTargetBooking.passengers.find((p) => p.id === modalPaxId)?.seatNumber ??
                null
              }
            />

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  markSeatRequestDone(swapModalRequest.id);
                  setSwapModalRequest(null);
                  showToast('Seat rearrangement saved & marked done');
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-5 py-2.5 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
              >
                <Check className="h-4 w-4" />
                Save &amp; Mark Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
