import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_REVIEWS } from '../data/islamicData';
import {
  INITIAL_BOOKINGS,
  INITIAL_HOTEL_REQUEST,
  INITIAL_SEAT_REQUESTS,
  INITIAL_SETTINGS,
  INITIAL_TRIPS,
  OFFICIAL_MEALS,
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
  HotelRequestState,
  Language,
  MealItem,
  PilgrimReview,
  SeatChangeRequestItem,
  TabId,
  ThemeMode,
  Trip,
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
  trips: 'abuasma_trips_v1',
  bookings: 'abuasma_bookings_v1',
  seatRequests: 'abuasma_seat_requests_v1',
  hotelRequest: 'abuasma_hotel_request_v1',
  settings: 'abuasma_settings_v1',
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

  murshidOpen: boolean;
  setMurshidOpen: (open: boolean) => void;

  trips: Trip[];
  meals: MealItem[];
  toggleTripMeal: (tripId: string, mealId: string) => void;
  updateTripField: (tripId: string, patch: Partial<Trip>) => void;

  bookings: Booking[];
  addBooking: (booking: Booking) => void;
  updateBooking: (bookingId: string, patch: Partial<Booking>) => void;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  swapSeat: (bookingId: string, passengerId: string, newSeat: string) => void;
  importBookings: (newBookings: Booking[]) => void;

  seatRequests: SeatChangeRequestItem[];
  addOrUpdateSeatRequest: (booking: Booking, note: string) => void;
  markSeatRequestDone: (requestId: string) => void;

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
  const [devSubTab, setDevSubTab] = useState<DevSubTab>('manifest');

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
  const [hotelRequest, setHotelRequest] = useState<HotelRequestState>(() =>
    readStorage<HotelRequestState>(STORAGE_KEYS.hotelRequest, INITIAL_HOTEL_REQUEST)
  );
  const [settings, setSettings] = useState<AppSettings>(() =>
    readStorage<AppSettings>(STORAGE_KEYS.settings, INITIAL_SETTINGS)
  );

  const [bookingModalTripId, setBookingModalTripId] = useState<string | null>(null);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [murshidOpen, setMurshidOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    } catch {
      // ignore storage quota errors
    }
  }, [lang, t.dir]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(theme));
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.devUnlocked, devUnlocked ? 'true' : 'false');
    } catch {
      // ignore
    }
  }, [devUnlocked]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.editableTexts, JSON.stringify(editableTexts));
    } catch {
      // ignore
    }
  }, [editableTexts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.editableImages, JSON.stringify(editableImages));
    } catch {
      // ignore
    }
  }, [editableImages]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.editableLocations, JSON.stringify(editableLocations));
    } catch {
      // ignore
    }
  }, [editableLocations]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.editableQRs, JSON.stringify(editableQRs));
    } catch {
      // ignore
    }
  }, [editableQRs]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.customTiles, JSON.stringify(customTiles));
    } catch {
      // ignore
    }
  }, [customTiles]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
    } catch {
      // ignore
    }
  }, [reviews]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.trips, JSON.stringify(trips));
    } catch {
      // ignore
    }
  }, [trips]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings));
    } catch {
      // ignore
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.seatRequests, JSON.stringify(seatRequests));
    } catch {
      // ignore
    }
  }, [seatRequests]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.hotelRequest, JSON.stringify(hotelRequest));
    } catch {
      // ignore
    }
  }, [hotelRequest]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    } catch {
      // ignore
    }
  }, [settings]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const setLang = (l: Language) => setLangState(l);

  const cycleLang = () => {
    const order: Language[] = ['en', 'ar', 'si', 'ta'];
    const next = order[(order.indexOf(lang) + 1) % order.length];
    setLangState(next);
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

  const getText = (key: string, fallback: string) => {
    return key in editableTexts ? editableTexts[key] : fallback;
  };

  const setEditableText = (key: string, value: string) => {
    setEditableTexts((prev) => ({ ...prev, [key]: value }));
  };

  const getImage = (key: string, fallback: string) => {
    return editableImages[key] || fallback;
  };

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

  const getLocation = (key: string, fallback: EditableLocationData): EditableLocationData => {
    return editableLocations[key] ?? fallback;
  };

  const setEditableLocation = (key: string, value: EditableLocationData) => {
    setEditableLocations((prev) => ({ ...prev, [key]: value }));
  };

  const getQR = (key: string, fallbackPayload: string): EditableQRData => {
    return editableQRs[key] ?? { payload: fallbackPayload };
  };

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

  const getCustomTiles = (sectionId: string): CustomTile[] => {
    return customTiles[sectionId] ?? [];
  };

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

  const toggleTripMeal = (tripId: string, mealId: string) => {
    setTrips((prev) =>
      prev.map((trip) => {
        if (trip.id !== tripId) return trip;
        const exists = trip.enabledMealIds.includes(mealId);
        return {
          ...trip,
          enabledMealIds: exists
            ? trip.enabledMealIds.filter((id) => id !== mealId)
            : [...trip.enabledMealIds, mealId],
        };
      })
    );
  };

  const updateTripField = (tripId: string, patch: Partial<Trip>) => {
    setTrips((prev) =>
      prev.map((trip) => (trip.id === tripId ? { ...trip, ...patch } : trip))
    );
  };

  const addBooking = (booking: Booking) => {
    setBookings((prev) => [booking, ...prev]);
    if (booking.seatChangeRequest.trim()) {
      addOrUpdateSeatRequest(booking, booking.seatChangeRequest);
    }
  };

  const updateBooking = (bookingId: string, patch: Partial<Booking>) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, ...patch } : b))
    );
  };

  const updateBookingStatus = (bookingId: string, status: BookingStatus) => {
    updateBooking(bookingId, { status });
  };

  const swapSeat = (bookingId: string, passengerId: string, newSeat: string) => {
    setBookings((prev) => swapBookingSeat(prev, bookingId, passengerId, newSeat));
    setSeatRequests((prev) =>
      prev.map((req) => {
        if (req.bookingId !== bookingId) return req;
        const target = swapBookingSeat(bookings, bookingId, passengerId, newSeat).find(
          (b) => b.id === bookingId
        );
        return {
          ...req,
          currentSeats: target ? target.passengers.map((p) => p.seatNumber) : req.currentSeats,
        };
      })
    );
  };

  const importBookings = (newBookings: Booking[]) => {
    setBookings((prev) => [...newBookings, ...prev]);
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

  const markSeatRequestDone = (requestId: string) => {
    setSeatRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, status: 'Done' } : r))
    );
  };

  const updateSettings = (patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const exportFullBackupJson = () => {
    return JSON.stringify(
      {
        version: 2,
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
        murshidOpen,
        setMurshidOpen,
        trips,
        meals: OFFICIAL_MEALS,
        toggleTripMeal,
        updateTripField,
        bookings,
        addBooking,
        updateBooking,
        updateBookingStatus,
        swapSeat,
        importBookings,
        seatRequests,
        addOrUpdateSeatRequest,
        markSeatRequestDone,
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
