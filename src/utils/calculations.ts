import { EXTRA_BED_RATE_SAR, EXTRA_EMPTY_SEAT_RATE_SAR } from '../data/seedData';
import type {
  BedCapacity,
  Booking,
  CoachSeatSpec,
  HotelRequestState,
  HotelRoomLine,
  LedgerPaymentStatus,
  Passenger,
  Trip,
} from '../types/app';

export function generateCoachSeats(): CoachSeatSpec[] {
  const seats: CoachSeatSpec[] = [];
  for (let row = 1; row <= 5; row++) {
    const r = String(row).padStart(2, '0');
    (['A', 'B', 'C', 'D'] as const).forEach((col) => {
      seats.push({ id: `${r}${col}`, row, col, section: 'front' });
    });
  }
  for (let row = 6; row <= 10; row++) {
    const r = String(row).padStart(2, '0');
    (['A', 'B', 'C', 'D'] as const).forEach((col) => {
      seats.push({ id: `${r}${col}`, row, col, section: 'rear' });
    });
  }
  (['A', 'B', 'C', 'D', 'E'] as const).forEach((col) => {
    seats.push({ id: `11${col}`, row: 11, col, section: 'backrow' });
  });
  return seats;
}

export function calculateBookingPackageTotal(
  booking: Pick<
    Booking,
    | 'passengers'
    | 'roomTierId'
    | 'extraEmptySeats'
    | 'extraBeds'
    | 'perSeatRateOverride'
    | 'netTotalOverride'
    | 'amountReceived'
    | 'broughtForward'
  >,
  trip: Trip
): {
  paxCount: number;
  perSeatRateSar: number;
  packageSar: number;
  extraSeatsSar: number;
  extraBedsSar: number;
  grossTotalSar: number;
  netTotalSar: number;
  receivedSar: number;
  balanceDueSar: number;
  broughtForwardSar: number;
} {
  const tier =
    trip.roomTiers.find((t) => t.id === booking.roomTierId) ?? trip.roomTiers[0];
  const paxCount = Math.max(1, booking.passengers.length);
  const perSeatRateSar =
    typeof booking.perSeatRateOverride === 'number'
      ? Math.max(0, booking.perSeatRateOverride)
      : tier?.pricePerPerson ?? trip.startingPrice;
  const packageSar = perSeatRateSar * paxCount;
  const extraSeatsSar = Math.max(0, booking.extraEmptySeats || 0) * EXTRA_EMPTY_SEAT_RATE_SAR;
  const extraBedsSar = Math.max(0, booking.extraBeds || 0) * EXTRA_BED_RATE_SAR;
  const grossTotalSar = packageSar + extraSeatsSar + extraBedsSar;
  const netTotalSar =
    typeof booking.netTotalOverride === 'number'
      ? Math.max(0, booking.netTotalOverride)
      : grossTotalSar;
  const receivedSar = Math.max(0, booking.amountReceived || 0);
  const broughtForwardSar = Math.max(0, booking.broughtForward || 0);
  const balanceDueSar = Math.max(0, netTotalSar + broughtForwardSar - receivedSar);

  return {
    paxCount,
    perSeatRateSar,
    packageSar,
    extraSeatsSar,
    extraBedsSar,
    grossTotalSar,
    netTotalSar,
    receivedSar,
    balanceDueSar,
    broughtForwardSar,
  };
}

export function isValidTenDigitIqama(raw?: string): {
  valid: boolean;
  cleaned: string;
  reason: string;
} {
  const cleaned = (raw ?? '').replace(/\s+/g, '').trim();
  if (!cleaned) {
    return { valid: false, cleaned: '', reason: 'Missing ID number' };
  }
  if (/^[12]\d{9}$/.test(cleaned)) {
    return { valid: true, cleaned, reason: 'Valid 10-digit Saudi ID / Iqama' };
  }
  if (/^\d{10}$/.test(cleaned)) {
    return { valid: false, cleaned, reason: '10 digits, should start with 1 or 2 for Iqama' };
  }
  return { valid: false, cleaned, reason: 'Not a 10-digit Iqama (Passport / partial)' };
}

export function normalizeMobileLast9(raw?: string): string {
  const digits = (raw ?? '').replace(/\D/g, '');
  return digits.length >= 9 ? digits.slice(-9) : digits;
}

export function detectDuplicateBookings(
  target: Booking,
  allBookings: Booking[]
): string[] {
  const targetMob = normalizeMobileLast9(target.mobile);
  const targetIds = new Set(
    target.passengers
      .map((p) => (p.idOrIqama ?? '').trim().toUpperCase())
      .filter((id) => id.length >= 6)
  );

  const dupRefs: string[] = [];
  allBookings.forEach((other) => {
    if (other.id === target.id || other.status === 'Cancelled') return;
    if (other.tripId !== target.tripId) return;

    const otherMob = normalizeMobileLast9(other.mobile);
    const mobileMatch = targetMob.length >= 8 && otherMob === targetMob;
    const idMatch = other.passengers.some((p) => {
      const pid = (p.idOrIqama ?? '').trim().toUpperCase();
      return pid.length >= 6 && targetIds.has(pid);
    });

    if (mobileMatch || idMatch) {
      dupRefs.push(other.bookingRef);
    }
  });
  return dupRefs;
}

export interface FinancialLedgerRow {
  index: number;
  bookingId: string;
  bookingRef: string;
  familyHeadName: string;
  seats: number;
  tierName: string;
  perSeatRateSar: number;
  grossTotalSar: number;
  netTotalSar: number;
  receivedSar: number;
  balanceDueSar: number;
  broughtForwardSar: number;
  roomNotes: string;
  ledgerStatus: LedgerPaymentStatus;
}

export interface FinancialLedgerSummary {
  rows: FinancialLedgerRow[];
  totals: {
    seats: number;
    gross: number;
    net: number;
    rcvd: number;
    bal: number;
    bf: number;
  };
}

export function computeFinancialLedger(
  bookings: Booking[],
  trip: Trip
): FinancialLedgerSummary {
  const active = bookings.filter((b) => b.tripId === trip.id && b.status !== 'Cancelled');
  const rows: FinancialLedgerRow[] = active.map((b, idx) => {
    const calc = calculateBookingPackageTotal(b, trip);
    const tier = trip.roomTiers.find((r) => r.id === b.roomTierId) ?? trip.roomTiers[0];
    const totalSeats = calc.paxCount + Math.max(0, b.extraEmptySeats || 0);
    const derivedStatus: LedgerPaymentStatus =
      b.ledgerStatus ??
      (calc.balanceDueSar === 0 && calc.receivedSar > 0
        ? 'Paid'
        : calc.receivedSar > 0
        ? 'Partial Balance'
        : 'Pending');

    return {
      index: idx + 1,
      bookingId: b.id,
      bookingRef: b.bookingRef,
      familyHeadName: b.familyHeadName,
      seats: totalSeats,
      tierName: tier?.name ?? 'Standard',
      perSeatRateSar: calc.perSeatRateSar,
      grossTotalSar: calc.grossTotalSar,
      netTotalSar: calc.netTotalSar,
      receivedSar: calc.receivedSar,
      balanceDueSar: calc.balanceDueSar,
      broughtForwardSar: calc.broughtForwardSar,
      roomNotes: b.roomNotes ?? b.bedPreference ?? '',
      ledgerStatus: derivedStatus,
    };
  });

  const totals = rows.reduce(
    (acc, r) => ({
      seats: acc.seats + r.seats,
      gross: acc.gross + r.grossTotalSar,
      net: acc.net + r.netTotalSar,
      rcvd: acc.rcvd + r.receivedSar,
      bal: acc.bal + r.balanceDueSar,
      bf: acc.bf + r.broughtForwardSar,
    }),
    { seats: 0, gross: 0, net: 0, rcvd: 0, bal: 0, bf: 0 }
  );

  return { rows, totals };
}

export function buildGoogleSheetsTsv(
  headers: string[],
  rows: Array<Array<string | number>>
): string {
  const cleanCell = (val: string | number) =>
    String(val).replace(/[\t\r\n]+/g, ' ').trim();
  const headerLine = headers.map(cleanCell).join('\t');
  const bodyLines = rows.map((row) => row.map(cleanCell).join('\t'));
  return [headerLine, ...bodyLines].join('\n');
}

export function suggestRoomsFromBookings(
  bookings: Booking[],
  trip: Trip
): HotelRoomLine[] {
  const activeBookings = bookings.filter(
    (b) => b.status !== 'Cancelled' && b.tripId === trip.id
  );

  let doubleCount = 0;
  let tripleCount = 0;
  let quadCount = 0;
  let quintCount = 0;
  let sextCount = 0;
  let execSuites = 0;
  let royalSuites = 0;

  activeBookings.forEach((b) => {
    const pax = b.passengers.length;
    if (b.roomTierId.includes('couple') || b.roomTierId.includes('double')) {
      const roomsNeeded = Math.max(1, Math.ceil(pax / 2));
      if (pax >= 5) {
        execSuites += 1;
      } else {
        doubleCount += roomsNeeded;
      }
    } else if (b.roomTierId.includes('triple')) {
      tripleCount += Math.max(1, Math.ceil(pax / 3));
    } else {
      if (pax === 6) sextCount += 1;
      else if (pax === 5) quintCount += 1;
      else if (pax === 4) quadCount += 1;
      else if (pax === 3) tripleCount += 1;
      else if (pax === 2) doubleCount += 1;
      else if (pax === 1) quadCount += 1;
      else {
        royalSuites += 1;
      }
    }
  });

  const lines: HotelRoomLine[] = [];
  const pushLine = (
    quantity: number,
    roomClass: HotelRoomLine['roomClass'],
    bedCapacity: BedCapacity
  ) => {
    if (quantity > 0) {
      lines.push({
        id: `suggest-${roomClass}-${bedCapacity}`.toLowerCase().replace(/\s+/g, '-'),
        quantity,
        roomClass,
        bedCapacity,
      });
    }
  };

  pushLine(doubleCount, 'Standard room', 'Double');
  pushLine(tripleCount, 'Standard room', 'Triple');
  pushLine(quadCount, 'Standard room', 'Quadruple');
  pushLine(quintCount, 'Standard room', 'Quintuple');
  pushLine(sextCount, 'Standard room', 'Sextuple');
  pushLine(execSuites, 'Executive Suite', 'Quadruple');
  pushLine(royalSuites, 'Royal Suite', 'Sextuple');

  if (lines.length === 0) {
    lines.push({
      id: 'default-double',
      quantity: 2,
      roomClass: 'Standard room',
      bedCapacity: 'Double',
    });
  }

  return lines;
}

export function formatHotelWhatsappMessage(
  state: Pick<HotelRequestState, 'requestDateLabel' | 'groupName' | 'lines'>,
  organiserName: string,
  organiserPhone: string
): string {
  const activeLines = state.lines.filter((l) => l.quantity > 0);
  const totalRooms = activeLines.reduce((sum, l) => sum + l.quantity, 0);
  const breakdown =
    activeLines.length > 0
      ? activeLines.map((l) => `• ${l.quantity}x ${l.bedCapacity} (${l.roomClass})`).join('\n')
      : '• 0x Rooms';

  return `Assalamu Alaikum wa Rahmatullahi wa Barakatuh,
This is our room request for ${state.requestDateLabel}, InshaAllah:
${breakdown}
Total: ${totalRooms} Rooms
Group: ${state.groupName}
Kindly confirm the availability at your earliest convenience.
Jazakumullahu Khairan
${organiserName}
${organiserPhone}`;
}

export function swapBookingSeat(
  bookings: Booking[],
  targetBookingId: string,
  passengerId: string,
  newSeat: string
): Booking[] {
  let oldSeat = '';
  const targetBooking = bookings.find((b) => b.id === targetBookingId);
  const targetPassenger = targetBooking?.passengers.find((p) => p.id === passengerId);
  if (!targetPassenger) return bookings;
  oldSeat = targetPassenger.seatNumber;
  if (oldSeat === newSeat) return bookings;

  return bookings.map((b) => {
    const updatedPassengers: Passenger[] = b.passengers.map((p) => {
      if (b.id === targetBookingId && p.id === passengerId) {
        return { ...p, seatNumber: newSeat };
      }
      if (p.seatNumber === newSeat && oldSeat) {
        return { ...p, seatNumber: oldSeat };
      }
      return p;
    });
    return { ...b, passengers: updatedPassengers };
  });
}

export function generateBookingRef(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `AA-24D-${suffix}`;
}

export function parseCsvToBookings(
  csvText: string,
  defaultTripId: string
): Booking[] {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];

  const splitRow = (row: string): string[] => {
    const result: string[] = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < row.length; i++) {
      const ch = row[i];
      if (ch === '"') {
        if (inQuotes && row[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if ((ch === ',' || ch === '\t') && !inQuotes) {
        result.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
    result.push(current.trim());
    return result;
  };

  const headers = splitRow(lines[0]).map((h) => h.toLowerCase());
  const colIndex = (keys: string[]): number =>
    headers.findIndex((h) => keys.some((k) => h.includes(k)));

  const nameIdx = colIndex(['name', 'family', 'pilgrim']);
  const mobileIdx = colIndex(['mobile', 'phone', 'whatsapp']);
  const seatsIdx = colIndex(['seat']);
  const notesIdx = colIndex(['note', 'special', 'request']);

  return lines.slice(1).map((line, i) => {
    const cols = splitRow(line);
    const name = (nameIdx >= 0 ? cols[nameIdx] : cols[0]) || `Imported Pilgrim ${i + 1}`;
    const mobile = (mobileIdx >= 0 ? cols[mobileIdx] : cols[1]) || '+966 50 000 0000';
    const rawSeats = seatsIdx >= 0 ? cols[seatsIdx] : '';
    const seatList = rawSeats
      ? rawSeats
          .split(/[;\s/]+/)
          .map((s) => s.trim().toUpperCase())
          .filter(Boolean)
      : [];

    const passengers: Passenger[] =
      seatList.length > 0
        ? seatList.map((seat, idx) => ({
            id: `imp-pax-${Date.now()}-${i}-${idx}`,
            fullName: idx === 0 ? name : `${name} (Guest ${idx + 1})`,
            gender: idx === 0 ? 'Male' : 'Female',
            seatNumber: seat,
          }))
        : [
            {
              id: `imp-pax-${Date.now()}-${i}-0`,
              fullName: name,
              gender: 'Male',
              seatNumber: 'Unassigned',
            },
          ];

    return {
      id: `imp-${Date.now()}-${i}`,
      bookingRef: `GS-${String(100 + i)}`,
      tripId: defaultTripId,
      familyHeadName: name,
      mobile,
      roomTierId: 'tier-standard',
      passengers,
      flaskContribution: 'None',
      specialRequest: notesIdx >= 0 ? cols[notesIdx] || '' : '',
      seatChangeRequest: '',
      status: 'Confirmed',
      verificationStatus: 'Approved',
      createdAt: new Date().toISOString(),
    };
  });
}

export function formatWhatsappPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('05')) {
    return `966${digits.slice(1)}`;
  }
  if (digits.startsWith('5') && digits.length === 9) {
    return `966${digits}`;
  }
  return digits;
}

export function calculateQiblaBearing(latDeg: number, lonDeg: number): number {
  const KAABA_LAT = (21.422487 * Math.PI) / 180;
  const KAABA_LON = (39.826206 * Math.PI) / 180;
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  const dLon = KAABA_LON - lon;

  const y = Math.sin(dLon) * Math.cos(KAABA_LAT);
  const x =
    Math.cos(lat) * Math.sin(KAABA_LAT) -
    Math.sin(lat) * Math.cos(KAABA_LAT) * Math.cos(dLon);
  const brng = (Math.atan2(y, x) * 180) / Math.PI;
  return Math.round(((brng % 360) + 360) % 360);
}

export function parseTimeToMinutes(timeStr: string): number {
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!match) return 0;
  let hours = Number(match[1]);
  const mins = Number(match[2]);
  const meridiem = match[3]?.toUpperCase();
  if (meridiem === 'PM' && hours < 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;
  return hours * 60 + mins;
}

export function getNextPrayerCountdown(
  nowMinutes: number,
  schedule: Array<{ name: string; timeStr: string }>
): { nextName: string; nextTime: string; minutesRemaining: number } {
  const parsed = schedule.map((s) => ({
    name: s.name,
    timeStr: s.timeStr,
    mins: parseTimeToMinutes(s.timeStr),
  }));
  const upcoming = parsed.find((p) => p.mins > nowMinutes);
  if (upcoming) {
    return {
      nextName: upcoming.name,
      nextTime: upcoming.timeStr,
      minutesRemaining: upcoming.mins - nowMinutes,
    };
  }
  const firstTomorrow = parsed[0] ?? { name: 'Fajr', timeStr: '05:38 AM', mins: 338 };
  return {
    nextName: firstTomorrow.name,
    nextTime: firstTomorrow.timeStr,
    minutesRemaining: 24 * 60 - nowMinutes + firstTomorrow.mins,
  };
}
