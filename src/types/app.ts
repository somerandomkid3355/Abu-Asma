export type Language = 'en' | 'ar' | 'si' | 'ta';
export type ThemeMode = 'light' | 'dark';
export type TabId = 'journeys' | 'tickets' | 'guide' | 'account' | 'dev';
export type DevSubTab = 'manifest' | 'food' | 'hotel' | 'sync';

export type BookingStatus = 'Confirmed' | 'Pending Payment' | 'Slip Uploaded' | 'Cancelled';

export type FlaskContribution = 'None' | 'Plain Tea' | 'Milk Tea' | 'Coffee';

export interface RoomTier {
  id: string;
  name: string;
  capacityLabel: string;
  bedCount: number;
  pricePerPerson: number;
}

export interface Trip {
  id: string;
  title: string;
  subtitle: string;
  dateLabel: string;
  departureTime: string;
  returnTime: string;
  coachType: string;
  makkahHotel: string;
  madinahHotel: string;
  startingPrice: number;
  isHero?: boolean;
  imageUrl: string;
  secondaryImageUrl?: string;
  roomTiers: RoomTier[];
  enabledMealIds: string[];
}

export interface MealItem {
  id: string;
  dayLabel: string;
  city: 'Makkah' | 'Madeenah';
  name: string;
  shortLabel: string;
  price: number;
}

export interface Passenger {
  id: string;
  fullName: string;
  gender: 'Male' | 'Female' | 'Child';
  seatNumber: string;
  idOrIqama?: string;
}

export interface Booking {
  id: string;
  bookingRef: string;
  tripId: string;
  familyHeadName: string;
  mobile: string;
  roomTierId: string;
  passengers: Passenger[];
  mealQuantities: Record<string, number>;
  flaskContribution: FlaskContribution;
  specialRequest: string;
  seatChangeRequest: string;
  status: BookingStatus;
  paymentSlipName?: string;
  organiserReply?: string;
  createdAt: string;
}

export interface SeatChangeRequestItem {
  id: string;
  bookingId: string;
  bookingRef: string;
  pilgrimName: string;
  currentSeats: string[];
  note: string;
  status: 'Open' | 'Done';
  createdAt: string;
}

export type RoomClass = 'Standard room' | 'Executive Suite' | 'Royal Suite';
export type BedCapacity = 'Single' | 'Double' | 'Triple' | 'Quadruple' | 'Quintuple' | 'Sextuple';

export interface HotelRoomLine {
  id: string;
  quantity: number;
  roomClass: RoomClass;
  bedCapacity: BedCapacity;
}

export interface HotelRequestState {
  hotelName: string;
  hotelWhatsapp: string;
  requestDateLabel: string;
  groupName: string;
  lines: HotelRoomLine[];
  customMessageOverride: string | null;
}

export interface GoogleFormEntryIds {
  familyName: string;
  mobile: string;
  tripTitle: string;
  passengers: string;
  seats: string;
  roomTier: string;
  meals: string;
  totalSar: string;
  specialRequest: string;
}

export interface AppSettings {
  organiserName: string;
  organiserWhatsapp: string;
  bankAccountName: string;
  bankName: string;
  bankIban: string;
  googleFormActionUrl: string;
  googleFormEntries: GoogleFormEntryIds;
  googleSheetCsvUrl: string;
  devPassword: string;
}

export interface CoachSeatSpec {
  id: string;
  row: number;
  col: 'A' | 'B' | 'C' | 'D' | 'E';
  section: 'front' | 'rear' | 'backrow';
}
