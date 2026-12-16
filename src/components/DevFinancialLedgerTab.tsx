import React, { useMemo } from 'react';
import {
  Copy,
  ExternalLink,
  FileText,
  Printer,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Booking, LedgerPaymentStatus, Trip } from '../types/app';
import {
  buildGoogleSheetsTsv,
  computeFinancialLedger,
} from '../utils/calculations';

interface DevFinancialLedgerTabProps {
  selectedTrip: Trip;
}

const LEDGER_STATUS_OPTIONS: LedgerPaymentStatus[] = ['Paid', 'Partial Balance', 'Pending'];

export const DevFinancialLedgerTab: React.FC<DevFinancialLedgerTabProps> = ({
  selectedTrip,
}) => {
  const { bookings, updateBooking, settings, showToast } = useApp();

  const ledger = useMemo(
    () => computeFinancialLedger(bookings, selectedTrip),
    [bookings, selectedTrip]
  );

  const copyForGoogleSheets = () => {
    const headers = [
      'No.',
      'Booking Ref',
      'Family Name',
      'Seats',
      'Tier',
      'Per Seat Rate (SAR)',
      'Gross Total (SAR)',
      'Net Total (SAR)',
      'Rcvd (SAR)',
      'Bal (SAR)',
      'B/f (SAR)',
      'Room Notes',
      'Status',
    ];
    const body = ledger.rows.map((r) => [
      r.index,
      r.bookingRef,
      r.familyHeadName,
      r.seats,
      r.tierName,
      r.perSeatRateSar,
      r.grossTotalSar,
      r.netTotalSar,
      r.receivedSar,
      r.balanceDueSar,
      r.broughtForwardSar,
      r.roomNotes,
      r.ledgerStatus,
    ]);
    body.push([
      '',
      '',
      'GRAND TOTAL',
      ledger.totals.seats,
      '',
      '',
      ledger.totals.gross,
      ledger.totals.net,
      ledger.totals.rcvd,
      ledger.totals.bal,
      ledger.totals.bf,
      '',
      '',
    ]);
    const tsv = buildGoogleSheetsTsv(headers, body);
    navigator.clipboard?.writeText(tsv).catch(() => {});
    showToast('Ledger copied for Google Sheets — paste directly (Ctrl/Cmd+V)');
  };

  const downloadGoogleDocHtml = () => {
    const rowsHtml = ledger.rows
      .map(
        (r) => `
      <tr>
        <td>${r.index}</td>
        <td><strong>${r.familyHeadName}</strong><br/><small>${r.bookingRef}</small></td>
        <td>${r.seats}</td>
        <td>${r.tierName}</td>
        <td>${r.perSeatRateSar}</td>
        <td>${r.grossTotalSar}</td>
        <td>${r.netTotalSar}</td>
        <td>${r.receivedSar}</td>
        <td>${r.balanceDueSar}</td>
        <td>${r.broughtForwardSar}</td>
        <td>${r.roomNotes}</td>
        <td>${r.ledgerStatus}</td>
      </tr>`
      )
      .join('');

    const html = `<!doctype html>
<html>
<head><meta charset="utf-8"><title>Abu Asma Financial Ledger — ${selectedTrip.title}</title>
<style>
  body { font-family: Arial, sans-serif; padding: 24px; color: #082920; }
  h1 { margin-bottom: 4px; }
  p { color: #5C6B66; margin-top: 0; }
  table { width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 13px; }
  th, td { border: 1px solid #d7d0be; padding: 8px 10px; text-align: left; }
  th { background: #EDE6D5; }
  tfoot td { background: #082920; color: #F6F2E7; font-weight: bold; }
</style>
</head>
<body>
  <h1>ABU ASMA | أبو أسماء — Financial Payment Ledger</h1>
  <p>${selectedTrip.title} · ${selectedTrip.dateLabel} · Operated by مؤسسة ماسة الأعمال للتجارة</p>
  <table>
    <thead>
      <tr>
        <th>No.</th><th>Family Name</th><th>Seats</th><th>Tier</th><th>Per Seat</th>
        <th>Gross</th><th>Net</th><th>Rcvd</th><th>Bal</th><th>B/f</th><th>Room Notes</th><th>Status</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
    <tfoot>
      <tr>
        <td colspan="2">GRAND TOTAL</td>
        <td>${ledger.totals.seats}</td><td></td><td></td>
        <td>${ledger.totals.gross}</td><td>${ledger.totals.net}</td>
        <td>${ledger.totals.rcvd}</td><td>${ledger.totals.bal}</td>
        <td>${ledger.totals.bf}</td><td colspan="2">SAR</td>
      </tr>
    </tfoot>
  </table>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `abu-asma-ledger-${selectedTrip.id}.html`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Printable Google Doc (.html) report saved');
  };

  const getBooking = (id: string): Booking | undefined =>
    bookings.find((b) => b.id === id);

  return (
    <div className="space-y-6 print-only-full">
      {/* Header + Google-Native Exports */}
      <div className="no-print flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
            Financial Payment Ledger — {selectedTrip.title}
          </h2>
          <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
            Edit any family’s per-seat rate, net total, received amount, brought-forward balance, room notes, or status inline.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={copyForGoogleSheets}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-4 py-2.5 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
          >
            <Copy className="h-3.5 w-3.5" />
            Copy for Google Sheets
          </button>

          <a
            href={settings.googleSheetEditUrl || 'https://sheets.new'}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8924A] px-3.5 py-2.5 text-xs font-semibold text-[#B8924A] dark:text-[#DFC082]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Open Master Sheet
          </a>

          <a
            href="https://sheets.new"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 px-3.5 py-2.5 text-xs font-semibold"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            New Blank Sheet
          </a>

          <button
            type="button"
            onClick={downloadGoogleDocHtml}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 px-3.5 py-2.5 text-xs font-semibold"
          >
            <FileText className="h-3.5 w-3.5" />
            Google Doc (.html)
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 px-3.5 py-2.5 text-xs font-semibold"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / PDF
          </button>
        </div>
      </div>

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: 'Total Seats', value: String(ledger.totals.seats) },
          { label: 'Gross Total', value: `${ledger.totals.gross} SAR` },
          { label: 'Net Total', value: `${ledger.totals.net} SAR` },
          { label: 'Total Received', value: `${ledger.totals.rcvd} SAR` },
          { label: 'Total Balance Due', value: `${ledger.totals.bal} SAR` },
          { label: 'Brought Forward (B/f)', value: `${ledger.totals.bf} SAR` },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-4 shadow-xs"
          >
            <p className="text-[11px] font-medium text-[#5C6B66] dark:text-[#A9BDB5]">
              {kpi.label}
            </p>
            <p className="mt-1 font-display text-xl sm:text-2xl font-bold tabular-nums text-[#082920] dark:text-[#DFC082]">
              {kpi.value}
            </p>
          </div>
        ))}
      </div>

      {/* Spacious Horizontal Table */}
      <div className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-4 sm:p-6 shadow-sm">
        <div className="overflow-x-auto luxury-scroll rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/15">
          <table className="print-table w-full text-start border-collapse">
            <thead>
              <tr className="bg-[#EDE6D5] dark:bg-[#071D17] text-xs font-semibold text-[#082920] dark:text-[#DFC082]">
                <th className="px-3.5 py-3 text-start whitespace-nowrap">No.</th>
                <th className="px-3.5 py-3 text-start whitespace-nowrap">Family Name</th>
                <th className="px-3.5 py-3 text-center whitespace-nowrap">Seats</th>
                <th className="px-3.5 py-3 text-start whitespace-nowrap">Tier</th>
                <th className="px-3.5 py-3 text-end whitespace-nowrap">Per Seat Rate</th>
                <th className="px-3.5 py-3 text-end whitespace-nowrap">Gross Total</th>
                <th className="px-3.5 py-3 text-end whitespace-nowrap">Net Total</th>
                <th className="px-3.5 py-3 text-end whitespace-nowrap">Rcvd</th>
                <th className="px-3.5 py-3 text-end whitespace-nowrap">Bal</th>
                <th className="px-3.5 py-3 text-end whitespace-nowrap">B/f</th>
                <th className="px-3.5 py-3 text-start whitespace-nowrap">Room Notes</th>
                <th className="px-3.5 py-3 text-start whitespace-nowrap">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#082920]/10 dark:divide-[#DFC082]/15 text-sm">
              {ledger.rows.map((row) => {
                const bk = getBooking(row.bookingId);
                return (
                  <tr
                    key={row.bookingId}
                    className="hover:bg-[#F6F2E7]/60 dark:hover:bg-[#071D17]/50"
                  >
                    <td className="px-3.5 py-3 whitespace-nowrap tabular-nums">{row.index}</td>
                    <td className="px-3.5 py-3 min-w-[175px]">
                      <input
                        type="text"
                        value={bk?.familyHeadName ?? row.familyHeadName}
                        onChange={(e) =>
                          updateBooking(row.bookingId, { familyHeadName: e.target.value })
                        }
                        aria-label={`Family Name for ${row.bookingRef}`}
                        className="w-full rounded-lg border border-transparent hover:border-[#082920]/15 focus:border-[#B8924A] bg-transparent px-2 py-1 font-semibold focus:outline-none"
                      />
                      <span className="px-2 text-[11px] text-[#5C6B66] dark:text-[#A9BDB5] tabular-nums">
                        {row.bookingRef}
                      </span>
                    </td>
                    <td className="px-3.5 py-3 text-center whitespace-nowrap tabular-nums font-semibold">
                      {row.seats}
                    </td>
                    <td className="px-3.5 py-3 whitespace-nowrap text-xs">{row.tierName}</td>
                    <td className="px-3.5 py-3 whitespace-nowrap text-end">
                      <input
                        type="number"
                        min={0}
                        value={row.perSeatRateSar}
                        onChange={(e) =>
                          updateBooking(row.bookingId, {
                            perSeatRateOverride: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        aria-label={`Per seat rate for ${row.familyHeadName}`}
                        className="w-20 rounded-lg border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#F6F2E7] dark:bg-[#041410] px-2 py-1 text-end text-xs tabular-nums"
                      />
                    </td>
                    <td className="px-3.5 py-3 whitespace-nowrap text-end tabular-nums font-medium">
                      {row.grossTotalSar}
                    </td>
                    <td className="px-3.5 py-3 whitespace-nowrap text-end">
                      <input
                        type="number"
                        min={0}
                        value={row.netTotalSar}
                        onChange={(e) =>
                          updateBooking(row.bookingId, {
                            netTotalOverride: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        aria-label={`Net total for ${row.familyHeadName}`}
                        className="w-20 rounded-lg border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#F6F2E7] dark:bg-[#041410] px-2 py-1 text-end text-xs tabular-nums font-semibold"
                      />
                    </td>
                    <td className="px-3.5 py-3 whitespace-nowrap text-end">
                      <input
                        type="number"
                        min={0}
                        value={row.receivedSar}
                        onChange={(e) =>
                          updateBooking(row.bookingId, {
                            amountReceived: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        aria-label={`Amount received for ${row.familyHeadName}`}
                        className="w-20 rounded-lg border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#F6F2E7] dark:bg-[#041410] px-2 py-1 text-end text-xs tabular-nums text-emerald-700 dark:text-emerald-400 font-semibold"
                      />
                    </td>
                    <td className="px-3.5 py-3 whitespace-nowrap text-end tabular-nums font-bold text-[#B8924A] dark:text-[#DFC082]">
                      {row.balanceDueSar}
                    </td>
                    <td className="px-3.5 py-3 whitespace-nowrap text-end">
                      <input
                        type="number"
                        min={0}
                        value={row.broughtForwardSar}
                        onChange={(e) =>
                          updateBooking(row.bookingId, {
                            broughtForward: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        aria-label={`Brought forward for ${row.familyHeadName}`}
                        className="w-16 rounded-lg border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#F6F2E7] dark:bg-[#041410] px-2 py-1 text-end text-xs tabular-nums"
                      />
                    </td>
                    <td className="px-3.5 py-3 min-w-[155px]">
                      <input
                        type="text"
                        value={bk?.roomNotes ?? row.roomNotes}
                        onChange={(e) =>
                          updateBooking(row.bookingId, { roomNotes: e.target.value })
                        }
                        placeholder="Twin / King / Floor..."
                        aria-label={`Room notes for ${row.familyHeadName}`}
                        className="w-full rounded-lg border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#F6F2E7] dark:bg-[#041410] px-2.5 py-1 text-xs"
                      />
                    </td>
                    <td className="px-3.5 py-3 whitespace-nowrap">
                      <select
                        value={row.ledgerStatus}
                        onChange={(e) => {
                          const nextStatus = e.target.value as LedgerPaymentStatus;
                          updateBooking(row.bookingId, {
                            ledgerStatus: nextStatus,
                            status: nextStatus === 'Paid' ? 'Confirmed' : bk?.status ?? 'Pending Payment',
                          });
                        }}
                        aria-label={`Ledger status for ${row.familyHeadName}`}
                        className="rounded-lg border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-2.5 py-1.5 text-xs font-semibold"
                      >
                        {LEDGER_STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-[#082920] text-[#F6F2E7] dark:bg-[#041410] dark:text-[#DFC082] font-bold text-sm">
                <td className="px-3.5 py-3.5 whitespace-nowrap" colSpan={2}>
                  GRAND TOTAL
                </td>
                <td className="px-3.5 py-3.5 text-center whitespace-nowrap tabular-nums">
                  {ledger.totals.seats}
                </td>
                <td colSpan={2} />
                <td className="px-3.5 py-3.5 text-end whitespace-nowrap tabular-nums">
                  {ledger.totals.gross} SAR
                </td>
                <td className="px-3.5 py-3.5 text-end whitespace-nowrap tabular-nums">
                  {ledger.totals.net} SAR
                </td>
                <td className="px-3.5 py-3.5 text-end whitespace-nowrap tabular-nums">
                  {ledger.totals.rcvd} SAR
                </td>
                <td className="px-3.5 py-3.5 text-end whitespace-nowrap tabular-nums">
                  {ledger.totals.bal} SAR
                </td>
                <td className="px-3.5 py-3.5 text-end whitespace-nowrap tabular-nums">
                  {ledger.totals.bf} SAR
                </td>
                <td colSpan={2} />
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};
