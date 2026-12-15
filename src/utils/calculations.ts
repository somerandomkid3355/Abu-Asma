import type {
  BedCapacity,
  Booking,
  CoachSeatSpec,
  HotelRequestState,
  HotelRoomLine,
  MealItem,
  Passenger,
  Trip,
} from '../types/app';

export function generateCoachSeats(): CoachSeatSpec[] {
  const seats: CoachSeatSpec[] = [];
  // Rows 01 to 05 before Middle Doors (2x2)
  for (let row = 1; row <= 5; row++) {
    const r = String(row).padStart(2, '0');
    (['A', 'B', 'C', 'D'] as const).forEach((col) => {
      seats.push({ id: `${r}${col}`, row, col, section: 'front' });
    });
  }
  // Rows 06 to 10 after Middle Doors (2x2)
  for (let row = 6; row <= 10; row++) {
    const r = String(row).padStart(2, '0');
    (['A', 'B', 'C', 'D'] as const).forEach((col) => {
      seats.push({ id: `${r}${col}`, row, col, section: 'rear' });
    });
  }
  // Back row 11 (5 seats: 11A-11E)
  (['A', 'B', 'C', 'D', 'E'] as const).forEach((col) => {
    seats.push({ id: `11${col}`, row: 11, col, section: 'backrow' });
  });
  return seats;
}

export function calculateMealTotal(
  mealQuantities: Record<string, number>,
  meals: MealItem[]
): number {
  return meals.reduce((sum, meal) => {
    const qty = Math.max(0, mealQuantities[meal.id] || 0);
    return sum + qty * meal.price;
  }, 0);
}

export function calculateBookingPackageTotal(
  booking: Pick<Booking, 'passengers' | 'roomTierId' | 'mealQuantities'>,
  trip: Trip,
  meals: MealItem[]
): { packageSar: number; mealsSar: number; grandTotalSar: number } {
  const tier =
    trip.roomTiers.find((t) => t.id === booking.roomTierId) ?? trip.roomTiers[0];
  const paxCount = Math.max(1, booking.passengers.length);
  const packageSar = (tier?.pricePerPerson ?? trip.startingPrice) * paxCount;
  const mealsSar = calculateMealTotal(booking.mealQuantities, meals);
  return {
    packageSar,
    mealsSar,
    grandTotalSar: packageSar + mealsSar,
  };
}

export interface FoodSummaryResult {
  totalsByMealId: Record<string, number>;
  totalPlates: number;
  totalFoodAmountSar: number;
  familyRows: Array<{
    bookingId: string;
    bookingRef: string;
    familyHeadName: string;
    mobile: string;
    quantities: Record<string, number>;
    totalAmountSar: number;
  }>;
}

export function aggregateFoodMatrix(
  bookings: Booking[],
  meals: MealItem[],
  tripIdFilter?: string
): FoodSummaryResult {
  const activeBookings = bookings.filter(
    (b) => b.status !== 'Cancelled' && (!tripIdFilter || b.tripId === tripIdFilter)
  );
  const totalsByMealId: Record<string, number> = {};
  meals.forEach((m) => {
    totalsByMealId[m.id] = 0;
  });

  let totalPlates = 0;
  let totalFoodAmountSar = 0;

  const familyRows = activeBookings
    .map((b) => {
      const quantities: Record<string, number> = {};
      let rowAmount = 0;
      meals.forEach((m) => {
        const q = Math.max(0, b.mealQuantities[m.id] || 0);
        quantities[m.id] = q;
        totalsByMealId[m.id] = (totalsByMealId[m.id] || 0) + q;
        totalPlates += q;
        rowAmount += q * m.price;
      });
      totalFoodAmountSar += rowAmount;
      return {
        bookingId: b.id,
        bookingRef: b.bookingRef,
        familyHeadName: b.familyHeadName,
        mobile: b.mobile,
        quantities,
        totalAmountSar: rowAmount,
      };
    })
    .filter((row) => row.totalAmountSar > 0 || Object.values(row.quantities).some((v) => v > 0));

  return {
    totalsByMealId,
    totalPlates,
    totalFoodAmountSar,
    familyRows,
  };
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
      // Standard sharing: group by size
      if (pax === 6) sextCount += 1;
      else if (pax === 5) quintCount += 1;
      else if (pax === 4) quadCount += 1;
      else if (pax === 3) tripleCount += 1;
      else if (pax === 2) doubleCount += 1;
      else if (pax === 1) quadCount += 1; // shared quad bed slot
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
      ? activeLines
          .map(
            (l) =>
              `• ${l.quantity}x ${l.bedCapacity} (${l.roomClass})`
          )
          .join('\n')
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
      } else if (ch === ',' && !inQuotes) {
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
      mealQuantities: {},
      flaskContribution: 'None',
      specialRequest: notesIdx >= 0 ? cols[notesIdx] || '' : '',
      seatChangeRequest: '',
      status: 'Confirmed',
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

