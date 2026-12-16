import React, { useMemo, useState } from 'react';
import {
  Building2,
  Bus,
  ClipboardList,
  Copy,
  FileSpreadsheet,
  Lock,
  MessageCircle,
  Minus,
  Plus,
  RefreshCw,
  Settings2,
  ShieldCheck,
  Trash2,
  Unlock,
  Wand2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type {
  BedCapacity,
  DevSubTab,
  HotelRoomLine,
  RoomClass,
} from '../types/app';
import {
  formatHotelWhatsappMessage,
  formatWhatsappPhone,
  suggestRoomsFromBookings,
} from '../utils/calculations';
import { DevBusChartTab } from './DevBusChartTab';
import { DevFinancialLedgerTab } from './DevFinancialLedgerTab';
import { DevTripManagerTab } from './DevTripManagerTab';
import { DevVerificationTab } from './DevVerificationTab';

const ROOM_CLASSES: RoomClass[] = ['Standard room', 'Executive Suite', 'Royal Suite'];
const BED_CAPACITIES: BedCapacity[] = [
  'Single',
  'Double',
  'Triple',
  'Quadruple',
  'Quintuple',
  'Sextuple',
];

export const DevStudioView: React.FC = () => {
  const {
    t,
    devUnlocked,
    unlockDev,
    devSubTab,
    setDevSubTab,
    trips,
    bookings,
    updateBooking,
    hotelRequest,
    setHotelRequest,
    settings,
    showToast,
  } = useApp();

  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [selectedTripId, setSelectedTripId] = useState<string>(trips[0]?.id ?? 'trip-dec-24');

  const selectedTrip = trips.find((tr) => tr.id === selectedTripId) ?? trips[0];
  const tripBookings = useMemo(
    () => bookings.filter((b) => b.tripId === selectedTrip.id),
    [bookings, selectedTrip.id]
  );

  // Special Requests & Mobility Needs
  const specialNotes = useMemo(
    () =>
      tripBookings
        .filter(
          (b) =>
            b.status !== 'Cancelled' &&
            (b.specialRequest.trim().length > 0 ||
              b.wheelchairNeeded ||
              b.notReturningToRiyadh ||
              (b.extraEmptySeats ?? 0) > 0 ||
              (b.extraBeds ?? 0) > 0 ||
              (b.bringingItems?.length ?? 0) > 0 ||
              Boolean(b.bringingOther?.trim()))
        )
        .map((b) => {
          const badges: string[] = [];
          if (b.wheelchairNeeded) badges.push('Wheelchair Needed');
          if (b.notReturningToRiyadh) badges.push('One-Way (Not Returning to Riyadh)');
          if ((b.extraEmptySeats ?? 0) > 0) badges.push(`+${b.extraEmptySeats} Empty Bus Seat(s)`);
          if ((b.extraBeds ?? 0) > 0) badges.push(`+${b.extraBeds} Extra Hotel Bed(s)`);
          const contrib = [
            ...(b.bringingItems ?? []),
            ...(b.bringingOther ? [b.bringingOther] : []),
          ].filter(Boolean);
          if (contrib.length > 0) badges.push(`Bus Refreshments: ${contrib.join(', ')}`);

          return {
            id: b.id,
            ref: b.bookingRef,
            name: b.familyHeadName,
            note: b.specialRequest.trim(),
            badges,
          };
        }),
    [tripBookings]
  );

  const generatedHotelMsg = useMemo(
    () =>
      formatHotelWhatsappMessage(
        hotelRequest,
        settings.organiserName,
        settings.organiserWhatsapp
      ),
    [hotelRequest, settings.organiserName, settings.organiserWhatsapp]
  );

  const activeHotelMessage =
    hotelRequest.customMessageOverride !== null
      ? hotelRequest.customMessageOverride
      : generatedHotelMsg;

  const totalHotelRooms = hotelRequest.lines.reduce((s, l) => s + l.quantity, 0);

  // Unlock Gate
  if (!devUnlocked) {
    const handleUnlock = (e: React.FormEvent) => {
      e.preventDefault();
      if (!unlockDev(passwordInput)) {
        setAuthError('Incorrect organiser passcode. Try again.');
      } else {
        setAuthError(null);
        setPasswordInput('');
      }
    };

    return (
      <div className="mx-auto max-w-md py-12">
        <form
          onSubmit={handleUnlock}
          className="rounded-3xl border border-[#B8924A]/35 bg-[#FFFFFF] dark:bg-[#0B261E] p-8 space-y-5 shadow-md text-center"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EDE6D5] dark:bg-[#071D17] text-[#B8924A] dark:text-[#DFC082]">
            <Lock className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              Organiser Studio
            </h1>
            <p className="mt-1 text-sm text-[#5C6B66] dark:text-[#A9BDB5]">
              Enter developer passcode to unlock ID verification, financial ledger, visual bus chart, and trip manager.
            </p>
          </div>
          <input
            type="password"
            inputMode="numeric"
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            placeholder="Enter passcode"
            aria-label="Organiser passcode"
            className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-4 py-3 text-center text-lg tracking-widest tabular-nums focus:border-[#B8924A] focus:outline-none"
          />
          {authError && (
            <p className="text-xs font-medium text-red-600 dark:text-red-400">{authError}</p>
          )}
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#082920] dark:bg-[#DFC082] py-3.5 text-sm font-semibold text-[#F6F2E7] dark:text-[#041410]"
          >
            <Unlock className="h-4 w-4" />
            Unlock Studio
          </button>
        </form>
      </div>
    );
  }

  const copySpecialNotes = () => {
    const text = specialNotes
      .map(
        (n) =>
          `• ${n.name} (${n.ref}): ${[...n.badges, n.note].filter(Boolean).join(' | ')}`
      )
      .join('\n');
    navigator.clipboard?.writeText(text || 'No special requests yet.').catch(() => {});
    showToast('Special requests & mobility notes copied');
  };

  const handleSuggestRooms = () => {
    const suggested = suggestRoomsFromBookings(bookings, selectedTrip);
    setHotelRequest((prev) => ({
      ...prev,
      groupName: selectedTrip.title,
      lines: suggested,
      customMessageOverride: null,
    }));
    showToast('Suggested room breakdown calculated from manifest');
  };

  const adjustHotelLine = (lineId: string, delta: number) => {
    setHotelRequest((prev) => ({
      ...prev,
      customMessageOverride: null,
      lines: prev.lines.map((l) =>
        l.id === lineId ? { ...l, quantity: Math.max(0, l.quantity + delta) } : l
      ),
    }));
  };

  const updateHotelLine = (lineId: string, patch: Partial<HotelRoomLine>) => {
    setHotelRequest((prev) => ({
      ...prev,
      customMessageOverride: null,
      lines: prev.lines.map((l) => (l.id === lineId ? { ...l, ...patch } : l)),
    }));
  };

  const addHotelLine = () => {
    setHotelRequest((prev) => ({
      ...prev,
      customMessageOverride: null,
      lines: [
        ...prev.lines,
        {
          id: `hl-${Date.now()}`,
          quantity: 1,
          roomClass: 'Standard room',
          bedCapacity: 'Double',
        },
      ],
    }));
  };

  const removeHotelLine = (lineId: string) => {
    setHotelRequest((prev) => ({
      ...prev,
      customMessageOverride: null,
      lines: prev.lines.filter((l) => l.id !== lineId),
    }));
  };

  const subTabs: Array<{ id: DevSubTab; label: string; icon: React.ReactNode }> = [
    { id: 'verification', label: '1. ID Verification', icon: <ShieldCheck className="h-4 w-4" /> },
    { id: 'ledger', label: '2. Financial Ledger', icon: <FileSpreadsheet className="h-4 w-4" /> },
    { id: 'bus', label: '3. Visual Bus Chart', icon: <Bus className="h-4 w-4" /> },
    { id: 'requests', label: '4. Special Requests', icon: <ClipboardList className="h-4 w-4" /> },
    { id: 'hotel', label: '5. Hotel Room Request', icon: <Building2 className="h-4 w-4" /> },
    { id: 'trips', label: '6. Trips & Google Sync', icon: <Settings2 className="h-4 w-4" /> },
  ];

  return (
    <div className="space-y-8 pb-14">
      {/* Header + Trip Selector */}
      <div className="no-print flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
            Persistent Organiser Operations · Live Inline Edit Enabled
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#082920] dark:text-[#F5F1E6]">
            {t.sections.devTitle}
          </h1>
        </div>

        <label className="flex items-center gap-2 text-xs font-semibold">
          <span>Active Trip:</span>
          <select
            value={selectedTrip.id}
            onChange={(e) => setSelectedTripId(e.target.value)}
            className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2.5 text-xs font-semibold"
          >
            {trips.map((tr) => (
              <option key={tr.id} value={tr.id}>
                {tr.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* 6 Sub-Tab Navigation */}
      <div className="no-print flex flex-wrap gap-2 rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#EDE6D5]/70 dark:bg-[#071D17] p-1.5">
        {subTabs.map((tab) => {
          const active = devSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setDevSubTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap luxury-transition ${
                active
                  ? 'bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410] shadow-xs'
                  : 'text-[#5C6B66] dark:text-[#A9BDB5] hover:text-[#082920] dark:hover:text-[#F5F1E6]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: BOOKING & ID VERIFICATION QUEUE */}
      {devSubTab === 'verification' && (
        <DevVerificationTab selectedTrip={selectedTrip} tripBookings={tripBookings} />
      )}

      {/* TAB 2: FINANCIAL PAYMENT LEDGER */}
      {devSubTab === 'ledger' && <DevFinancialLedgerTab selectedTrip={selectedTrip} />}

      {/* TAB 3: VISUAL BUS SEATING CHART & REARRANGER */}
      {devSubTab === 'bus' && (
        <DevBusChartTab selectedTrip={selectedTrip} tripBookings={tripBookings} />
      )}

      {/* TAB 4: SPECIAL REQUESTS & NEEDS */}
      {devSubTab === 'requests' && (
        <section className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-8 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                Special Requests, Mobility &amp; Bus Refreshments
              </h2>
              <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                Wheelchair needs, one-way travel flags, extra seats/beds, voluntary bus drinks, and custom room notes.
              </p>
            </div>
            <button
              type="button"
              onClick={copySpecialNotes}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8924A] px-4 py-2.5 text-xs font-semibold text-[#B8924A] dark:text-[#DFC082] hover:bg-[#B8924A]/10"
            >
              <Copy className="h-4 w-4" />
              Copy All
            </button>
          </div>

          {specialNotes.length === 0 ? (
            <p className="text-sm text-[#5C6B66] dark:text-[#A9BDB5]">
              No special requests, mobility flags, or refreshment notes recorded for this trip.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {specialNotes.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#082920]/10 dark:border-[#DFC082]/15 bg-[#F6F2E7] dark:bg-[#071D17] p-5 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-bold text-[#B8924A] dark:text-[#DFC082]">
                      {item.name} · <span className="tabular-nums">{item.ref}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        updateBooking(item.id, {
                          specialRequest: '',
                          wheelchairNeeded: false,
                          notReturningToRiyadh: false,
                          bringingItems: [],
                          bringingOther: '',
                        });
                        showToast(`Cleared special request note for ${item.name}`);
                      }}
                      aria-label={`Delete special request for ${item.name}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-400/35 px-2.5 py-1 text-[11px] font-semibold text-red-700 dark:text-red-400"
                    >
                      <Trash2 className="h-3 w-3" />
                      Delete
                    </button>
                  </div>

                  {item.badges.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {item.badges.map((badge) => (
                        <span
                          key={badge}
                          className="rounded-lg bg-[#EDE6D5] dark:bg-[#0B261E] px-2.5 py-1 text-[11px] font-semibold text-[#082920] dark:text-[#DFC082]"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  )}

                  {item.note && (
                    <p className="text-sm text-[#082920] dark:text-[#F5F1E6]">{item.note}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 5: HOTEL ROOM REQUEST WHATSAPP GENERATOR */}
      {devSubTab === 'hotel' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-7 rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-7 space-y-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                  Hotel Room Request Builder
                </h2>
                <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                  All changes auto-save so switching tabs never resets your draft.
                </p>
              </div>
              <button
                type="button"
                onClick={handleSuggestRooms}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8924A] px-3.5 py-2 text-xs font-semibold text-[#B8924A] dark:text-[#DFC082] hover:bg-[#B8924A]/10"
              >
                <Wand2 className="h-3.5 w-3.5" />
                Suggest from bookings
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="hotel-name-input" className="text-xs font-semibold">
                    Hotel Name
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setHotelRequest((p) => ({
                        ...p,
                        hotelName:
                          p.hotelName === 'Le Méridien Towers Makkah'
                            ? 'Saja Makkah'
                            : 'Le Méridien Towers Makkah',
                      }))
                    }
                    className="text-[11px] font-semibold text-[#B8924A] dark:text-[#DFC082] underline"
                  >
                    Switch to{' '}
                    {hotelRequest.hotelName === 'Le Méridien Towers Makkah'
                      ? 'Saja Makkah'
                      : 'Le Méridien Towers'}
                  </button>
                </div>
                <input
                  id="hotel-name-input"
                  type="text"
                  value={hotelRequest.hotelName}
                  onChange={(e) =>
                    setHotelRequest((p) => ({ ...p, hotelName: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label htmlFor="hotel-wa-input" className="block text-xs font-semibold mb-1.5">
                  Hotel WhatsApp Number
                </label>
                <input
                  id="hotel-wa-input"
                  type="tel"
                  value={hotelRequest.hotelWhatsapp}
                  onChange={(e) =>
                    setHotelRequest((p) => ({ ...p, hotelWhatsapp: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2.5 text-sm tabular-nums"
                />
              </div>

              <div>
                <label htmlFor="hotel-date-input" className="block text-xs font-semibold mb-1.5">
                  Request Date Label
                </label>
                <input
                  id="hotel-date-input"
                  type="text"
                  value={hotelRequest.requestDateLabel}
                  onChange={(e) =>
                    setHotelRequest((p) => ({
                      ...p,
                      requestDateLabel: e.target.value,
                      customMessageOverride: null,
                    }))
                  }
                  className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="hotel-group-input" className="block text-xs font-semibold mb-1.5">
                  Group / Trip Name
                </label>
                <input
                  id="hotel-group-input"
                  type="text"
                  value={hotelRequest.groupName}
                  onChange={(e) =>
                    setHotelRequest((p) => ({
                      ...p,
                      groupName: e.target.value,
                      customMessageOverride: null,
                    }))
                  }
                  className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            {/* Room Lines */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[#082920] dark:text-[#F5F1E6]">
                  Room Lines · Total:{' '}
                  <span className="tabular-nums text-[#B8924A] dark:text-[#DFC082]">
                    {totalHotelRooms} Rooms
                  </span>
                </p>
                <button
                  type="button"
                  onClick={addHotelLine}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 px-3 py-1.5 text-xs font-semibold"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add room line
                </button>
              </div>

              <div className="space-y-2.5">
                {hotelRequest.lines.map((line) => (
                  <div
                    key={line.id}
                    className="grid grid-cols-1 sm:grid-cols-[120px_1fr_1fr_40px] items-center gap-2.5 rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/18 bg-[#F6F2E7]/70 dark:bg-[#071D17] p-3"
                  >
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => adjustHotelLine(line.id, -1)}
                        aria-label="Decrease room quantity"
                        className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-[#082920]/20 dark:border-[#DFC082]/25 bg-white dark:bg-[#0B261E]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-bold tabular-nums">
                        {line.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustHotelLine(line.id, 1)}
                        aria-label="Increase room quantity"
                        className="h-8 w-8 inline-flex items-center justify-center rounded-lg bg-[#082920] dark:bg-[#DFC082] text-white dark:text-[#041410]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <select
                      value={line.roomClass}
                      onChange={(e) =>
                        updateHotelLine(line.id, {
                          roomClass: e.target.value as RoomClass,
                        })
                      }
                      aria-label="Room class"
                      className="rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-xs font-semibold"
                    >
                      {ROOM_CLASSES.map((rc) => (
                        <option key={rc} value={rc}>
                          {rc}
                        </option>
                      ))}
                    </select>

                    <select
                      value={line.bedCapacity}
                      onChange={(e) =>
                        updateHotelLine(line.id, {
                          bedCapacity: e.target.value as BedCapacity,
                        })
                      }
                      aria-label="Bed capacity"
                      className="rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-xs font-semibold"
                    >
                      {BED_CAPACITIES.map((bc) => (
                        <option key={bc} value={bc}>
                          {bc}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => removeHotelLine(line.id)}
                      aria-label="Remove room line"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#5C6B66] hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="lg:col-span-5 rounded-3xl border border-[#B8924A]/40 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                WhatsApp Message Preview
              </h3>
              {hotelRequest.customMessageOverride !== null && (
                <button
                  type="button"
                  onClick={() =>
                    setHotelRequest((p) => ({ ...p, customMessageOverride: null }))
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#B8924A] dark:text-[#DFC082]"
                >
                  <RefreshCw className="h-3 w-3" />
                  Sync from lines
                </button>
              )}
            </div>

            <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
              Target Hotel: <strong>{hotelRequest.hotelName}</strong> ({hotelRequest.hotelWhatsapp})
            </p>

            <textarea
              rows={12}
              value={activeHotelMessage}
              onChange={(e) =>
                setHotelRequest((p) => ({
                  ...p,
                  customMessageOverride: e.target.value,
                }))
              }
              aria-label="Editable hotel WhatsApp message"
              className="w-full rounded-2xl border border-[#082920]/15 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] p-4 text-xs sm:text-sm leading-relaxed focus:border-[#B8924A] focus:outline-none"
            />

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(activeHotelMessage).catch(() => {});
                  showToast('Hotel request copied');
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 py-3 text-xs font-semibold"
              >
                <Copy className="h-4 w-4" />
                Copy
              </button>
              <a
                href={`https://wa.me/${formatWhatsappPhone(
                  hotelRequest.hotelWhatsapp
                )}?text=${encodeURIComponent(activeHotelMessage)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#082920] dark:bg-[#DFC082] py-3 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
              >
                <MessageCircle className="h-4 w-4" />
                Send on WhatsApp
              </a>
            </div>
          </section>
        </div>
      )}

      {/* TAB 6: TRIP MANAGER & GOOGLE SYNC */}
      {devSubTab === 'trips' && (
        <DevTripManagerTab
          selectedTrip={selectedTrip}
          tripBookings={tripBookings}
          setSelectedTripId={setSelectedTripId}
        />
      )}
    </div>
  );
};
