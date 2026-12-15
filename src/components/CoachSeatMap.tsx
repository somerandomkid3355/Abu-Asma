import React, { useMemo } from 'react';
import { DoorOpen, Disc } from 'lucide-react';
import { generateCoachSeats } from '../utils/calculations';

interface CoachSeatMapProps {
  occupiedSeatOwners: Record<string, string>;
  selectedSeats: string[];
  onToggleSeat: (seatId: string) => void;
  maxSelectable?: number;
  highlightSeat?: string | null;
}

export const CoachSeatMap: React.FC<CoachSeatMapProps> = ({
  occupiedSeatOwners,
  selectedSeats,
  onToggleSeat,
  maxSelectable = 10,
  highlightSeat = null,
}) => {
  const allSeats = useMemo(() => generateCoachSeats(), []);

  const frontRows = [1, 2, 3, 4, 5];
  const rearRows = [6, 7, 8, 9, 10];

  const renderSeatButton = (seatId: string) => {
    const owner = occupiedSeatOwners[seatId];
    const isSelected = selectedSeats.includes(seatId);
    const isOccupied = Boolean(owner) && !isSelected;
    const isHighlighted = highlightSeat === seatId;
    const disabled = isOccupied || (!isSelected && selectedSeats.length >= maxSelectable && maxSelectable === 1 ? false : false);

    let stateClasses =
      'bg-[#FFFFFF] dark:bg-[#0B261E] border-[#082920]/20 dark:border-[#DFC082]/25 text-[#082920] dark:text-[#F5F1E6] hover:border-[#B8924A]';
    if (isSelected) {
      stateClasses =
        'bg-[#082920] dark:bg-[#DFC082] border-[#082920] dark:border-[#DFC082] text-[#F6F2E7] dark:text-[#041410] font-bold shadow-sm';
    } else if (isOccupied) {
      stateClasses =
        'bg-[#EDE6D5] dark:bg-[#071D17] border-[#082920]/10 dark:border-[#DFC082]/10 text-[#5C6B66]/65 dark:text-[#A9BDB5]/50 cursor-not-allowed';
    }
    if (isHighlighted) {
      stateClasses += ' ring-2 ring-[#B8924A] dark:ring-[#DFC082]';
    }

    return (
      <button
        key={seatId}
        type="button"
        disabled={disabled}
        onClick={() => onToggleSeat(seatId)}
        title={owner ? `Occupied by ${owner}` : `Select seat ${seatId}`}
        aria-label={owner ? `Seat ${seatId} occupied by ${owner}` : `Seat ${seatId}`}
        className={`h-11 min-w-[44px] sm:min-w-[52px] rounded-xl border text-xs sm:text-sm tabular-nums font-medium luxury-transition flex flex-col items-center justify-center ${stateClasses}`}
      >
        <span>{seatId}</span>
        {isOccupied && (
          <span className="text-[9px] leading-none truncate max-w-[44px] opacity-80">
            Taken
          </span>
        )}
      </button>
    );
  };

  const renderRow = (rowNum: number) => {
    const r = String(rowNum).padStart(2, '0');
    return (
      <div key={rowNum} className="grid grid-cols-[1fr_1fr_28px_1fr_1fr] items-center gap-2">
        {renderSeatButton(`${r}A`)}
        {renderSeatButton(`${r}B`)}
        <div className="text-center text-[11px] font-medium text-[#5C6B66] dark:text-[#A9BDB5] tabular-nums">
          {r}
        </div>
        {renderSeatButton(`${r}C`)}
        {renderSeatButton(`${r}D`)}
      </div>
    );
  };

  const backSeats = allSeats.filter((s) => s.section === 'backrow');

  return (
    <div className="rounded-2xl border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#F6F2E7] dark:bg-[#041410] p-4 sm:p-6 space-y-4">
      {/* Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3.5 w-3.5 rounded border border-[#082920]/25 bg-[#FFFFFF] dark:bg-[#0B261E]" />
            Available
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3.5 w-3.5 rounded bg-[#082920] dark:bg-[#DFC082]" />
            Selected
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3.5 w-3.5 rounded bg-[#EDE6D5] dark:bg-[#071D17] border border-[#082920]/15" />
            Occupied
          </span>
        </div>
        <span className="tabular-nums font-medium">VIP 2026 Coach · 45 Seats</span>
      </div>

      {/* Coach Chassis */}
      <div className="mx-auto max-w-md rounded-3xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#FFFFFF]/80 dark:bg-[#0B261E]/60 p-4 sm:p-5 space-y-3">
        {/* DRIVER & DOOR Header */}
        <div className="flex items-center justify-between rounded-xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#EDE6D5]/80 dark:bg-[#071D17] px-3.5 py-2.5 text-xs font-semibold tracking-wider text-[#082920] dark:text-[#DFC082]">
          <span className="inline-flex items-center gap-1.5">
            <Disc className="h-4 w-4 text-[#B8924A] dark:text-[#DFC082]" />
            DRIVER
          </span>
          <span className="text-[11px] font-medium text-[#5C6B66] dark:text-[#A9BDB5]">
            FRONT COACH
          </span>
          <span className="inline-flex items-center gap-1.5">
            DOOR
            <DoorOpen className="h-4 w-4 text-[#B8924A] dark:text-[#DFC082]" />
          </span>
        </div>

        {/* Rows 01 - 05 */}
        <div className="space-y-2">{frontRows.map(renderRow)}</div>

        {/* MIDDLE DOORS Aisle Break */}
        <div className="my-2 flex items-center justify-between rounded-xl border border-dashed border-[#B8924A]/50 bg-[#EDE6D5]/60 dark:bg-[#071D17]/80 px-4 py-2 text-xs font-semibold tracking-widest text-[#B8924A] dark:text-[#DFC082]">
          <span>← AISLE</span>
          <span className="inline-flex items-center gap-1.5">
            <DoorOpen className="h-4 w-4" />
            MIDDLE DOORS
          </span>
          <span>EXIT →</span>
        </div>

        {/* Rows 06 - 10 */}
        <div className="space-y-2">{rearRows.map(renderRow)}</div>

        {/* Back Row 11 (11A - 11E) */}
        <div className="pt-2 border-t border-[#082920]/10 dark:border-[#DFC082]/15">
          <div className="mb-1.5 text-center text-[11px] font-medium text-[#5C6B66] dark:text-[#A9BDB5]">
            Back Row (Row 11)
          </div>
          <div className="grid grid-cols-5 gap-2">
            {backSeats.map((seat) => renderSeatButton(seat.id))}
          </div>
        </div>
      </div>
    </div>
  );
};
