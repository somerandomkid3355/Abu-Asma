import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_REVIEWS,
  RESTAURANTS_DATA,
  ZIYARAH_LANDMARKS,
} from '../data/islamicData';
import {
  GUIDE_FAQS,
  IHRAM_ALLOWED,
  IHRAM_PROHIBITED,
  INITIAL_BOOKINGS,
  INITIAL_HOTEL_REQUEST,
  INITIAL_SEAT_REQUESTS,
  INITIAL_SETTINGS,
  INITIAL_TRIPS,
  OFFICIAL_GUIDELINES,
  UMRAH_STEPS,
} from '../data/seedData';
import { TRANSLATIONS } from '../data/translations';
import type {
  AppSettings,
  Booking,
  BookingStatus,
  CustomTile,
  DevSubTab,
  EditableLocationData,
  EditableQRData,
  FaqItem,
  GuideSubTab,
  HotelRequestState,
  Language,
  PilgrimReview,
  RestaurantSpot,
  SeatChangeRequestItem,
  TabId,
  ThemeMode,
  Trip,
  UmrahStepItem,
  ZiyarahLandmark,
} from '../types/app';
import { swapBookingSeat } from '../utils/calculations';

const STORAGE_KEYS = {
  lang: 'abuasma_lang_v1',
  theme: 'abuasma_theme_v1',
  devUnlocked: 'abuasma_dev_unlocked_v1',
  editableTexts: 'abuasma_editable_texts_v1',
  editableImages: 'abuasma_editable_images_v1',
  editableLocations: 'abuasma_editable_locations_v1',
  editableQRs: 'abuasma_editable_qrs_v1',
  customTiles: 'abuasma_custom_tiles_v1',
  reviews: 'abuasma_reviews_v1',
  trips: 'abuasma_trips_v2',
  bookings: 'abuasma_bookings_v2',
  seatRequests: 'abuasma_seat_requests_v2',
  hotelRequest: 'abuasma_hotel_request_v1',
  settings: 'abuasma_settings_v2',
  guidelines: 'abuasma_guidelines_v1',
  umrahSteps: 'abuasma_umrah_steps_v1',
  ihramProhibited: 'abuasma_ihram_proh_v1',
  ihramAllowed: 'abuasma_ihram_allow_v1',
  faqs: 'abuasma_faqs_v1',
  landmarks: 'abuasma_landmarks_v1',
  restaurants: 'abuasma_restaurants_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

function reorderItem<T>(list: T[], index: number, direction: 'up' | 'down'): T[] {
  const target = direction === 'up' ? index - 1 : index + 1;
  if (target < 0 || target >= list.length) return list;
  const copy = [...list];
  const [moved] = copy.splice(index, 1);
  copy.splice(target, 0, moved);
  return copy;
}

interface AppContextValue {
  lang: Language;
  setLang: (l: Language) => void;
  cycleLang: () => void;
  t: (typeof TRANSLATIONS)['en'];

  theme: ThemeMode;
  setTheme: (m: ThemeMode) => void;
  toggleTheme: () => void;

  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  guideSubTab: GuideSubTab;
  setGuideSubTab: (sub: GuideSubTab) => void;
  devSubTab: DevSubTab;
  setDevSubTab: (sub: DevSubTab) => void;

  devUnlocked: boolean;
  unlockDev: (password: string) => boolean;
  lockDev: () => void;
  logoTapCount: number;
  registerLogoTap: () => void;

  editableTexts: Record<string, string>;
  getText: (key: string, fallback: string) => string;
  setEditableText: (key: string, value: string) => void;

  editableImages: Record<string, string>;
  getImage: (key: string, fallback: string) => string;
  setEditableImage: (key: string, value: string | null) => void;

  editableLocations: Record<string, EditableLocationData>;
  getLocation: (key: string, fallback: EditableLocationData) => EditableLocationData;
  setEditableLocation: (key: string, value: EditableLocationData) => void;

  editableQRs: Record<string, EditableQRData>;
  getQR: (key: string, fallbackPayload: string) => EditableQRData;
  setEditableQR: (key: string, value: EditableQRData | null) => void;

  customTiles: Record<string, CustomTile[]>;
  getCustomTiles: (sectionId: string) => CustomTile[];
  addCustomTile: (sectionId: string, tile: Omit<CustomTile, 'id'>) => void;
  updateCustomTile: (sectionId: string, tile: CustomTile) => void;
  deleteCustomTile: (sectionId: string, tileId: string) => void;

  reviews: PilgrimReview[];
  addReview: (review: Omit<PilgrimReview, 'id' | 'createdAt'>) => void;

  ibrahimOpen: boolean;
  setIbrahimOpen: (open: boolean) => void;

  trips: Trip[];
  addTrip: (trip: Trip) => void;
  updateTripField: (tripId: string, patch: Partial<Trip>) => void;
  deleteTrip: (tripId: string) => void;
  moveTrip: (index: number, direction: 'up' | 'down') => void;
  toggleReservedSeat: (tripId: string, seatId: string) => void;

  bookings: Booking[];
  addBooking: (booking: Booking) => void;
  updateBooking: (bookingId: string, patch: Partial<Booking>) => void;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  deleteBooking: (bookingId: string) => void;
  swapSeat: (bookingId: string, passengerId: string, newSeat: string) => void;
  importBookings: (newBookings: Booking[]) => void;

  seatRequests: SeatChangeRequestItem[];
  addOrUpdateSeatRequest: (booking: Booking, note: string) => void;
  markSeatRequestDone: (requestId: string) => void;
  deleteSeatRequest: (requestId: string) => void;

  guidelines: string[];
  addGuideline: (text: string) => void;
  updateGuideline: (idx: number, text: string) => void;
  deleteGuideline: (idx: number) => void;
  moveGuideline: (idx: number, direction: 'up' | 'down') => void;

  umrahSteps: UmrahStepItem[];
  addUmrahStep: (step: Omit<UmrahStepItem, 'id' | 'step'>) => void;
  deleteUmrahStep: (id: string) => void;
  moveUmrahStep: (idx: number, direction: 'up' | 'down') => void;

  ihramProhibited: string[];
  ihramAllowed: string[];
  addIhramRule: (kind: 'prohibited' | 'allowed', rule: string) => void;
  deleteIhramRule: (kind: 'prohibited' | 'allowed', idx: number) => void;

  faqs: FaqItem[];
  addFaq: (q: string, a: string) => void;
  deleteFaq: (id: string) => void;
  moveFaq: (idx: number, direction: 'up' | 'down') => void;

  landmarks: ZiyarahLandmark[];
  addLandmark: (site: Omit<ZiyarahLandmark, 'id'>) => void;
  deleteLandmark: (id: string) => void;

  restaurants: RestaurantSpot[];
  addRestaurant: (spot: Omit<RestaurantSpot, 'id'>) => void;
  deleteRestaurant: (id: string) => void;

  hotelRequest: HotelRequestState;
  setHotelRequest: React.Dispatch<React.SetStateAction<HotelRequestState>>;

  settings: AppSettings;
  updateSettings: (patch: Partial<AppSettings>) => void;

  bookingModalTripId: string | null;
  openBookingModal: (tripId: string) => void;
  closeBookingModal: () => void;

  showInstallModal: boolean;
  setShowInstallModal: (v: boolean) => void;

  toastMessage: string | null;
  showToast: (msg: string) => void;

  exportFullBackupJson: () => string;
  importFullBackupJson: (jsonStr: string) => boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() =>
    readStorage<Language>(STORAGE_KEYS.lang, 'en')
  );
  const [theme, setThemeState] = useState<ThemeMode>(() =>
    readStorage<ThemeMode>(STORAGE_KEYS.theme, 'light')
  );
  const [activeTab, setActiveTab] = useState<TabId>('journeys');
  const [guideSubTab, setGuideSubTab] = useState<GuideSubTab>('steps');
  const [devSubTab, setDevSubTab] = useState<DevSubTab>('verification');

  const [devUnlocked, setDevUnlocked] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.devUnlocked) === 'true';
    } catch {
      return false;
    }
  });
  const [logoTapCount, setLogoTapCount] = useState(0);

  const [editableTexts, setEditableTexts] = useState<Record<string, string>>(() =>
    readStorage<Record<string, string>>(STORAGE_KEYS.editableTexts, {})
  );
  const [editableImages, setEditableImages] = useState<Record<string, string>>(() =>
    readStorage<Record<string, string>>(STORAGE_KEYS.editableImages, {})
  );
  const [editableLocations, setEditableLocations] = useState<Record<string, EditableLocationData>>(() =>
    readStorage<Record<string, EditableLocationData>>(STORAGE_KEYS.editableLocations, {})
  );
  const [editableQRs, setEditableQRs] = useState<Record<string, EditableQRData>>(() =>
    readStorage<Record<string, EditableQRData>>(STORAGE_KEYS.editableQRs, {})
  );
  const [customTiles, setCustomTiles] = useState<Record<string, CustomTile[]>>(() =>
    readStorage<Record<string, CustomTile[]>>(STORAGE_KEYS.customTiles, {})
  );
  const [reviews, setReviews] = useState<PilgrimReview[]>(() =>
    readStorage<PilgrimReview[]>(STORAGE_KEYS.reviews, INITIAL_REVIEWS)
  );

  const [trips, setTrips] = useState<Trip[]>(() =>
    readStorage<Trip[]>(STORAGE_KEYS.trips, INITIAL_TRIPS)
  );
  const [bookings, setBookings] = useState<Booking[]>(() =>
    readStorage<Booking[]>(STORAGE_KEYS.bookings, INITIAL_BOOKINGS)
  );
  const [seatRequests, setSeatRequests] = useState<SeatChangeRequestItem[]>(() =>
    readStorage<SeatChangeRequestItem[]>(STORAGE_KEYS.seatRequests, INITIAL_SEAT_REQUESTS)
  );
  const [guidelines, setGuidelines] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.guidelines, OFFICIAL_GUIDELINES)
  );
  const [umrahSteps, setUmrahSteps] = useState<UmrahStepItem[]>(() =>
    readStorage<UmrahStepItem[]>(STORAGE_KEYS.umrahSteps, UMRAH_STEPS)
  );
  const [ihramProhibited, setIhramProhibited] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.ihramProhibited, IHRAM_PROHIBITED)
  );
  const [ihramAllowed, setIhramAllowed] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.ihramAllowed, IHRAM_ALLOWED)
  );
  const [faqs, setFaqs] = useState<FaqItem[]>(() =>
    readStorage<FaqItem[]>(STORAGE_KEYS.faqs, GUIDE_FAQS)
  );
  const [landmarks, setLandmarks] = useState<ZiyarahLandmark[]>(() =>
    readStorage<ZiyarahLandmark[]>(STORAGE_KEYS.landmarks, ZIYARAH_LANDMARKS)
  );
  const [restaurants, setRestaurants] = useState<RestaurantSpot[]>(() =>
    readStorage<RestaurantSpot[]>(STORAGE_KEYS.restaurants, RESTAURANTS_DATA)
  );

  const [hotelRequest, setHotelRequest] = useState<HotelRequestState>(() =>
    readStorage<HotelRequestState>(STORAGE_KEYS.hotelRequest, INITIAL_HOTEL_REQUEST)
  );
  const [settings, setSettings] = useState<AppSettings>(() =>
    readStorage<AppSettings>(STORAGE_KEYS.settings, INITIAL_SETTINGS)
  );

  const [bookingModalTripId, setBookingModalTripId] = useState<string | null>(null);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [ibrahimOpen, setIbrahimOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;
    saveStorage(STORAGE_KEYS.lang, lang);
  }, [lang, t.dir]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    saveStorage(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.devUnlocked, devUnlocked ? 'true' : 'false');
    } catch {
      // ignore
    }
  }, [devUnlocked]);

  useEffect(() => saveStorage(STORAGE_KEYS.editableTexts, editableTexts), [editableTexts]);
  useEffect(() => saveStorage(STORAGE_KEYS.editableImages, editableImages), [editableImages]);
  useEffect(() => saveStorage(STORAGE_KEYS.editableLocations, editableLocations), [editableLocations]);
  useEffect(() => saveStorage(STORAGE_KEYS.editableQRs, editableQRs), [editableQRs]);
  useEffect(() => saveStorage(STORAGE_KEYS.customTiles, customTiles), [customTiles]);
  useEffect(() => saveStorage(STORAGE_KEYS.reviews, reviews), [reviews]);
  useEffect(() => saveStorage(STORAGE_KEYS.trips, trips), [trips]);
  useEffect(() => saveStorage(STORAGE_KEYS.bookings, bookings), [bookings]);
  useEffect(() => saveStorage(STORAGE_KEYS.seatRequests, seatRequests), [seatRequests]);
  useEffect(() => saveStorage(STORAGE_KEYS.guidelines, guidelines), [guidelines]);
  useEffect(() => saveStorage(STORAGE_KEYS.umrahSteps, umrahSteps), [umrahSteps]);
  useEffect(() => saveStorage(STORAGE_KEYS.ihramProhibited, ihramProhibited), [ihramProhibited]);
  useEffect(() => saveStorage(STORAGE_KEYS.ihramAllowed, ihramAllowed), [ihramAllowed]);
  useEffect(() => saveStorage(STORAGE_KEYS.faqs, faqs), [faqs]);
  useEffect(() => saveStorage(STORAGE_KEYS.landmarks, landmarks), [landmarks]);
  useEffect(() => saveStorage(STORAGE_KEYS.restaurants, restaurants), [restaurants]);
  useEffect(() => saveStorage(STORAGE_KEYS.hotelRequest, hotelRequest), [hotelRequest]);
  useEffect(() => saveStorage(STORAGE_KEYS.settings, settings), [settings]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const setLang = (l: Language) => setLangState(l);
  const cycleLang = () => {
    const order: Language[] = ['en', 'ar', 'si', 'ta'];
    setLangState(order[(order.indexOf(lang) + 1) % order.length]);
  };

  const setTheme = (m: ThemeMode) => setThemeState(m);
  const toggleTheme = () => setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));

  const unlockDev = (password: string): boolean => {
    if (password.trim() === settings.devPassword) {
      setDevUnlocked(true);
      setActiveTab('dev');
      showToast('Organiser Studio unlocked');
      return true;
    }
    return false;
  };

  const lockDev = () => {
    setDevUnlocked(false);
    setActiveTab('journeys');
    showToast('Organiser Studio locked');
  };

  const registerLogoTap = () => {
    setLogoTapCount((prev) => {
      const next = prev + 1;
      if (next >= 5) {
        setActiveTab('dev');
        return 0;
      }
      return next;
    });
  };

  const getText = (key: string, fallback: string) =>
    key in editableTexts ? editableTexts[key] : fallback;

  const setEditableText = (key: string, value: string) =>
    setEditableTexts((prev) => ({ ...prev, [key]: value }));

  const getImage = (key: string, fallback: string) => editableImages[key] || fallback;

  const setEditableImage = (key: string, value: string | null) => {
    setEditableImages((prev) => {
      if (!value) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return { ...prev, [key]: value };
    });
  };

  const getLocation = (key: string, fallback: EditableLocationData): EditableLocationData =>
    editableLocations[key] ?? fallback;

  const setEditableLocation = (key: string, value: EditableLocationData) =>
    setEditableLocations((prev) => ({ ...prev, [key]: value }));

  const getQR = (key: string, fallbackPayload: string): EditableQRData =>
    editableQRs[key] ?? { payload: fallbackPayload };

  const setEditableQR = (key: string, value: EditableQRData | null) => {
    setEditableQRs((prev) => {
      if (!value) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return { ...prev, [key]: value };
    });
  };

  const getCustomTiles = (sectionId: string): CustomTile[] => customTiles[sectionId] ?? [];

  const addCustomTile = (sectionId: string, tile: Omit<CustomTile, 'id'>) => {
    const newTile: CustomTile = { ...tile, id: `tile-${Date.now()}` };
    setCustomTiles((prev) => ({
      ...prev,
      [sectionId]: [...(prev[sectionId] ?? []), newTile],
    }));
  };

  const updateCustomTile = (sectionId: string, tile: CustomTile) => {
    setCustomTiles((prev) => ({
      ...prev,
      [sectionId]: (prev[sectionId] ?? []).map((item) => (item.id === tile.id ? tile : item)),
    }));
  };

  const deleteCustomTile = (sectionId: string, tileId: string) => {
    setCustomTiles((prev) => ({
      ...prev,
      [sectionId]: (prev[sectionId] ?? []).filter((item) => item.id !== tileId),
    }));
  };

  const addReview = (review: Omit<PilgrimReview, 'id' | 'createdAt'>) => {
    const entry: PilgrimReview = {
      ...review,
      id: `rev-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setReviews((prev) => [entry, ...prev]);
  };

  const addTrip = (trip: Trip) => {
    setTrips((prev) => [...prev, trip]);
  };

  const updateTripField = (tripId: string, patch: Partial<Trip>) => {
    setTrips((prev) =>
      prev.map((trip) => (trip.id === tripId ? { ...trip, ...patch } : trip))
    );
  };

  const deleteTrip = (tripId: string) => {
    setTrips((prev) => (prev.length <= 1 ? prev : prev.filter((tr) => tr.id !== tripId)));
  };

  const moveTrip = (index: number, direction: 'up' | 'down') => {
    setTrips((prev) => reorderItem(prev, index, direction));
  };

  const toggleReservedSeat = (tripId: string, seatId: string) => {
    setTrips((prev) =>
      prev.map((tr) => {
        if (tr.id !== tripId) return tr;
        const current = tr.reservedSeats ?? [];
        const exists = current.includes(seatId);
        return {
          ...tr,
          reservedSeats: exists ? current.filter((s) => s !== seatId) : [...current, seatId],
        };
      })
    );
  };

  const addOrUpdateSeatRequest = (booking: Booking, note: string) => {
    const trimmed = note.trim();
    if (!trimmed) return;
    setSeatRequests((prev) => {
      const existing = prev.find((r) => r.bookingId === booking.id && r.status === 'Open');
      if (existing) {
        return prev.map((r) =>
          r.id === existing.id
            ? {
                ...r,
                note: trimmed,
                currentSeats: booking.passengers.map((p) => p.seatNumber),
              }
            : r
        );
      }
      const next: SeatChangeRequestItem = {
        id: `sr-${Date.now()}`,
        bookingId: booking.id,
        bookingRef: booking.bookingRef,
        pilgrimName: booking.familyHeadName,
        currentSeats: booking.passengers.map((p) => p.seatNumber),
        note: trimmed,
        status: 'Open',
        createdAt: new Date().toISOString(),
      };
      return [next, ...prev];
    });
  };

  const addBooking = (booking: Booking) => {
    setBookings((prev) => [booking, ...prev]);
    if (booking.seatChangeRequest.trim()) {
      addOrUpdateSeatRequest(booking, booking.seatChangeRequest);
    }
    if (settings.googleAppsScriptWebhookUrl.trim()) {
      fetch(settings.googleAppsScriptWebhookUrl.trim(), {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ event: 'new_booking', booking }),
      }).catch(() => {});
    }
  };

  const updateBooking = (bookingId: string, patch: Partial<Booking>) => {
    setBookings((prev) => prev.map((b) => (b.id === bookingId ? { ...b, ...patch } : b)));
  };

  const updateBookingStatus = (bookingId: string, status: BookingStatus) => {
    updateBooking(bookingId, { status });
  };

  const deleteBooking = (bookingId: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
    setSeatRequests((prev) => prev.filter((r) => r.bookingId !== bookingId));
  };

  const swapSeat = (bookingId: string, passengerId: string, newSeat: string) => {
    setBookings((prev) => {
      const updated = swapBookingSeat(prev, bookingId, passengerId, newSeat);
      const target = updated.find((b) => b.id === bookingId);
      setSeatRequests((reqs) =>
        reqs.map((req) =>
          req.bookingId === bookingId && target
            ? { ...req, currentSeats: target.passengers.map((p) => p.seatNumber) }
            : req
        )
      );
      return updated;
    });
  };

  const importBookings = (newBookings: Booking[]) => {
    setBookings((prev) => [...newBookings, ...prev]);
  };

  const markSeatRequestDone = (requestId: string) => {
    setSeatRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, status: 'Done' } : r))
    );
  };

  const deleteSeatRequest = (requestId: string) => {
    setSeatRequests((prev) => prev.filter((r) => r.id !== requestId));
  };

  // Guidelines CRUD
  const addGuideline = (text: string) => {
    if (!text.trim()) return;
    setGuidelines((prev) => [...prev, text.trim()]);
  };
  const updateGuideline = (idx: number, text: string) => {
    setGuidelines((prev) => prev.map((g, i) => (i === idx ? text : g)));
  };
  const deleteGuideline = (idx: number) => {
    setGuidelines((prev) => prev.filter((_, i) => i !== idx));
  };
  const moveGuideline = (idx: number, direction: 'up' | 'down') => {
    setGuidelines((prev) => reorderItem(prev, idx, direction));
  };

  // Umrah Steps CRUD
  const addUmrahStep = (step: Omit<UmrahStepItem, 'id' | 'step'>) => {
    setUmrahSteps((prev) => [
      ...prev,
      { ...step, id: `step-${Date.now()}`, step: prev.length + 1 },
    ]);
  };
  const deleteUmrahStep = (id: string) => {
    setUmrahSteps((prev) =>
      prev
        .filter((s) => s.id !== id)
        .map((s, idx) => ({ ...s, step: idx + 1 }))
    );
  };
  const moveUmrahStep = (idx: number, direction: 'up' | 'down') => {
    setUmrahSteps((prev) =>
      reorderItem(prev, idx, direction).map((s, i) => ({ ...s, step: i + 1 }))
    );
  };

  // Ihram rules CRUD
  const addIhramRule = (kind: 'prohibited' | 'allowed', rule: string) => {
    if (!rule.trim()) return;
    if (kind === 'prohibited') setIhramProhibited((p) => [...p, rule.trim()]);
    else setIhramAllowed((p) => [...p, rule.trim()]);
  };
  const deleteIhramRule = (kind: 'prohibited' | 'allowed', idx: number) => {
    if (kind === 'prohibited') setIhramProhibited((p) => p.filter((_, i) => i !== idx));
    else setIhramAllowed((p) => p.filter((_, i) => i !== idx));
  };

  // FAQ CRUD
  const addFaq = (q: string, a: string) => {
    if (!q.trim() || !a.trim()) return;
    setFaqs((prev) => [...prev, { id: `faq-${Date.now()}`, q: q.trim(), a: a.trim() }]);
  };
  const deleteFaq = (id: string) => {
    setFaqs((prev) => prev.filter((f) => f.id !== id));
  };
  const moveFaq = (idx: number, direction: 'up' | 'down') => {
    setFaqs((prev) => reorderItem(prev, idx, direction));
  };

  // Ziyarah Landmarks & Halal Restaurants CRUD
  const addLandmark = (site: Omit<ZiyarahLandmark, 'id'>) => {
    setLandmarks((prev) => [...prev, { ...site, id: `ziy-${Date.now()}` }]);
  };
  const deleteLandmark = (id: string) => {
    setLandmarks((prev) => prev.filter((z) => z.id !== id));
  };
  const addRestaurant = (spot: Omit<RestaurantSpot, 'id'>) => {
    setRestaurants((prev) => [...prev, { ...spot, id: `rest-${Date.now()}` }]);
  };
  const deleteRestaurant = (id: string) => {
    setRestaurants((prev) => prev.filter((r) => r.id !== id));
  };

  const updateSettings = (patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const exportFullBackupJson = () => {
    return JSON.stringify(
      {
        version: 3,
        exportedAt: new Date().toISOString(),
        editableTexts,
        editableImages,
        editableLocations,
        editableQRs,
        customTiles,
        reviews,
        trips,
        bookings,
        seatRequests,
        guidelines,
        umrahSteps,
        ihramProhibited,
        ihramAllowed,
        faqs,
        landmarks,
        restaurants,
        hotelRequest,
        settings,
      },
      null,
      2
    );
  };

  const importFullBackupJson = (jsonStr: string): boolean => {
    try {
      const parsed = JSON.parse(jsonStr);
      if (parsed.editableTexts) setEditableTexts(parsed.editableTexts);
      if (parsed.editableImages) setEditableImages(parsed.editableImages);
      if (parsed.editableLocations) setEditableLocations(parsed.editableLocations);
      if (parsed.editableQRs) setEditableQRs(parsed.editableQRs);
      if (parsed.customTiles) setCustomTiles(parsed.customTiles);
      if (Array.isArray(parsed.reviews)) setReviews(parsed.reviews);
      if (Array.isArray(parsed.trips)) setTrips(parsed.trips);
      if (Array.isArray(parsed.bookings)) setBookings(parsed.bookings);
      if (Array.isArray(parsed.seatRequests)) setSeatRequests(parsed.seatRequests);
      if (Array.isArray(parsed.guidelines)) setGuidelines(parsed.guidelines);
      if (Array.isArray(parsed.umrahSteps)) setUmrahSteps(parsed.umrahSteps);
      if (Array.isArray(parsed.ihramProhibited)) setIhramProhibited(parsed.ihramProhibited);
      if (Array.isArray(parsed.ihramAllowed)) setIhramAllowed(parsed.ihramAllowed);
      if (Array.isArray(parsed.faqs)) setFaqs(parsed.faqs);
      if (Array.isArray(parsed.landmarks)) setLandmarks(parsed.landmarks);
      if (Array.isArray(parsed.restaurants)) setRestaurants(parsed.restaurants);
      if (parsed.hotelRequest) setHotelRequest(parsed.hotelRequest);
      if (parsed.settings) setSettings(parsed.settings);
      showToast('Full studio backup restored successfully');
      return true;
    } catch {
      return false;
    }
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        cycleLang,
        t,
        theme,
        setTheme,
        toggleTheme,
        activeTab,
        setActiveTab,
        guideSubTab,
        setGuideSubTab,
        devSubTab,
        setDevSubTab,
        devUnlocked,
        unlockDev,
        lockDev,
        logoTapCount,
        registerLogoTap,
        editableTexts,
        getText,
        setEditableText,
        editableImages,
        getImage,
        setEditableImage,
        editableLocations,
        getLocation,
        setEditableLocation,
        editableQRs,
        getQR,
        setEditableQR,
        customTiles,
        getCustomTiles,
        addCustomTile,
        updateCustomTile,
        deleteCustomTile,
        reviews,
        addReview,
        ibrahimOpen,
        setIbrahimOpen,
        trips,
        addTrip,
        updateTripField,
        deleteTrip,
        moveTrip,
        toggleReservedSeat,
        bookings,
        addBooking,
        updateBooking,
        updateBookingStatus,
        deleteBooking,
        swapSeat,
        importBookings,
        seatRequests,
        addOrUpdateSeatRequest,
        markSeatRequestDone,
        deleteSeatRequest,
        guidelines,
        addGuideline,
        updateGuideline,
        deleteGuideline,
        moveGuideline,
        umrahSteps,
        addUmrahStep,
        deleteUmrahStep,
        moveUmrahStep,
        ihramProhibited,
        ihramAllowed,
        addIhramRule,
        deleteIhramRule,
        faqs,
        addFaq,
        deleteFaq,
        moveFaq,
        landmarks,
        addLandmark,
        deleteLandmark,
        restaurants,
        addRestaurant,
        deleteRestaurant,
        hotelRequest,
        setHotelRequest,
        settings,
        updateSettings,
        bookingModalTripId,
        openBookingModal: (id) => setBookingModalTripId(id),
        closeBookingModal: () => setBookingModalTripId(null),
        showInstallModal,
        setShowInstallModal,
        toastMessage,
        showToast,
        exportFullBackupJson,
        importFullBackupJson,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
