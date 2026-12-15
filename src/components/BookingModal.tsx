import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bus,
  CheckCircle2,
  Coffee,
  Minus,
  Plus,
  Trash2,
  UserPlus,
  Utensils,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type {
  BedPreference,
  Booking,
  FlaskContribution,
  Passenger,
  TravellerCategory,
  TravellerNationality,
  VisaType,
} from '../types/app';
import { calculateMealTotal, generateBookingRef } from '../utils/calculations';
import { CoachSeatMap } from './CoachSeatMap';

interface DraftPassenger {
  id: string;
  fullName: string;
  gender: 'Male' | 'Female' | 'Child';
  category: TravellerCategory;
  nationality: TravellerNationality;
  visaType: VisaType;
  idOrIqama: string;
}

const NATIONALITIES: TravellerNationality[] = ['Indian', 'Sri Lankan', 'Pakistani', 'Saudi', 'Other'];
const CATEGORIES: TravellerCategory[] = ['Adult', 'Child', 'Infant'];
const VISA_TYPES: VisaType[] = ['Resident Iqama', 'Visit Visa', 'GCC Citizen', 'Umrah Visa'];
const BED_PREFS: BedPreference[] = ['Twin', 'King', 'Other'];

const BRINGING_OPTIONS = [
  'Plain Tea Flask',
  'Milk Tea Flask',
  'Arabic Coffee / Qahwa Flask',
  'Dates & Snacks',
  'Zamzam Can',
];

const SPECIAL_CHIPS = [
  'Keep me with br. Abdullah in the same bus',
  'Arrange room with my brother / family',
  'Not returning to Riyadh — late check-out',
  'Wheelchair / elderly assistance near lift',
];

const STEP_LABELS = [
  '1. Contact & Room',
  '2. Family Travellers',
  '3. Coach Seats',
  '4. Meals & Notes',
];

export const BookingModal: React.FC = () => {
  const {
    bookingModalTripId,
    closeBookingModal,
    trips,
    meals,
    bookings,
    addBooking,
    setActiveTab,
    settings,
    showToast,
  } = useApp();

  const trip = trips.find((t) => t.id === bookingModalTripId) ?? null;

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [familyHeadName, setFamilyHeadName] = useState('');
  const [mobile, setMobile] = useState('');
  const [emergencyContact, setEmergencyContact] = useState('');
  const [roomTierId, setRoomTierId] = useState('');
  const [bedPreference, setBedPreference] = useState<BedPreference>('Twin');
  const [bedPreferenceOther, setBedPreferenceOther] = useState('');

  const [passengers, setPassengers] = useState<DraftPassenger[]>([
    {
      id: 'new-p1',
      fullName: '',
      gender: 'Male',
      category: 'Adult',
      nationality: 'Indian',
      visaType: 'Resident Iqama',
      idOrIqama: '',
    },
  ]);

  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [mealQuantities, setMealQuantities] = useState<Record<string, number>>({});
  const [bringingItems, setBringingItems] = useState<string[]>([]);
  const [bringingOther, setBringingOther] = useState('');
  const [specialRequest, setSpecialRequest] = useState('');
  const [seatChangeRequest, setSeatChangeRequest] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const activeTierId = useMemo(() => {
    if (!trip) return '';
    if (roomTierId && trip.roomTiers.some((r) => r.id === roomTierId)) {
      return roomTierId;
    }
    return trip.roomTiers[trip.roomTiers.length - 1]?.id ?? '';
  }, [trip, roomTierId]);

  const occupiedSeatOwners = useMemo(() => {
    const map: Record<string, string> = {};
    if (!trip) return map;
    bookings
      .filter((b) => b.tripId === trip.id && b.status !== 'Cancelled')
      .forEach((b) => {
        b.passengers.forEach((p) => {
          if (p.seatNumber && p.seatNumber !== 'Unassigned') {
            map[p.seatNumber] = p.fullName;
          }
        });
      });
    return map;
  }, [bookings, trip]);

  if (!trip) return null;

  const enabledMeals = meals.filter((m) => trip.enabledMealIds.includes(m.id));
  const selectedTier = trip.roomTiers.find((r) => r.id === activeTierId) ?? trip.roomTiers[0];
  const packageSar = (selectedTier?.pricePerPerson ?? trip.startingPrice) * passengers.length;
  const mealsSar = calculateMealTotal(mealQuantities, enabledMeals);
  const grandTotalSar = packageSar + mealsSar;

  const handleAddPassenger = () => {
    setPassengers((prev) => [
      ...prev,
      {
        id: `new-p-${Date.now()}-${prev.length + 1}`,
        fullName: '',
        gender: 'Female',
        category: 'Adult',
        nationality: prev[0]?.nationality ?? 'Indian',
        visaType: prev[0]?.visaType ?? 'Resident Iqama',
        idOrIqama: '',
      },
    ]);
  };

  const handleRemovePassenger = (id: string) => {
    if (passengers.length <= 1) return;
    setPassengers((prev) => prev.filter((p) => p.id !== id));
    setSelectedSeats((prev) => prev.slice(0, passengers.length - 1));
  };

  const handleToggleSeat = (seatId: string) => {
    setSelectedSeats((prev) => {
      if (prev.includes(seatId)) {
        return prev.filter((s) => s !== seatId);
      }
      if (prev.length >= passengers.length) {
        return [...prev.slice(1), seatId];
      }
      return [...prev, seatId];
    });
  };

  const adjustMeal = (mealId: string, delta: number) => {
    setMealQuantities((prev) => {
      const next = Math.max(0, (prev[mealId] || 0) + delta);
      return { ...prev, [mealId]: next };
    });
  };

  const toggleBringingItem = (item: string) => {
    setBringingItems((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const deriveFlaskContribution = (): FlaskContribution => {
    if (bringingItems.includes('Milk Tea Flask')) return 'Milk Tea';
    if (bringingItems.includes('Plain Tea Flask')) return 'Plain Tea';
    if (bringingItems.includes('Arabic Coffee / Qahwa Flask')) return 'Coffee';
    return 'None';
  };

  const validateStepOne = (): boolean => {
    setFormError(null);
    if (!familyHeadName.trim()) {
      setFormError('Please enter the primary pilgrim or family head name.');
      return false;
    }
    if (!mobile.trim() || mobile.replace(/\D/g, '').length < 8) {
      setFormError('Please enter a valid Saudi / WhatsApp mobile number.');
      return false;
    }
    return true;
  };

  const handleNextStep = () => {
    if (step === 1 && !validateStepOne()) return;
    setFormError(null);
    setStep((prev) => (prev < 4 ? ((prev + 1) as 1 | 2 | 3 | 4) : prev));
  };

  const submitToGoogleForm = (booking: Booking, totalSar: number) => {
    if (!settings.googleFormActionUrl || settings.googleFormActionUrl.includes('SampleForm')) {
      return;
    }
    try {
      const formData = new FormData();
      formData.append(settings.googleFormEntries.familyName, booking.familyHeadName);
      formData.append(settings.googleFormEntries.mobile, booking.mobile);
      formData.append(settings.googleFormEntries.tripTitle, trip.title);
      formData.append(
        settings.googleFormEntries.passengers,
        booking.passengers
          .map((p) => `${p.fullName} (${p.category || p.gender}, ${p.nationality || ''})`)
          .join(', ')
      );
      formData.append(
        settings.googleFormEntries.seats,
        booking.passengers.map((p) => p.seatNumber).join(', ')
      );
      formData.append(settings.googleFormEntries.roomTier, selectedTier?.name ?? '');
      formData.append(settings.googleFormEntries.meals, JSON.stringify(booking.mealQuantities));
      formData.append(settings.googleFormEntries.totalSar, String(totalSar));
      formData.append(settings.googleFormEntries.specialRequest, booking.specialRequest);
      fetch(settings.googleFormActionUrl, {
        method: 'POST',
        mode: 'no-cors',
        body: formData,
      }).catch(() => {});
    } catch {
      // ignore background form errors
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (step !== 4) {
      handleNextStep();
      return;
    }
    if (!validateStepOne()) {
      setStep(1);
      return;
    }

    const head = familyHeadName.trim();
    const finalPassengers: Passenger[] = passengers.map((p, idx) => ({
      id: p.id,
      fullName: p.fullName.trim() || (idx === 0 ? head : `${head} · Guest ${idx + 1}`),
      gender: p.category === 'Child' || p.category === 'Infant' ? 'Child' : p.gender,
      category: p.category,
      nationality: p.nationality,
      visaType: p.visaType,
      idOrIqama: p.idOrIqama.trim() || undefined,
      seatNumber: selectedSeats[idx] ?? 'Unassigned',
    }));

    const newBooking: Booking = {
      id: `bk-${Date.now()}`,
      bookingRef: generateBookingRef(),
      tripId: trip.id,
      familyHeadName: head,
      mobile: mobile.trim(),
      emergencyContact: emergencyContact.trim() || undefined,
      roomTierId: activeTierId,
      bedPreference,
      bedPreferenceOther: bedPreference === 'Other' ? bedPreferenceOther.trim() : undefined,
      passengers: finalPassengers,
      mealQuantities,
      flaskContribution: deriveFlaskContribution(),
      bringingItems,
      bringingOther: bringingOther.trim() || undefined,
      specialRequest: specialRequest.trim(),
      seatChangeRequest: seatChangeRequest.trim(),
      status: 'Pending Payment',
      createdAt: new Date().toISOString(),
    };

    addBooking(newBooking);
    submitToGoogleForm(newBooking, grandTotalSar);
    showToast(`Boarding pass issued: ${newBooking.bookingRef}`);
    setStep(1);
    closeBookingModal();
    setActiveTab('tickets');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#041410]/70 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
      onClick={closeBookingModal}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="my-auto w-full max-w-4xl max-h-[92vh] overflow-y-auto luxury-scroll rounded-3xl border border-[#082920]/15 dark:border-[#DFC082]/25 bg-[#FFFFFF] dark:bg-[#0B261E] p-5 sm:p-8 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#082920]/10 dark:border-[#DFC082]/15 pb-4">
          <div>
            <p className="text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
              {trip.dateLabel} · {trip.departureTime} · {trip.coachType}
            </p>
            <h2
              id="booking-modal-title"
              className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]"
            >
              {trip.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeBookingModal}
            aria-label="Close booking dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25 text-[#5C6B66] dark:text-[#A9BDB5] hover:text-[#082920]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 4-Step Progress Bar */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {STEP_LABELS.map((label, idx) => {
            const stepNum = (idx + 1) as 1 | 2 | 3 | 4;
            const active = step === stepNum;
            const completed = step > stepNum;
            return (
              <button
                key={label}
                type="button"
                onClick={() => {
                  if (stepNum > 1 && !validateStepOne()) return;
                  setStep(stepNum);
                }}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold text-start luxury-transition ${
                  active
                    ? 'border-[#B8924A] bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                    : completed
                    ? 'border-[#B8924A]/50 bg-[#EDE6D5] dark:bg-[#071D17] text-[#082920] dark:text-[#DFC082]'
                    : 'border-[#082920]/12 dark:border-[#DFC082]/15 text-[#5C6B66] dark:text-[#A9BDB5]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* STEP 1: Contact, Emergency & Room Tier + Bed Preference */}
          {step === 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-base font-semibold text-[#082920] dark:text-[#F5F1E6]">
                  Family / Primary Pilgrim Contact
                </h3>
                <div>
                  <label htmlFor="bk-head-name" className="block text-sm font-medium mb-1.5">
                    Family Head / Primary Name *
                  </label>
                  <input
                    id="bk-head-name"
                    type="text"
                    value={familyHeadName}
                    onChange={(e) => setFamilyHeadName(e.target.value)}
                    placeholder="e.g. Tariq Al-Ansari & Family"
                    className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-4 py-3 text-sm focus:border-[#B8924A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="bk-mobile" className="block text-sm font-medium mb-1.5">
                    Saudi Mobile / WhatsApp Number *
                  </label>
                  <input
                    id="bk-mobile"
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+966 50 123 4567"
                    className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-4 py-3 text-sm tabular-nums focus:border-[#B8924A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="bk-emergency" className="block text-sm font-medium mb-1.5">
                    Emergency Relative Contact (Riyadh / Home Country)
                  </label>
                  <input
                    id="bk-emergency"
                    type="tel"
                    value={emergencyContact}
                    onChange={(e) => setEmergencyContact(e.target.value)}
                    placeholder="+966 5x xxx xxxx"
                    className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-4 py-3 text-sm tabular-nums focus:border-[#B8924A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-base font-semibold text-[#082920] dark:text-[#F5F1E6]">
                  Room Tier &amp; Bed Preference
                </h3>
                <div className="space-y-2.5">
                  {trip.roomTiers.map((tier) => {
                    const selected = tier.id === activeTierId;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setRoomTierId(tier.id)}
                        className={`w-full flex items-center justify-between rounded-xl border p-3.5 text-start luxury-transition ${
                          selected
                            ? 'border-[#B8924A] bg-[#EDE6D5] dark:bg-[#071D17] ring-1 ring-[#B8924A]'
                            : 'border-[#082920]/12 dark:border-[#DFC082]/20 hover:border-[#B8924A]/60'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#082920] dark:text-[#F5F1E6]">
                            {tier.name}
                          </p>
                          <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                            {tier.capacityLabel}
                          </p>
                        </div>
                        <span className="text-base font-bold tabular-nums text-[#B8924A] dark:text-[#DFC082]">
                          {tier.pricePerPerson} SAR
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2 pt-1">
                  <p className="text-xs font-semibold text-[#5C6B66] dark:text-[#A9BDB5]">
                    Preferred Bed Configuration
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {BED_PREFS.map((bp) => (
                      <button
                        key={bp}
                        type="button"
                        onClick={() => setBedPreference(bp)}
                        className={`rounded-xl border py-2 text-xs font-semibold ${
                          bedPreference === bp
                            ? 'border-[#B8924A] bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                            : 'border-[#082920]/15 dark:border-[#DFC082]/20'
                        }`}
                      >
                        {bp}
                      </button>
                    ))}
                  </div>
                  {bedPreference === 'Other' && (
                    <input
                      type="text"
                      value={bedPreferenceOther}
                      onChange={(e) => setBedPreferenceOther(e.target.value)}
                      placeholder="Specify custom bed setup (e.g. extra baby cot)..."
                      className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2 text-xs"
                    />
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Multi-Passenger Family List (Category, Nationality, Visa, Iqama/Passport) */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-[#082920] dark:text-[#F5F1E6]">
                    Travellers in This Booking ({passengers.length})
                  </h3>
                  <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                    Enter family members with Nationality, Visa Type, and Iqama / Passport number for highway checkpoints.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddPassenger}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8924A] px-3.5 py-2 text-xs font-semibold text-[#B8924A] dark:text-[#DFC082] hover:bg-[#B8924A]/10"
                >
                  <UserPlus className="h-4 w-4" />
                  Add Traveller
                </button>
              </div>

              <div className="space-y-3">
                {passengers.map((pax, idx) => (
                  <div
                    key={pax.id}
                    className="rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/18 bg-[#F6F2E7]/70 dark:bg-[#041410]/70 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#B8924A] dark:text-[#DFC082]">
                        Traveller #{idx + 1} · Seat {selectedSeats[idx] ?? 'Next step'}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemovePassenger(pax.id)}
                        disabled={passengers.length <= 1}
                        aria-label={`Remove traveller ${idx + 1}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#082920]/12 dark:border-[#DFC082]/15 text-[#5C6B66] hover:text-red-600 disabled:opacity-30"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      <input
                        type="text"
                        value={pax.fullName}
                        onChange={(e) => {
                          const val = e.target.value;
                          setPassengers((prev) =>
                            prev.map((item) => (item.id === pax.id ? { ...item, fullName: val } : item))
                          );
                        }}
                        placeholder={`Traveller ${idx + 1} Full Name`}
                        aria-label={`Traveller ${idx + 1} full name`}
                        className="w-full rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-sm focus:border-[#B8924A] focus:outline-none"
                      />

                      <select
                        value={pax.category}
                        onChange={(e) => {
                          const val = e.target.value as TravellerCategory;
                          setPassengers((prev) =>
                            prev.map((item) => (item.id === pax.id ? { ...item, category: val } : item))
                          );
                        }}
                        aria-label={`Traveller ${idx + 1} age category`}
                        className="w-full rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-xs font-semibold"
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>

                      <select
                        value={pax.gender}
                        onChange={(e) => {
                          const val = e.target.value as 'Male' | 'Female' | 'Child';
                          setPassengers((prev) =>
                            prev.map((item) => (item.id === pax.id ? { ...item, gender: val } : item))
                          );
                        }}
                        aria-label={`Traveller ${idx + 1} gender`}
                        className="w-full rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-xs font-semibold"
                      >
                        <option value="Male">Brother (Male)</option>
                        <option value="Female">Sister (Female)</option>
                        <option value="Child">Child</option>
                      </select>

                      <select
                        value={pax.nationality}
                        onChange={(e) => {
                          const val = e.target.value as TravellerNationality;
                          setPassengers((prev) =>
                            prev.map((item) => (item.id === pax.id ? { ...item, nationality: val } : item))
                          );
                        }}
                        aria-label={`Traveller ${idx + 1} nationality`}
                        className="w-full rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-xs font-semibold"
                      >
                        {NATIONALITIES.map((n) => (
                          <option key={n} value={n}>
                            Nationality: {n}
                          </option>
                        ))}
                      </select>

                      <select
                        value={pax.visaType}
                        onChange={(e) => {
                          const val = e.target.value as VisaType;
                          setPassengers((prev) =>
                            prev.map((item) => (item.id === pax.id ? { ...item, visaType: val } : item))
                          );
                        }}
                        aria-label={`Traveller ${idx + 1} visa type`}
                        className="w-full rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-xs font-semibold"
                      >
                        {VISA_TYPES.map((v) => (
                          <option key={v} value={v}>
                            Visa: {v}
                          </option>
                        ))}
                      </select>

                      <input
                        type="text"
                        value={pax.idOrIqama}
                        onChange={(e) => {
                          const val = e.target.value;
                          setPassengers((prev) =>
                            prev.map((item) => (item.id === pax.id ? { ...item, idOrIqama: val } : item))
                          );
                        }}
                        placeholder="Iqama / Passport Number"
                        aria-label={`Traveller ${idx + 1} Iqama or Passport`}
                        className="w-full rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-xs tabular-nums focus:border-[#B8924A] focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Coach Seat Map */}
          {step === 3 && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="inline-flex items-center gap-2 text-base font-semibold text-[#082920] dark:text-[#F5F1E6]">
                  <Bus className="h-4 w-4 text-[#B8924A] dark:text-[#DFC082]" />
                  Choose Coach Seats ({selectedSeats.length} / {passengers.length} selected)
                </h3>
                <span className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                  2x2 VIP Coach with Middle Exit Door · Tap any open seat
                </span>
              </div>
              <CoachSeatMap
                occupiedSeatOwners={occupiedSeatOwners}
                selectedSeats={selectedSeats}
                onToggleSeat={handleToggleSeat}
                maxSelectable={passengers.length}
              />
            </div>
          )}

          {/* STEP 4: Curated Dining Add-Ons, Bringing Checklist & Special Requests */}
          {step === 4 && (
            <div className="space-y-6">
              {/* Dining Add-Ons */}
              <div className="space-y-3">
                <div>
                  <h3 className="inline-flex items-center gap-2 text-base font-semibold text-[#082920] dark:text-[#F5F1E6]">
                    <Utensils className="h-4 w-4 text-[#B8924A] dark:text-[#DFC082]" />
                    Curated Pilgrim Dining Add-Ons (Optional per Family)
                  </h3>
                  <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                    Freshly prepared South Asian &amp; Sri Lankan meals — editable anytime in My Tickets.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {enabledMeals.map((meal) => {
                    const qty = mealQuantities[meal.id] || 0;
                    return (
                      <div
                        key={meal.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-[#082920]/12 dark:border-[#DFC082]/18 bg-[#F6F2E7]/60 dark:bg-[#041410]/60 px-4 py-3"
                      >
                        <div>
                          <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                            {meal.dayLabel} · {meal.city}
                          </p>
                          <p className="text-sm font-semibold text-[#082920] dark:text-[#F5F1E6]">
                            {meal.name}{' '}
                            <span className="tabular-nums text-[#B8924A] dark:text-[#DFC082]">
                              ({meal.price} SAR)
                            </span>
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => adjustMeal(meal.id, -1)}
                            aria-label={`Decrease ${meal.name}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#FFFFFF] dark:bg-[#0B261E] hover:border-[#B8924A]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm font-bold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => adjustMeal(meal.id, 1)}
                            aria-label={`Increase ${meal.name}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#082920] dark:bg-[#DFC082] text-[#F6F2E7] dark:text-[#041410]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bringing Checklist + Special Requests */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="inline-flex items-center gap-2 text-base font-semibold text-[#082920] dark:text-[#F5F1E6]">
                    <Coffee className="h-4 w-4 text-[#B8924A] dark:text-[#DFC082]" />
                    What Are You Bringing to the Bus?
                  </h3>
                  <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                    Select any flasks, snacks, or oversized luggage for coach coordination.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {BRINGING_OPTIONS.map((opt) => {
                      const active = bringingItems.includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => toggleBringingItem(opt)}
                          className={`rounded-xl border px-3 py-2 text-xs font-semibold luxury-transition ${
                            active
                              ? 'border-[#B8924A] bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                              : 'border-[#082920]/15 dark:border-[#DFC082]/20 hover:border-[#B8924A]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  <input
                    type="text"
                    value={bringingOther}
                    onChange={(e) => setBringingOther(e.target.value)}
                    placeholder="Other item (e.g. Folding Wheelchair, Stroller)..."
                    className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2.5 text-xs focus:border-[#B8924A] focus:outline-none"
                  />
                </div>

                <div className="space-y-3">
                  <h3 className="text-base font-semibold text-[#082920] dark:text-[#F5F1E6]">
                    Special Requests &amp; Seat Notes
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {SPECIAL_CHIPS.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() =>
                          setSpecialRequest((prev) => (prev ? `${prev}; ${chip}` : chip))
                        }
                        className="rounded-lg border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#F6F2E7]/70 dark:bg-[#071D17] px-2.5 py-1 text-[11px] font-medium hover:border-[#B8924A]"
                      >
                        + {chip}
                      </button>
                    ))}
                  </div>
                  <textarea
                    value={specialRequest}
                    onChange={(e) => setSpecialRequest(e.target.value)}
                    rows={2}
                    placeholder="Roommate / bus note (e.g. Keep me with br. Abdullah, Not returning to Riyadh — late check-out)"
                    className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2.5 text-sm focus:border-[#B8924A] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={seatChangeRequest}
                    onChange={(e) => setSeatChangeRequest(e.target.value)}
                    placeholder="Optional seat preference (e.g. I want front seat)"
                    className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2.5 text-sm focus:border-[#B8924A] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {formError && (
            <div className="rounded-xl border border-red-500/40 bg-red-50 dark:bg-red-950/30 px-4 py-3 text-sm text-red-700 dark:text-red-300">
              {formError}
            </div>
          )}

          {/* Live Summary & Step Navigation Footer */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#B8924A]/35 bg-[#EDE6D5] dark:bg-[#071D17] p-5">
            <div className="space-y-1">
              <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                Package ({passengers.length} × {selectedTier?.pricePerPerson} SAR) + Meals ({mealsSar} SAR)
              </p>
              <p className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-[#082920] dark:text-[#DFC082]">
                Total: {grandTotalSar} SAR
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {step > 1 && (
                <button
                  key="step-back-btn"
                  type="button"
                  onClick={() => setStep((prev) => (prev - 1) as 1 | 2 | 3 | 4)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#FFFFFF] dark:bg-[#0B261E] px-4 py-3 text-xs font-semibold"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
              )}

              {step < 4 ? (
                <button
                  key="step-next-btn"
                  type="button"
                  onClick={handleNextStep}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-6 py-3.5 text-sm font-semibold text-[#F6F2E7] dark:text-[#041410] hover:opacity-95 shadow-md"
                >
                  <span>Next: {STEP_LABELS[step]}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  key="step-submit-btn"
                  type="button"
                  onClick={() => handleSubmit()}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-6 py-3.5 text-sm font-semibold text-[#F6F2E7] dark:text-[#041410] hover:opacity-95 shadow-md"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Issue Digital Boarding Pass
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
