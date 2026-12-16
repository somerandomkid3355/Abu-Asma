import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bus,
  Check,
  CheckCircle2,
  Coffee,
  Copy,
  FileCheck2,
  Minus,
  PlaneTakeoff,
  Plus,
  Trash2,
  Upload,
  UserPlus,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  BRAND_LOGO_URL,
  EXTRA_BED_RATE_SAR,
  EXTRA_EMPTY_SEAT_RATE_SAR,
} from '../data/seedData';
import type {
  BedPreference,
  Booking,
  FlaskContribution,
  GroupType,
  IdDocType,
  Passenger,
  PaymentMethod,
  PreferredLanguage,
  TravellerCategory,
  TravellerNationality,
} from '../types/app';
import {
  generateBookingRef,
  isValidTenDigitIqama,
} from '../utils/calculations';
import { CoachSeatMap } from './CoachSeatMap';
import { EditableQR } from './EditableElements';

interface DraftPassenger {
  id: string;
  fullName: string;
  gender: 'Male' | 'Female' | 'Child';
  category: TravellerCategory;
  preferredLanguage: PreferredLanguage;
  nationality: TravellerNationality;
  idDocType: IdDocType;
  idOrIqama: string;
  idPhotoDataUrl: string;
  idPhotoName: string;
}

const GROUP_TYPES: GroupType[] = [
  'Bachelor / Solo',
  'Couple',
  'Family of 3',
  'Family of 4 or more',
];
const NATIONALITIES: TravellerNationality[] = ['Indian', 'Sri Lankan', 'Saudi', 'Other'];
const CATEGORIES: TravellerCategory[] = ['Adult', 'Child (2–16)', 'Infant (<2)'];
const PREFERRED_LANGS: PreferredLanguage[] = ['English', 'Tamil', 'Sinhala', 'Arabic'];
const ID_TYPES: IdDocType[] = ['Iqama Holder', 'Passport + Visa'];
const BED_PREFS: BedPreference[] = ['Twin', 'King', 'Other'];

const BUS_REFRESHMENT_OPTIONS = [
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
  '1. Group & Room',
  '2. Travellers & ID',
  '3. Mobility & Bus',
  '4. Coach Seats',
  '5. Payment & Review',
  '6. Boarding Pass',
];

function compressIdPhoto(file: File, maxDim = 540): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function makeBlankPassenger(idx: number, defaults?: Partial<DraftPassenger>): DraftPassenger {
  return {
    id: `new-p-${Date.now()}-${idx}`,
    fullName: '',
    gender: idx === 0 ? 'Male' : 'Female',
    category: 'Adult',
    preferredLanguage: defaults?.preferredLanguage ?? 'English',
    nationality: defaults?.nationality ?? 'Indian',
    idDocType: defaults?.idDocType ?? 'Iqama Holder',
    idOrIqama: '',
    idPhotoDataUrl: '',
    idPhotoName: '',
  };
}

export const BookingModal: React.FC = () => {
  const {
    bookingModalTripId,
    closeBookingModal,
    trips,
    bookings,
    addBooking,
    setActiveTab,
    settings,
    showToast,
  } = useApp();

  const trip = trips.find((t) => t.id === bookingModalTripId) ?? null;

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5 | 6>(1);
  const [groupType, setGroupType] = useState<GroupType>('Couple');
  const [roomTierId, setRoomTierId] = useState('');
  const [bedPreference, setBedPreference] = useState<BedPreference>('Twin');
  const [bedPreferenceOther, setBedPreferenceOther] = useState('');
  const [customRoomRequest, setCustomRoomRequest] = useState('');

  const [passengers, setPassengers] = useState<DraftPassenger[]>([
    makeBlankPassenger(0),
    makeBlankPassenger(1),
  ]);
  const [emergencyContactName, setEmergencyContactName] = useState('');
  const [emergencyContact, setEmergencyContact] = useState('');

  const [wheelchairNeeded, setWheelchairNeeded] = useState(false);
  const [notReturningToRiyadh, setNotReturningToRiyadh] = useState(false);
  const [extraEmptySeats, setExtraEmptySeats] = useState(0);
  const [extraBeds, setExtraBeds] = useState(0);
  const [bringingItems, setBringingItems] = useState<string[]>([]);
  const [bringingOther, setBringingOther] = useState('');
  const [specialRequest, setSpecialRequest] = useState('');
  const [seatChangeRequest, setSeatChangeRequest] = useState('');

  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [mobile, setMobile] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('SNB Bank Transfer');
  const [paymentSlipName, setPaymentSlipName] = useState('');
  const [paymentSlipDataUrl, setPaymentSlipDataUrl] = useState('');
  const [copiedIban, setCopiedIban] = useState(false);
  const [acceptedPolicy, setAcceptedPolicy] = useState(false);

  const [issuedBooking, setIssuedBooking] = useState<Booking | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const activeTierId = useMemo(() => {
    if (!trip) return '';
    if (roomTierId && trip.roomTiers.some((r) => r.id === roomTierId)) {
      return roomTierId;
    }
    return trip.roomTiers[0]?.id ?? '';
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

  const selectedTier = trip.roomTiers.find((r) => r.id === activeTierId) ?? trip.roomTiers[0];
  const perPersonSar = selectedTier?.pricePerPerson ?? trip.startingPrice;
  const packageSar = perPersonSar * passengers.length;
  const extraSeatsSar = extraEmptySeats * EXTRA_EMPTY_SEAT_RATE_SAR;
  const extraBedsSar = extraBeds * EXTRA_BED_RATE_SAR;
  const grandTotalSar = packageSar + extraSeatsSar + extraBedsSar;
  const totalSeatsNeeded = passengers.length + extraEmptySeats;

  const resetAndClose = () => {
    setStep(1);
    setIssuedBooking(null);
    setFormError(null);
    closeBookingModal();
  };

  const handleGroupTypeSelect = (nextType: GroupType) => {
    setGroupType(nextType);
    const targetCount =
      nextType === 'Bachelor / Solo'
        ? 1
        : nextType === 'Couple'
        ? 2
        : nextType === 'Family of 3'
        ? 3
        : 4;

    setPassengers((prev) => {
      if (prev.length === targetCount) return prev;
      if (prev.length < targetCount) {
        const extra = Array.from({ length: targetCount - prev.length }, (_, k) =>
          makeBlankPassenger(prev.length + k, prev[0])
        );
        return [...prev, ...extra];
      }
      // Shrink only trailing blank passengers so typed details are preserved
      const trimmed = [...prev];
      while (trimmed.length > targetCount && !trimmed[trimmed.length - 1].fullName.trim()) {
        trimmed.pop();
      }
      return trimmed;
    });
  };

  const handleAddPassenger = () => {
    setPassengers((prev) => [...prev, makeBlankPassenger(prev.length, prev[0])]);
  };

  const handleRemovePassenger = (id: string) => {
    if (passengers.length <= 1) return;
    setPassengers((prev) => prev.filter((p) => p.id !== id));
    setSelectedSeats((prev) => prev.slice(0, Math.max(0, passengers.length - 1 + extraEmptySeats)));
  };

  const handlePassengerIdPhoto = async (paxId: string, file?: File) => {
    if (!file) return;
    try {
      const dataUrl = await compressIdPhoto(file);
      setPassengers((prev) =>
        prev.map((p) =>
          p.id === paxId ? { ...p, idPhotoDataUrl: dataUrl, idPhotoName: file.name } : p
        )
      );
      showToast('ID copy attached cleanly');
    } catch {
      showToast('Could not read ID image');
    }
  };

  const handleToggleSeat = (seatId: string) => {
    setSelectedSeats((prev) => {
      if (prev.includes(seatId)) {
        return prev.filter((s) => s !== seatId);
      }
      if (prev.length >= totalSeatsNeeded) {
        return [...prev.slice(1), seatId];
      }
      return [...prev, seatId];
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

  const validateStep2 = (): boolean => {
    setFormError(null);
    for (let i = 0; i < passengers.length; i++) {
      const p = passengers[i];
      if (!p.fullName.trim()) {
        setFormError(`Please enter the full name for Traveller #${i + 1}.`);
        return false;
      }
      if (!p.idOrIqama.trim()) {
        setFormError(`Please enter the Iqama or Passport number for ${p.fullName.trim()}.`);
        return false;
      }
      if (!p.idPhotoDataUrl) {
        setFormError(
          `Mandatory ID copy photo required for ${p.fullName.trim()} (Iqama or Passport page).`
        );
        return false;
      }
    }
    if (!emergencyContactName.trim() || emergencyContact.replace(/\D/g, '').length < 8) {
      setFormError('Please provide an Emergency Contact Name and valid mobile number.');
      return false;
    }
    return true;
  };

  const validateStep5 = (): boolean => {
    setFormError(null);
    if (!mobile.trim() || mobile.replace(/\D/g, '').length < 8) {
      setFormError('Please enter a valid Saudi WhatsApp / mobile number for your boarding pass.');
      return false;
    }
    if (!acceptedPolicy) {
      setFormError('Please confirm the Abu Asma group guidelines and cancellation policy.');
      return false;
    }
    return true;
  };

  const handleNextStep = () => {
    if (step === 2 && !validateStep2()) return;
    setFormError(null);
    setStep((prev) => (prev < 5 ? ((prev + 1) as 1 | 2 | 3 | 4 | 5) : prev));
  };

  const submitToGoogleForm = (booking: Booking, totalSar: number) => {
    if (!settings.googleFormActionUrl || settings.googleFormActionUrl.includes('SampleForm')) {
      return;
    }
    try {
      const fields: Record<string, string> = {
        [settings.googleFormEntries.familyName]: booking.familyHeadName,
        [settings.googleFormEntries.mobile]: booking.mobile,
        [settings.googleFormEntries.tripTitle]: trip.title,
        [settings.googleFormEntries.passengers]: booking.passengers
          .map(
            (p) =>
              `${p.fullName} (${p.category || p.gender}, ${p.preferredLanguage || ''}, ${p.nationality || ''}, ${p.idDocType || ''}:${p.idOrIqama || ''})`
          )
          .join(', '),
        [settings.googleFormEntries.seats]: booking.passengers.map((p) => p.seatNumber).join(', '),
        [settings.googleFormEntries.roomTier]: selectedTier?.name ?? '',
        [settings.googleFormEntries.refreshments]: [
          ...(booking.bringingItems ?? []),
          ...(booking.bringingOther ? [booking.bringingOther] : []),
        ].join(', '),
        [settings.googleFormEntries.totalSar]: String(totalSar),
        [settings.googleFormEntries.specialRequest]: booking.specialRequest,
      };
      fetch('/api/sync-google-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          actionUrl: settings.googleFormActionUrl,
          fields,
        }),
      }).catch(() => {});
    } catch {
      // ignore background form errors
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (step !== 5) {
      handleNextStep();
      return;
    }
    if (!validateStep2()) {
      setStep(2);
      return;
    }
    if (!validateStep5()) return;

    const head = passengers[0]?.fullName.trim() || 'Pilgrim Family';
    const finalPassengers: Passenger[] = passengers.map((p, idx) => ({
      id: p.id,
      fullName: p.fullName.trim(),
      gender: p.category !== 'Adult' ? 'Child' : p.gender,
      category: p.category,
      preferredLanguage: p.preferredLanguage,
      nationality: p.nationality,
      idDocType: p.idDocType,
      idOrIqama: p.idOrIqama.trim(),
      idPhotoDataUrl: p.idPhotoDataUrl,
      idPhotoName: p.idPhotoName,
      seatNumber: selectedSeats[idx] ?? 'Unassigned',
    }));

    const extraSeatNumbers =
      extraEmptySeats > 0 ? selectedSeats.slice(passengers.length) : undefined;

    const combinedSpecial = [
      customRoomRequest.trim(),
      wheelchairNeeded ? 'Wheelchair assistance needed' : '',
      notReturningToRiyadh ? 'Not returning to Riyadh — late check-out' : '',
      specialRequest.trim(),
    ]
      .filter(Boolean)
      .join(' · ');

    const newBooking: Booking = {
      id: `bk-${Date.now()}`,
      bookingRef: generateBookingRef(),
      tripId: trip.id,
      groupType,
      familyHeadName:
        passengers.length > 1 ? `${head} (${passengers.length} pax)` : head,
      mobile: mobile.trim(),
      emergencyContactName: emergencyContactName.trim(),
      emergencyContact: emergencyContact.trim(),
      roomTierId: activeTierId,
      bedPreference,
      bedPreferenceOther: bedPreference === 'Other' ? bedPreferenceOther.trim() : undefined,
      customRoomRequest: customRoomRequest.trim() || undefined,
      passengers: finalPassengers,
      wheelchairNeeded,
      notReturningToRiyadh,
      extraEmptySeats,
      extraSeatNumbers,
      extraBeds,
      flaskContribution: deriveFlaskContribution(),
      bringingItems,
      bringingOther: bringingOther.trim() || undefined,
      specialRequest: combinedSpecial,
      seatChangeRequest: seatChangeRequest.trim(),
      paymentMethod,
      status: paymentSlipName ? 'Slip Uploaded' : 'Pending Payment',
      verificationStatus: 'Pending Review',
      verificationChecked: false,
      paymentSlipName: paymentSlipName || undefined,
      paymentSlipDataUrl: paymentSlipDataUrl || undefined,
      amountReceived: 0,
      broughtForward: 0,
      roomNotes: customRoomRequest.trim() || bedPreference,
      ledgerStatus: 'Pending',
      createdAt: new Date().toISOString(),
    };

    addBooking(newBooking);
    submitToGoogleForm(newBooking, grandTotalSar);
    setIssuedBooking(newBooking);
    setStep(6);
    showToast(`Digital Boarding Pass issued: ${newBooking.bookingRef}`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#041410]/70 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
      onClick={resetAndClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="my-auto w-full max-w-4xl max-h-[92vh] overflow-y-auto luxury-scroll rounded-3xl border border-[#082920]/15 dark:border-[#DFC082]/25 bg-[#FFFFFF] dark:bg-[#0B261E] p-5 sm:p-8 shadow-2xl"
      >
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
            onClick={resetAndClose}
            aria-label="Close booking dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25 text-[#5C6B66] dark:text-[#A9BDB5] hover:text-[#082920]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 6-Step Progress Bar */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {STEP_LABELS.map((label, idx) => {
            const stepNum = (idx + 1) as 1 | 2 | 3 | 4 | 5 | 6;
            const active = step === stepNum;
            const completed = step > stepNum;
            const lockedAfterSubmit = step === 6 || (stepNum === 6 && !issuedBooking);
            return (
              <button
                key={label}
                type="button"
                disabled={lockedAfterSubmit}
                onClick={() => {
                  if (stepNum > 2 && !validateStep2()) return;
                  if (stepNum < 6) setStep(stepNum);
                }}
                className={`rounded-xl border px-2.5 py-2 text-[11px] font-semibold text-start luxury-transition ${
                  active
                    ? 'border-[#B8924A] bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                    : completed
                    ? 'border-[#B8924A]/50 bg-[#EDE6D5] dark:bg-[#071D17] text-[#082920] dark:text-[#DFC082]'
                    : 'border-[#082920]/12 dark:border-[#DFC082]/15 text-[#5C6B66] dark:text-[#A9BDB5] disabled:opacity-60'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* STEP 1: Group Type, Room Tier, Bed Preference & Custom Room Request */}
          {step === 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-base font-semibold text-[#082920] dark:text-[#F5F1E6]">
                  1. Select Group Type
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {GROUP_TYPES.map((gt) => (
                    <button
                      key={gt}
                      type="button"
                      onClick={() => handleGroupTypeSelect(gt)}
                      className={`rounded-xl border p-3.5 text-start text-xs font-semibold luxury-transition ${
                        groupType === gt
                          ? 'border-[#B8924A] bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                          : 'border-[#082920]/15 dark:border-[#DFC082]/20 hover:border-[#B8924A]'
                      }`}
                    >
                      {gt}
                    </button>
                  ))}
                </div>

                <div className="space-y-2 pt-2">
                  <p className="text-xs font-semibold text-[#5C6B66] dark:text-[#A9BDB5]">
                    Preferred Bed Configuration
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {BED_PREFS.map((bp) => (
                      <button
                        key={bp}
                        type="button"
                        onClick={() => setBedPreference(bp)}
                        className={`rounded-xl border py-2.5 text-xs font-semibold ${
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
                      placeholder="Specify custom bed setup (e.g. baby cot)..."
                      className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2 text-xs"
                    />
                  )}
                </div>

                <div>
                  <label htmlFor="bk-custom-room" className="block text-xs font-semibold mb-1.5">
                    Custom Room Request (Optional)
                  </label>
                  <input
                    id="bk-custom-room"
                    type="text"
                    value={customRoomRequest}
                    onChange={(e) => setCustomRoomRequest(e.target.value)}
                    placeholder='e.g. "SEP ROOM", "Adjacent room to brother", "Near lift"'
                    className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2.5 text-sm focus:border-[#B8924A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-base font-semibold text-[#082920] dark:text-[#F5F1E6]">
                  2. Package &amp; Room Tier
                </h3>
                <div className="space-y-2.5">
                  {trip.roomTiers.map((tier) => {
                    const selected = tier.id === activeTierId;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setRoomTierId(tier.id)}
                        className={`w-full flex items-center justify-between rounded-xl border p-4 text-start luxury-transition ${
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
              </div>
            </div>
          )}

          {/* STEP 2: Travellers, Language, Nationality, 10-Digit Iqama & Mandatory ID Photo */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-[#082920] dark:text-[#F5F1E6]">
                    Travellers &amp; Mandatory ID Verification ({passengers.length})
                  </h3>
                  <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                    Enter exact name as on Iqama / Passport and upload a clear photo copy of each traveller’s ID.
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
                {passengers.map((pax, idx) => {
                  const iqamaCheck = isValidTenDigitIqama(pax.idOrIqama);
                  return (
                    <div
                      key={pax.id}
                      className="rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/18 bg-[#F6F2E7]/70 dark:bg-[#041410]/70 p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#B8924A] dark:text-[#DFC082]">
                          Traveller #{idx + 1} {idx === 0 ? '(Primary / Family Head)' : ''}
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
                          placeholder={`Traveller ${idx + 1} Full Name (Exact ID) *`}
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
                              Category: {c}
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
                          <option value="Male">Male (Brother)</option>
                          <option value="Female">Female (Sister)</option>
                        </select>

                        <select
                          value={pax.preferredLanguage}
                          onChange={(e) => {
                            const val = e.target.value as PreferredLanguage;
                            setPassengers((prev) =>
                              prev.map((item) =>
                                item.id === pax.id ? { ...item, preferredLanguage: val } : item
                              )
                            );
                          }}
                          aria-label={`Traveller ${idx + 1} preferred language`}
                          className="w-full rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-xs font-semibold"
                        >
                          {PREFERRED_LANGS.map((pl) => (
                            <option key={pl} value={pl}>
                              Language: {pl}
                            </option>
                          ))}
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
                          value={pax.idDocType}
                          onChange={(e) => {
                            const val = e.target.value as IdDocType;
                            setPassengers((prev) =>
                              prev.map((item) => (item.id === pax.id ? { ...item, idDocType: val } : item))
                            );
                          }}
                          aria-label={`Traveller ${idx + 1} ID document type`}
                          className="w-full rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-xs font-semibold"
                        >
                          {ID_TYPES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center pt-1">
                        <div>
                          <input
                            type="text"
                            value={pax.idOrIqama}
                            onChange={(e) => {
                              const val = e.target.value;
                              setPassengers((prev) =>
                                prev.map((item) => (item.id === pax.id ? { ...item, idOrIqama: val } : item))
                              );
                            }}
                            placeholder={
                              pax.idDocType === 'Iqama Holder'
                                ? '10-Digit Iqama Number (e.g. 2418930412) *'
                                : 'Passport Number *'
                            }
                            aria-label={`Traveller ${idx + 1} Iqama or Passport`}
                            className="w-full rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2.5 text-xs tabular-nums focus:border-[#B8924A] focus:outline-none"
                          />
                          {pax.idDocType === 'Iqama Holder' && pax.idOrIqama && (
                            <p
                              className={`mt-1 text-[11px] font-medium ${
                                iqamaCheck.valid
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : 'text-amber-700 dark:text-amber-300'
                              }`}
                            >
                              {iqamaCheck.reason}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          <label className="flex-1 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#B8924A] bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2.5 text-xs font-semibold text-[#082920] dark:text-[#DFC082] hover:bg-[#B8924A]/10">
                            {pax.idPhotoDataUrl ? (
                              <FileCheck2 className="h-4 w-4 text-emerald-600 shrink-0" />
                            ) : (
                              <Upload className="h-4 w-4 shrink-0" />
                            )}
                            <span className="truncate">
                              {pax.idPhotoDataUrl
                                ? `Uploaded: ${pax.idPhotoName || 'ID Copy'}`
                                : 'Upload ID / Iqama / Passport Photo *'}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              aria-label={`Upload ID photo for traveller ${idx + 1}`}
                              className="hidden"
                              onChange={(e) => handlePassengerIdPhoto(pax.id, e.target.files?.[0])}
                            />
                          </label>
                          {pax.idPhotoDataUrl && (
                            <img
                              src={pax.idPhotoDataUrl}
                              alt={`ID preview for ${pax.fullName || idx + 1}`}
                              className="h-11 w-14 rounded-lg object-cover border border-[#B8924A]/40 shrink-0"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Emergency Contact */}
              <div className="rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#EDE6D5]/60 dark:bg-[#071D17] p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="bk-emerg-name" className="block text-xs font-semibold mb-1">
                    Emergency Contact Person Name *
                  </label>
                  <input
                    id="bk-emerg-name"
                    type="text"
                    value={emergencyContactName}
                    onChange={(e) => setEmergencyContactName(e.target.value)}
                    placeholder="Relative or Colleague in Riyadh"
                    className="w-full rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="bk-emerg-mobile" className="block text-xs font-semibold mb-1">
                    Emergency Contact Mobile *
                  </label>
                  <input
                    id="bk-emerg-mobile"
                    type="tel"
                    value={emergencyContact}
                    onChange={(e) => setEmergencyContact(e.target.value)}
                    placeholder="+966 5x xxx xxxx"
                    className="w-full rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] px-3.5 py-2 text-sm tabular-nums"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Mobility, Extra Seats/Beds & Bus Refreshment Contribution */}
          {step === 3 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-base font-semibold text-[#082920] dark:text-[#F5F1E6]">
                  Mobility, Return &amp; Extra Space
                </h3>

                <label className="flex items-start gap-3 rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#F6F2E7]/70 dark:bg-[#071D17] p-4 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={wheelchairNeeded}
                    onChange={(e) => setWheelchairNeeded(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#082920] dark:accent-[#DFC082]"
                  />
                  <div>
                    <p className="text-sm font-semibold">Wheelchair Assistance Needed</p>
                    <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                      Helps our leads reserve elevator-adjacent rooms and front/middle-door coach access.
                    </p>
                  </div>
                </label>

                <label className="flex items-start gap-3 rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#F6F2E7]/70 dark:bg-[#071D17] p-4 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notReturningToRiyadh}
                    onChange={(e) => setNotReturningToRiyadh(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#082920] dark:accent-[#DFC082]"
                  />
                  <div>
                    <p className="text-sm font-semibold">
                      Not Returning to Riyadh with the Group
                    </p>
                    <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                      For families continuing to Jeddah Airport or extending their Haram stay.
                    </p>
                  </div>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#F6F2E7]/70 dark:bg-[#071D17] p-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold">Extra Empty Bus Seats</p>
                      <p className="text-[11px] text-[#B8924A] dark:text-[#DFC082] tabular-nums">
                        +{EXTRA_EMPTY_SEAT_RATE_SAR} SAR / seat
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setExtraEmptySeats((v) => Math.max(0, v - 1))}
                        aria-label="Decrease extra empty bus seats"
                        className="h-8 w-8 inline-flex items-center justify-center rounded-lg border bg-white dark:bg-[#0B261E]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-4 text-center text-sm font-bold tabular-nums">
                        {extraEmptySeats}
                      </span>
                      <button
                        type="button"
                        onClick={() => setExtraEmptySeats((v) => Math.min(4, v + 1))}
                        aria-label="Increase extra empty bus seats"
                        className="h-8 w-8 inline-flex items-center justify-center rounded-lg bg-[#082920] dark:bg-[#DFC082] text-white dark:text-[#041410]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#F6F2E7]/70 dark:bg-[#071D17] p-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold">Extra Hotel Beds</p>
                      <p className="text-[11px] text-[#B8924A] dark:text-[#DFC082] tabular-nums">
                        +{EXTRA_BED_RATE_SAR} SAR / bed
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setExtraBeds((v) => Math.max(0, v - 1))}
                        aria-label="Decrease extra hotel beds"
                        className="h-8 w-8 inline-flex items-center justify-center rounded-lg border bg-white dark:bg-[#0B261E]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-4 text-center text-sm font-bold tabular-nums">
                        {extraBeds}
                      </span>
                      <button
                        type="button"
                        onClick={() => setExtraBeds((v) => Math.min(4, v + 1))}
                        aria-label="Increase extra hotel beds"
                        className="h-8 w-8 inline-flex items-center justify-center rounded-lg bg-[#082920] dark:bg-[#DFC082] text-white dark:text-[#041410]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="inline-flex items-center gap-2 text-base font-semibold text-[#082920] dark:text-[#F5F1E6]">
                    <Coffee className="h-4 w-4 text-[#B8924A] dark:text-[#DFC082]" />
                    Bus Hot Beverage &amp; Refreshment Contribution
                  </h3>
                  <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5] mt-0.5">
                    Voluntary sharing checklist so flasks and snacks never go to waste.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2.5">
                    {BUS_REFRESHMENT_OPTIONS.map((opt) => {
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
                    placeholder="Other — specify (e.g. Ginger Tea, Biscuits)..."
                    className="mt-2.5 w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2.5 text-xs"
                  />
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-[#082920] dark:text-[#F5F1E6]">
                    Special Requests &amp; Seat Notes
                  </h4>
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
                    placeholder="Roommate / bus note (e.g. Keep me with br. Abdullah)..."
                    className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={seatChangeRequest}
                    onChange={(e) => setSeatChangeRequest(e.target.value)}
                    placeholder="Optional seat preference (e.g. I want front seat)"
                    className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Visual 2x2 Coach Seat Map */}
          {step === 4 && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="inline-flex items-center gap-2 text-base font-semibold text-[#082920] dark:text-[#F5F1E6]">
                  <Bus className="h-4 w-4 text-[#B8924A] dark:text-[#DFC082]" />
                  Select {totalSeatsNeeded} Coach Seat{totalSeatsNeeded > 1 ? 's' : ''} ({selectedSeats.length} / {totalSeatsNeeded} chosen)
                </h3>
                <span className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                  {passengers.length} Traveller{passengers.length > 1 ? 's' : ''}
                  {extraEmptySeats > 0 ? ` + ${extraEmptySeats} Extra Empty Seat` : ''} · 2×2 VIP Coach
                </span>
              </div>
              <CoachSeatMap
                occupiedSeatOwners={occupiedSeatOwners}
                reservedSeats={trip.reservedSeats ?? []}
                selectedSeats={selectedSeats}
                onToggleSeat={handleToggleSeat}
                maxSelectable={totalSeatsNeeded}
              />
            </div>
          )}

          {/* STEP 5: Review, Payment Method (Bus vs SNB Transfer) & Policies */}
          {step === 5 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-base font-semibold text-[#082920] dark:text-[#F5F1E6]">
                  Booking Summary &amp; WhatsApp Confirmation
                </h3>

                <div className="rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#F6F2E7] dark:bg-[#071D17] p-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Group &amp; Tier:</span>
                    <strong>{groupType} · {selectedTier?.name}</strong>
                  </div>
                  <div className="flex justify-between tabular-nums">
                    <span>Pilgrims ({passengers.length} × {perPersonSar} SAR):</span>
                    <strong>{packageSar} SAR</strong>
                  </div>
                  {extraSeatsSar > 0 && (
                    <div className="flex justify-between tabular-nums">
                      <span>Extra Empty Bus Seats ({extraEmptySeats}):</span>
                      <strong>{extraSeatsSar} SAR</strong>
                    </div>
                  )}
                  {extraBedsSar > 0 && (
                    <div className="flex justify-between tabular-nums">
                      <span>Extra Hotel Beds ({extraBeds}):</span>
                      <strong>{extraBedsSar} SAR</strong>
                    </div>
                  )}
                  <div className="flex justify-between pt-2 border-t border-[#082920]/10 font-bold text-base text-[#B8924A] dark:text-[#DFC082]">
                    <span>Total Amount Due:</span>
                    <span className="tabular-nums">{grandTotalSar} SAR</span>
                  </div>
                  <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5] pt-1">
                    Seats: {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'Auto-assigned at boarding'}
                  </p>
                </div>

                <div>
                  <label htmlFor="bk-whatsapp-confirm" className="block text-sm font-medium mb-1.5">
                    Primary Saudi Mobile / WhatsApp for Boarding Pass *
                  </label>
                  <input
                    id="bk-whatsapp-confirm"
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+966 50 123 4567"
                    className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-4 py-3 text-sm tabular-nums focus:border-[#B8924A] focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-3 rounded-xl border border-[#B8924A]/40 bg-[#EDE6D5]/60 dark:bg-[#071D17] p-3.5 cursor-pointer text-xs">
                  <input
                    type="checkbox"
                    checked={acceptedPolicy}
                    onChange={(e) => setAcceptedPolicy(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#082920] dark:accent-[#DFC082]"
                  />
                  <span>
                    I confirm all passenger names and ID photos are accurate, accept Abu Asma cancellation policy, and will report at Al Furqan Mosque by Asr Adhan (03:00 PM) without parking in front of the Masjid.
                  </span>
                </label>
              </div>

              <div className="space-y-4">
                <h3 className="text-base font-semibold text-[#082920] dark:text-[#F5F1E6]">
                  Payment Method
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {(['SNB Bank Transfer', 'Pay on the Bus'] as PaymentMethod[]).map((pm) => (
                    <button
                      key={pm}
                      type="button"
                      onClick={() => setPaymentMethod(pm)}
                      className={`rounded-xl border p-3.5 text-xs font-semibold luxury-transition ${
                        paymentMethod === pm
                          ? 'border-[#B8924A] bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                          : 'border-[#082920]/15 dark:border-[#DFC082]/20'
                      }`}
                    >
                      {pm}
                    </button>
                  ))}
                </div>

                {paymentMethod === 'SNB Bank Transfer' ? (
                  <div className="rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#F6F2E7] dark:bg-[#071D17] p-4 space-y-3">
                    <div>
                      <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                        {settings.bankName} · {settings.bankAccountName}
                      </p>
                      <div className="mt-1 flex items-center justify-between gap-2">
                        <code className="text-xs font-bold tabular-nums break-all text-[#082920] dark:text-[#DFC082]">
                          {settings.bankIban}
                        </code>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(settings.bankIban).catch(() => {});
                            setCopiedIban(true);
                            showToast('SNB IBAN copied');
                            setTimeout(() => setCopiedIban(false), 1800);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#082920] dark:bg-[#DFC082] px-2.5 py-1.5 text-[11px] font-semibold text-white dark:text-[#041410] shrink-0"
                        >
                          {copiedIban ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                          {copiedIban ? 'Copied' : 'Copy IBAN'}
                        </button>
                      </div>
                    </div>

                    <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#B8924A] bg-[#FFFFFF] dark:bg-[#0B261E] px-4 py-3 text-xs font-semibold">
                      <Upload className="h-4 w-4 text-[#B8924A]" />
                      <span>
                        {paymentSlipName
                          ? `Slip Attached: ${paymentSlipName}`
                          : 'Attach SNB Transfer Receipt (Optional now)'}
                      </span>
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          setPaymentSlipName(file.name);
                          if (file.type.startsWith('image/')) {
                            compressIdPhoto(file, 640).then(setPaymentSlipDataUrl).catch(() => {});
                          }
                        }}
                      />
                    </label>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#F6F2E7] dark:bg-[#071D17] p-4 text-xs text-[#5C6B66] dark:text-[#A9BDB5] leading-relaxed">
                    Please keep the exact SAR cash amount ready when boarding the coach at Al Furqan Mosque, Ar Rabwah. Your booking will still undergo organiser ID verification.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 6: Instant Digital Boarding Pass */}
          {step === 6 && issuedBooking && (
            <div className="rounded-3xl border border-[#B8924A]/45 bg-[#F6F2E7]/60 dark:bg-[#071D17] p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-[#082920]/20 pb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={BRAND_LOGO_URL}
                    alt="ABU ASMA"
                    className="h-12 w-12 rounded-xl object-contain bg-white border border-[#B8924A]/40"
                  />
                  <div>
                    <p className="text-xs font-bold text-[#B8924A] dark:text-[#DFC082]">
                      DIGITAL BOARDING PASS ISSUED · {issuedBooking.bookingRef}
                    </p>
                    <p className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                      RUH <PlaneTakeoff className="inline h-5 w-5 mx-1 text-[#B8924A]" /> MKK / MED
                    </p>
                  </div>
                </div>
                <EditableQR
                  id={`qr-boarding-${issuedBooking.id}`}
                  defaultPayload={JSON.stringify({
                    ref: issuedBooking.bookingRef,
                    head: issuedBooking.familyHeadName,
                    seats: issuedBooking.passengers.map((p) => p.seatNumber),
                  })}
                  title="Boarding Pass QR"
                  sizeClass="h-24 w-24"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#0B261E] p-4 space-y-1">
                  <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">Family / Group</p>
                  <p className="font-bold">{issuedBooking.familyHeadName}</p>
                  <p className="text-xs tabular-nums">{issuedBooking.mobile}</p>
                </div>
                <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#0B261E] p-4 space-y-1">
                  <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">Seats &amp; Verification</p>
                  <p className="font-bold tabular-nums">
                    {issuedBooking.passengers.map((p) => `${p.fullName.split(' ')[0]} (${p.seatNumber})`).join(', ')}
                  </p>
                  <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                    {issuedBooking.status} · {issuedBooking.verificationStatus}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    resetAndClose();
                    setActiveTab('tickets');
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-6 py-3 text-sm font-semibold text-[#F6F2E7] dark:text-[#041410]"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Open in My Tickets
                </button>
              </div>
            </div>
          )}

          {formError && (
            <div className="rounded-xl border border-red-500/40 bg-red-50 dark:bg-red-950/30 px-4 py-3 text-sm text-red-700 dark:text-red-300">
              {formError}
            </div>
          )}

          {step < 6 && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#B8924A]/35 bg-[#EDE6D5] dark:bg-[#071D17] p-5">
              <div className="space-y-1">
                <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                  {passengers.length} × {perPersonSar} SAR
                  {extraSeatsSar > 0 ? ` + ${extraSeatsSar} SAR seats` : ''}
                  {extraBedsSar > 0 ? ` + ${extraBedsSar} SAR beds` : ''}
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
                    onClick={() => setStep((prev) => (prev - 1) as 1 | 2 | 3 | 4 | 5)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#FFFFFF] dark:bg-[#0B261E] px-4 py-3 text-xs font-semibold"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                )}

                {step < 5 ? (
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
                    Submit &amp; Issue Boarding Pass
                  </button>
                )}
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
