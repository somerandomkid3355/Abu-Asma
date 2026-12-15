export type Language = 'en' | 'ar' | 'si' | 'ta';
export type ThemeMode = 'light' | 'dark';
export type TabId = 'journeys' | 'dining' | 'tickets' | 'guide' | 'account' | 'dev';
export type DevSubTab = 'manifest' | 'food' | 'hotel' | 'sync';

export type BookingStatus = 'Confirmed' | 'Pending Payment' | 'Slip Uploaded' | 'Cancelled';

export type FlaskContribution = 'None' | 'Plain Tea' | 'Milk Tea' | 'Coffee';

export type TravellerCategory = 'Adult' | 'Child' | 'Infant';
export type TravellerNationality = 'Indian' | 'Sri Lankan' | 'Pakistani' | 'Saudi' | 'Other';
export type VisaType = 'Resident Iqama' | 'Visit Visa' | 'GCC Citizen' | 'Umrah Visa';
export type BedPreference = 'Twin' | 'King' | 'Other';
export type MadhhabPreference = 'General' | 'Hanafi' | "Shafi'i" | 'Maliki' | 'Hanbali';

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
  category?: TravellerCategory;
  nationality?: TravellerNationality;
  visaType?: VisaType;
  seatNumber: string;
  idOrIqama?: string;
}

export interface Booking {
  id: string;
  bookingRef: string;
  tripId: string;
  familyHeadName: string;
  mobile: string;
  emergencyContact?: string;
  roomTierId: string;
  bedPreference?: BedPreference;
  bedPreferenceOther?: string;
  passengers: Passenger[];
  mealQuantities: Record<string, number>;
  flaskContribution: FlaskContribution;
  bringingItems?: string[];
  bringingOther?: string;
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

export interface PilgrimReview {
  id: string;
  name: string;
  origin: string;
  rating: number;
  tripTitle: string;
  comment: string;
  createdAt: string;
}
