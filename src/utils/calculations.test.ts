import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGoogleSheetsTsv,
  calculateBookingPackageTotal,
  calculateQiblaBearing,
  computeFinancialLedger,
  detectDuplicateBookings,
  formatHotelWhatsappMessage,
  formatWhatsappPhone,
  generateCoachSeats,
  getNextPrayerCountdown,
  isValidTenDigitIqama,
  parseCsvToBookings,
  suggestRoomsFromBookings,
  swapBookingSeat,
} from './calculations';
import type { Booking, Trip } from '../types/app';

const sampleTrip: Trip = {
  id: 'trip-dec-24',
  title: 'Makkah & Madeenah Royal Ziyarah (24th Dec)',
  subtitle: 'Thu 24 Dec 2026',
  dateLabel: 'Thu 24 Dec 2026',
  departureTime: '03:00 PM',
  returnTime: 'Sun 8:00 AM',
  coachType: 'VIP 2026 Coach',
  makkahHotel: 'Le Méridien Towers Makkah',
  madinahHotel: 'Madinah Markazia Hotel',
  startingPrice: 360,
  imageUrl: '/test.jpg',
  roomTiers: [
    { id: 'tier-couples', name: 'Couples double bed', capacityLabel: '2 Guests', bedCount: 2, pricePerPerson: 475 },
    { id: 'tier-triple', name: 'Triple bed room', capacityLabel: '3 Guests', bedCount: 3, pricePerPerson: 400 },
    { id: 'tier-standard', name: 'Standard sharing', capacityLabel: '4-6 Guests', bedCount: 4, pricePerPerson: 360 },
  ],
};

const sampleBookings: Booking[] = [
  {
    id: 'b1',
    bookingRef: 'AA-24D-101',
    tripId: 'trip-dec-24',
    familyHeadName: 'Brother Abdullah',
    mobile: '0504150373',
    roomTierId: 'tier-couples',
    passengers: [
      { id: 'p1', fullName: 'Abdullah', gender: 'Male', idOrIqama: '2418930412', seatNumber: '01A' },
      { id: 'p2', fullName: 'Amina', gender: 'Female', idOrIqama: '2418930499', seatNumber: '01B' },
    ],
    extraEmptySeats: 1,
    extraBeds: 1,
    amountReceived: 1000,
    broughtForward: 50,
    flaskContribution: 'Milk Tea',
    specialRequest: 'Room near elevator',
    seatChangeRequest: '',
    status: 'Confirmed',
    createdAt: '2026-12-10T10:00:00Z',
  },
  {
    id: 'b2',
    bookingRef: 'AA-24D-102',
    tripId: 'trip-dec-24',
    familyHeadName: 'Brother Yusuf',
    mobile: '0551234567',
    roomTierId: 'tier-triple',
    passengers: [
      { id: 'p3', fullName: 'Yusuf', gender: 'Male', idOrIqama: '2390118475', seatNumber: '06A' },
      { id: 'p4', fullName: 'Maryam', gender: 'Female', idOrIqama: '2390118502', seatNumber: '06B' },
      { id: 'p5', fullName: 'Zayd', gender: 'Child', seatNumber: '06C' },
    ],
    flaskContribution: 'None',
    specialRequest: '',
    seatChangeRequest: 'I want front seat',
    status: 'Pending Payment',
    createdAt: '2026-12-11T10:00:00Z',
  },
];

test('generateCoachSeats creates 45 seats with front, rear, and backrow sections', () => {
  const seats = generateCoachSeats();
  assert.equal(seats.length, 45);
  assert.equal(seats[0].id, '01A');
  assert.equal(seats[19].id, '05D');
  assert.equal(seats[20].id, '06A');
  assert.equal(seats[44].id, '11E');
  assert.equal(seats.filter((s) => s.section === 'front').length, 20);
  assert.equal(seats.filter((s) => s.section === 'rear').length, 20);
  assert.equal(seats.filter((s) => s.section === 'backrow').length, 5);
});

test('calculateBookingPackageTotal sums package, extra seats, extra beds, and balances accurately', () => {
  const result = calculateBookingPackageTotal(sampleBookings[0], sampleTrip);
  assert.equal(result.packageSar, 950);
  assert.equal(result.extraSeatsSar, 150);
  assert.equal(result.extraBedsSar, 120);
  assert.equal(result.grossTotalSar, 1220);
  assert.equal(result.netTotalSar, 1220);
  assert.equal(result.receivedSar, 1000);
  assert.equal(result.broughtForwardSar, 50);
  assert.equal(result.balanceDueSar, 270);
});

test('computeFinancialLedger calculates row balances and grand totals', () => {
  const ledger = computeFinancialLedger(sampleBookings, sampleTrip);
  assert.equal(ledger.rows.length, 2);
  assert.equal(ledger.totals.seats, 6); // 2+1 extra + 3
  assert.equal(ledger.totals.gross, 1220 + 1200);
  assert.equal(ledger.totals.rcvd, 1000);
  assert.equal(ledger.totals.bf, 50);
  assert.equal(ledger.totals.bal, 270 + 1200);
});

test('isValidTenDigitIqama verifies 10-digit Iqama rules', () => {
  assert.equal(isValidTenDigitIqama('2418930412').valid, true);
  assert.equal(isValidTenDigitIqama('1098765432').valid, true);
  assert.equal(isValidTenDigitIqama('3098765432').valid, false);
  assert.equal(isValidTenDigitIqama('N9482710').valid, false);
});

test('detectDuplicateBookings flags same mobile or Iqama across active bookings on same trip', () => {
  const dupBooking: Booking = {
    ...sampleBookings[1],
    id: 'b3',
    bookingRef: 'AA-24D-999',
    mobile: '+966 50 415 0373',
    passengers: [
      { id: 'px', fullName: 'Test Guest', gender: 'Male', idOrIqama: '2999999999', seatNumber: '09A' },
    ],
  };
  const dups = detectDuplicateBookings(dupBooking, sampleBookings);
  assert.deepEqual(dups, ['AA-24D-101']);
});

test('buildGoogleSheetsTsv formats clean tab-separated paste output', () => {
  const tsv = buildGoogleSheetsTsv(
    ['No.', 'Name', 'Bal'],
    [[1, 'Brother\tAbdullah\nAl-Hakeem', 270]]
  );
  assert.equal(tsv, 'No.\tName\tBal\n1\tBrother Abdullah Al-Hakeem\t270');
});

test('suggestRoomsFromBookings derives room lines from active manifest', () => {
  const lines = suggestRoomsFromBookings(sampleBookings, sampleTrip);
  assert.equal(lines.length, 2);
  assert.equal(lines[0].bedCapacity, 'Double');
  assert.equal(lines[0].quantity, 1);
  assert.equal(lines[1].bedCapacity, 'Triple');
  assert.equal(lines[1].quantity, 1);
});

test('formatHotelWhatsappMessage produces required template', () => {
  const msg = formatHotelWhatsappMessage(
    {
      requestDateLabel: 'Thursday 12/24',
      groupName: 'Makkah & Madeenah Royal Ziyarah (24th Dec)',
      lines: [
        { id: '1', quantity: 3, roomClass: 'Standard room', bedCapacity: 'Double' },
        { id: '2', quantity: 2, roomClass: 'Standard room', bedCapacity: 'Triple' },
      ],
    },
    'Moulavi Mafhoom',
    '+966 50 415 0373'
  );
  assert.match(msg, /Total: 5 Rooms/);
  assert.match(msg, /3x Double \(Standard room\)/);
  assert.match(msg, /Moulavi Mafhoom/);
});

test('swapBookingSeat swaps occupied seats cleanly without duplicates', () => {
  const updated = swapBookingSeat(sampleBookings, 'b2', 'p3', '01A');
  const b1Seats = updated.find((b) => b.id === 'b1')?.passengers.map((p) => p.seatNumber);
  const b2Seats = updated.find((b) => b.id === 'b2')?.passengers.map((p) => p.seatNumber);
  assert.deepEqual(b1Seats, ['06A', '01B']);
  assert.deepEqual(b2Seats, ['01A', '06B', '06C']);
});

test('parseCsvToBookings parses quoted CSV rows cleanly', () => {
  const csv = `Name,Mobile,Seats,Special Request\n"Al-Mansoor Family",0509988776,"03A 03B","Window please"`;
  const parsed = parseCsvToBookings(csv, 'trip-dec-24');
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].familyHeadName, 'Al-Mansoor Family');
  assert.equal(parsed[0].passengers.length, 2);
  assert.equal(parsed[0].passengers[1].seatNumber, '03B');
});

test('formatWhatsappPhone normalizes Saudi local numbers', () => {
  assert.equal(formatWhatsappPhone('0504150373'), '966504150373');
  assert.equal(formatWhatsappPhone('+966 50 415 0373'), '966504150373');
});

test('calculateQiblaBearing returns accurate Kaaba bearings for Riyadh and Colombo', () => {
  const riyadh = calculateQiblaBearing(24.7136, 46.6753);
  const colombo = calculateQiblaBearing(6.9271, 79.8612);
  assert.ok(riyadh >= 240 && riyadh <= 250, `Expected Riyadh ~244, got ${riyadh}`);
  assert.ok(colombo >= 290 && colombo <= 300, `Expected Colombo ~295, got ${colombo}`);
});

test('getNextPrayerCountdown identifies next Salah and wraps past Isha', () => {
  const schedule = [
    { name: 'Fajr', timeStr: '05:38 AM' },
    { name: 'Dhuhr', timeStr: '12:18 PM' },
    { name: 'Isha', timeStr: '07:19 PM' },
  ];
  const midday = getNextPrayerCountdown(12 * 60, schedule);
  assert.equal(midday.nextName, 'Dhuhr');
  assert.equal(midday.minutesRemaining, 18);

  const lateNight = getNextPrayerCountdown(23 * 60, schedule);
  assert.equal(lateNight.nextName, 'Fajr');
  assert.equal(lateNight.minutesRemaining, 60 + 5 * 60 + 38);
});
