export type Language = 'en' | 'ar' | 'si' | 'ta';
export type ThemeMode = 'light' | 'dark';
export type TabId = 'journeys' | 'tickets' | 'guide' | 'account' | 'dev';
export type DevSubTab = 'verification' | 'ledger' | 'bus' | 'requests' | 'hotel' | 'trips';
export type GuideSubTab =
  | 'steps'
  | 'ihram'
  | 'ibrahim'
  | 'quran'
  | 'qibla'
  | 'dhikr'
  | 'ziyarah'
  | 'quiz';

export type BookingStatus = 'Confirmed' | 'Pending Payment' | 'Slip Uploaded' | 'Cancelled';
export type VerificationStatus = 'Pending Review' | 'Approved' | 'Needs Correction' | 'Rejected';

export type FlaskContribution = 'None' | 'Plain Tea' | 'Milk Tea' | 'Coffee';

export type GroupType =
  | 'Bachelor / Solo'
  | 'Couple'
  | 'Family of 3'
  | 'Family of 4 or more';
export type TravellerCategory = 'Adult' | 'Child (2–16)' | 'Infant (<2)';
export type TravellerNationality = 'Indian' | 'Sri Lankan' | 'Saudi' | 'Other';
export type IdDocType = 'Iqama Holder' | 'Passport + Visa';
export type PreferredLanguage = 'English' | 'Tamil' | 'Sinhala' | 'Arabic';
export type BedPreference = 'Twin' | 'King' | 'Other';
export type PaymentMethod = 'Pay on the Bus' | 'SNB Bank Transfer';
export type LedgerPaymentStatus = 'Paid' | 'Partial Balance' | 'Pending';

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
  reservedSeats?: string[];
}

export interface Passenger {
  id: string;
  fullName: string;
  gender: 'Male' | 'Female' | 'Child';
  category?: TravellerCategory;
  preferredLanguage?: PreferredLanguage;
  nationality?: TravellerNationality;
  idDocType?: IdDocType;
  idOrIqama?: string;
  idPhotoDataUrl?: string;
  idPhotoName?: string;
  seatNumber: string;
}

export interface Booking {
  id: string;
  bookingRef: string;
  tripId: string;
  groupType?: GroupType;
  familyHeadName: string;
  mobile: string;
  emergencyContactName?: string;
  emergencyContact?: string;
  roomTierId: string;
  bedPreference?: BedPreference;
  bedPreferenceOther?: string;
  customRoomRequest?: string;
  passengers: Passenger[];
  wheelchairNeeded?: boolean;
  notReturningToRiyadh?: boolean;
  extraEmptySeats?: number;
  extraSeatNumbers?: string[];
  extraBeds?: number;
  flaskContribution: FlaskContribution;
  bringingItems?: string[];
  bringingOther?: string;
  specialRequest: string;
  seatChangeRequest: string;
  paymentMethod?: PaymentMethod;
  status: BookingStatus;
  verificationStatus?: VerificationStatus;
  verificationChecked?: boolean;
  paymentSlipName?: string;
  paymentSlipDataUrl?: string;
  organiserReply?: string;
  // Financial ledger overrides
  perSeatRateOverride?: number;
  netTotalOverride?: number;
  amountReceived?: number;
  broughtForward?: number;
  roomNotes?: string;
  ledgerStatus?: LedgerPaymentStatus;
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
  refreshments: string;
  totalSar: string;
  specialRequest: string;
}

export interface AppSettings {
  organiserName: string;
  organiserWhatsapp: string;
  bankAccountName: string;
  bankName: string;
  bankIban: string;
  googleFormUrl: string;
  googleFormActionUrl: string;
  googleFormEntries: GoogleFormEntryIds;
  googleSheetEditUrl: string;
  googleSheetCsvUrl: string;
  googleAppsScriptWebhookUrl: string;
  devPassword: string;
}

export interface CoachSeatSpec {
  id: string;
  row: number;
  col: 'A' | 'B' | 'C' | 'D' | 'E';
  section: 'front' | 'rear' | 'backrow';
}

export interface EditableLocationData {
  name: string;
  note: string;
  mapsUrl: string;
}

export interface EditableQRData {
  payload: string;
  customImageUrl?: string;
}

export interface CustomTile {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  linkUrl?: string;
  linkLabel?: string;
  imageUrl?: string;
}

export interface RestaurantSpot {
  id: string;
  city: 'Makkah' | 'Madinah' | 'Riyadh';
  area: string;
  name: string;
  cuisines: string[];
  dishes: string;
  distanceToHaram: string;
  priceRangeSar: string;
  halalFamilyNote: string;
  imageUrl: string;
  mapsUrl: string;
}

export interface ZiyarahLandmark {
  id: string;
  city: 'Makkah' | 'Madinah';
  name: string;
  arabicName: string;
  story: string;
  sunnahEtiquette: string;
  rewardNote?: string;
  imageUrl: string;
  mapsUrl: string;
}

export interface UmrahStepItem {
  id: string;
  step: number;
  title: string;
  arabicTitle: string;
  summary: string;
  duaArabic: string;
  duaTranslit: string;
}

export interface FaqItem {
  id: string;
  q: string;
  a: string;
}

export interface PilgrimReview {
  id: string;
  name: string;
  origin: string;
  rating: number;
  tripTitle: string;
  comment: string;
  createdAt: string;
}

export interface QuizQuestion {
  id: string;
  number: number;
  category: 'Madinah Al-Munawwarah' | "Qur'an, Prophets & History";
  question: {
    en: string;
    ta: string;
    si: string;
  };
  options: {
    en: string[];
    ta: string[];
    si: string[];
  };
  correctIndex: number;
  explanation: {
    en: string;
    ta: string;
    si: string;
  };
}
