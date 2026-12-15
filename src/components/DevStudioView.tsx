import React, { useMemo, useState } from 'react';
import {
  Lock,
  Unlock,
  Users,
  Utensils,
  Building2,
  Database,
  Check,
  Copy,
  Download,
  Upload,
  Printer,
  Plus,
  Minus,
  Trash2,
  Wand2,
  MessageCircle,
  ArrowLeftRight,
  X,
  RefreshCw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type {
  BedCapacity,
  Booking,
  BookingStatus,
  DevSubTab,
  HotelRoomLine,
  RoomClass,
  SeatChangeRequestItem,
} from '../types/app';
import {
  aggregateFoodMatrix,
  calculateBookingPackageTotal,
  formatHotelWhatsappMessage,
  formatWhatsappPhone,
  parseCsvToBookings,
  suggestRoomsFromBookings,
} from '../utils/calculations';
import { CoachSeatMap } from './CoachSeatMap';

const ROOM_CLASSES: RoomClass[] = ['Standard room', 'Executive Suite', 'Royal Suite'];
const BED_CAPACITIES: BedCapacity[] = [
  'Single',
  'Double',
  'Triple',
  'Quadruple',
  'Quintuple',
  'Sextuple',
];
const STATUS_OPTIONS: BookingStatus[] = [
  'Confirmed',
  'Pending Payment',
  'Slip Uploaded',
  'Cancelled',
];

export const DevStudioView: React.FC = () => {
  const {
    t,
    devUnlocked,
    unlockDev,
    lockDev,
    devSubTab,
    setDevSubTab,
    trips,
    meals,
    toggleTripMeal,
    bookings,
    updateBooking,
    updateBookingStatus,
    swapSeat,
    importBookings,
    seatRequests,
    markSeatRequestDone,
    hotelRequest,
    setHotelRequest,
    settings,
    updateSettings,
    exportFullBackupJson,
    importFullBackupJson,
    showToast,
  } = useApp();

  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  // Selected trip filter for Manifest & Food Report
  const [selectedTripId, setSelectedTripId] = useState<string>(trips[0]?.id ?? 'trip-dec-24');
  const [showMealCustomizer, setShowMealCustomizer] = useState(false);

  // Interactive Seat Swapper Modal state
  const [swapModalRequest, setSwapModalRequest] = useState<SeatChangeRequestItem | null>(null);
  const [activeSwapPassengerId, setActiveSwapPassengerId] = useState<string>('');

  // CSV paste/import state
  const [csvPaste, setCsvPaste] = useState('');
  const [isImportingCsv, setIsImportingCsv] = useState(false);

  // New dev password input
  const [newPasswordInput, setNewPasswordInput] = useState(settings.devPassword);

  const selectedTrip = trips.find((tr) => tr.id === selectedTripId) ?? trips[0];
  const tripBookings = useMemo(
    () => bookings.filter((b) => b.tripId === selectedTrip.id),
    [bookings, selectedTrip.id]
  );

  const occupiedSeatOwners = useMemo(() => {
    const map: Record<string, string> = {};
    tripBookings
      .filter((b) => b.status !== 'Cancelled')
      .forEach((b) => {
        b.passengers.forEach((p) => {
          if (p.seatNumber && p.seatNumber !== 'Unassigned') {
            map[p.seatNumber] = p.fullName;
          }
        });
      });
    return map;
  }, [tripBookings]);

  const enabledTripMeals = useMemo(
    () => meals.filter((m) => selectedTrip.enabledMealIds.includes(m.id)),
    [meals, selectedTrip.enabledMealIds]
  );

  const foodReport = useMemo(
    () => aggregateFoodMatrix(bookings, enabledTripMeals, selectedTrip.id),
    [bookings, enabledTripMeals, selectedTrip.id]
  );

  const specialNotes = useMemo(
    () =>
      tripBookings
        .filter((b) => b.specialRequest.trim().length > 0 && b.status !== 'Cancelled')
        .map((b) => ({
          id: b.id,
          ref: b.bookingRef,
          name: b.familyHeadName,
          note: b.specialRequest.trim(),
        })),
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
              Enter developer passcode to unlock live editing, manifest controls, food reports, and hotel requests.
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

  // Helpers for Manifest CSV export
  const exportManifestCsv = () => {
    const header = [
      'Ref',
      'Family Name',
      'Mobile',
      'Emergency Contact',
      'Room Tier',
      'Bed Pref',
      'Travellers (Category / Nationality / Visa / ID)',
      'Seats',
      'Flask / Bringing to Bus',
      'Status',
      'Total SAR',
      'Special Request',
      'Organiser Reply',
    ];
    const rows = tripBookings.map((b) => {
      const total = calculateBookingPackageTotal(b, selectedTrip, meals).grandTotalSar;
      const tier = selectedTrip.roomTiers.find((r) => r.id === b.roomTierId)?.name ?? '';
      const bringing = [
        b.flaskContribution,
        ...(b.bringingItems ?? []),
        ...(b.bringingOther ? [b.bringingOther] : []),
      ]
        .filter((v) => v && v !== 'None')
        .join(', ');
      return [
        b.bookingRef,
        b.familyHeadName,
        b.mobile,
        b.emergencyContact ?? '',
        tier,
        b.bedPreference === 'Other' ? b.bedPreferenceOther || 'Other' : b.bedPreference ?? '',
        b.passengers
          .map(
            (p) =>
              `${p.fullName} (${p.category || p.gender}${p.nationality ? ', ' + p.nationality : ''}${p.visaType ? ', ' + p.visaType : ''}${p.idOrIqama ? ', ID:' + p.idOrIqama : ''})`
          )
          .join(' | '),
        b.passengers.map((p) => p.seatNumber).join(' '),
        bringing || 'None',
        b.status,
        String(total),
        b.specialRequest,
        b.organiserReply ?? '',
      ]
        .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
        .join(',');
    });
    const csv = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `abu-asma-manifest-${selectedTrip.id}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Manifest CSV exported');
  };

  const copySpecialNotes = () => {
    const text = specialNotes
      .map((n) => `• ${n.name} (${n.ref}): ${n.note}`)
      .join('\n');
    navigator.clipboard?.writeText(text || 'No special requests yet.').catch(() => {});
    showToast('Special requests copied');
  };

  const openRearrangeModal = (req: SeatChangeRequestItem) => {
    const bk = bookings.find((b) => b.id === req.bookingId);
    setSwapModalRequest(req);
    setActiveSwapPassengerId(bk?.passengers[0]?.id ?? '');
  };

  const handleSeatSwapClick = (targetSeat: string) => {
    if (!swapModalRequest || !activeSwapPassengerId) return;
    swapSeat(swapModalRequest.bookingId, activeSwapPassengerId, targetSeat);
    showToast(`Seat updated to ${targetSeat}`);
  };

  const handleFetchCsv = async () => {
    if (!settings.googleSheetCsvUrl) return;
    setIsImportingCsv(true);
    try {
      const resp = await fetch(settings.googleSheetCsvUrl);
      if (!resp.ok) throw new Error('Fetch failed');
      const text = await resp.text();
      const imported = parseCsvToBookings(text, selectedTrip.id);
      if (imported.length === 0) throw new Error('No rows parsed');
      importBookings(imported);
      showToast(`Imported ${imported.length} rows from Google Sheet CSV`);
    } catch {
      showToast('Could not fetch remote CSV URL directly — paste CSV rows below to import');
    } finally {
      setIsImportingCsv(false);
    }
  };

  const handlePasteCsvImport = () => {
    const parsed = parseCsvToBookings(csvPaste, selectedTrip.id);
    if (parsed.length === 0) {
      showToast('Paste valid CSV rows including a header line');
      return;
    }
    importBookings(parsed);
    setCsvPaste('');
    showToast(`Imported ${parsed.length} bookings into manifest`);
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
    { id: 'manifest', label: 'Live Manifest, Bus & Requests', icon: <Users className="h-4 w-4" /> },
    { id: 'food', label: 'Food List (Orders by Family)', icon: <Utensils className="h-4 w-4" /> },
    { id: 'hotel', label: 'Hotel Room Request', icon: <Building2 className="h-4 w-4" /> },
    { id: 'sync', label: 'Google Forms/Sheets & Bank Sync', icon: <Database className="h-4 w-4" /> },
  ];

  const swapTargetBooking: Booking | undefined = swapModalRequest
    ? bookings.find((b) => b.id === swapModalRequest.bookingId)
    : undefined;

  return (
    <div className="space-y-8 pb-14">
      {/* Header + Trip Selector */}
      <div className="no-print flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
            Persistent Organiser Operations · Live Edit Enabled
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#082920] dark:text-[#F5F1E6]">
            {t.sections.devTitle}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs font-semibold">
            <span>Trip:</span>
            <select
              value={selectedTripId}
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
      </div>

      {/* 4 Sub-Tab Bar */}
      <div className="no-print flex flex-wrap gap-2 rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#EDE6D5]/70 dark:bg-[#071D17] p-1.5">
        {subTabs.map((tab) => {
          const active = devSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setDevSubTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap luxury-transition ${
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

      {/* TAB 1: LIVE MANIFEST, BUS & REQUESTS */}
      {devSubTab === 'manifest' && (
        <div className="space-y-8">
          {/* Seat Change Requests Queue + Special Requests & Needs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Seat Change Requests Queue */}
            <section className="lg:col-span-6 rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                  Seat Change Requests Queue
                </h2>
                <span className="text-xs font-semibold tabular-nums text-[#B8924A] dark:text-[#DFC082]">
                  {seatRequests.filter((r) => r.status === 'Open').length} Open
                </span>
              </div>

              {seatRequests.length === 0 ? (
                <p className="text-sm text-[#5C6B66] dark:text-[#A9BDB5]">
                  No seat change requests right now.
                </p>
              ) : (
                <div className="space-y-3">
                  {seatRequests.map((req) => (
                    <div
                      key={req.id}
                      className="rounded-2xl border border-[#082920]/10 dark:border-[#DFC082]/15 bg-[#F6F2E7] dark:bg-[#071D17] p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-bold text-[#082920] dark:text-[#F5F1E6]">
                            {req.pilgrimName}{' '}
                            <span className="tabular-nums text-xs font-medium text-[#5C6B66] dark:text-[#A9BDB5]">
                              ({req.bookingRef})
                            </span>
                          </p>
                          <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5] tabular-nums">
                            Current seats: {req.currentSeats.join(', ')}
                          </p>
                        </div>
                        <span
                          className={`text-xs font-bold ${
                            req.status === 'Done'
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-amber-700 dark:text-amber-300'
                          }`}
                        >
                          {req.status}
                        </span>
                      </div>
                      <p className="text-sm italic text-[#082920] dark:text-[#F5F1E6]">
                        “{req.note}”
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => openRearrangeModal(req)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-3.5 py-2 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
                        >
                          <ArrowLeftRight className="h-3.5 w-3.5" />
                          Rearrange seats
                        </button>
                        {req.status !== 'Done' && (
                          <button
                            type="button"
                            onClick={() => {
                              markSeatRequestDone(req.id);
                              showToast('Marked seat request done');
                            }}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 px-3.5 py-2 text-xs font-semibold"
                          >
                            <Check className="h-3.5 w-3.5" />
                            Mark done
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Special Requests & Needs Consolidated Card */}
            <section className="lg:col-span-6 rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                  Special Requests &amp; Needs
                </h2>
                <button
                  type="button"
                  onClick={copySpecialNotes}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8924A] px-3.5 py-2 text-xs font-semibold text-[#B8924A] dark:text-[#DFC082] hover:bg-[#B8924A]/10"
                >
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </button>
              </div>
              <div className="space-y-2.5">
                {specialNotes.length === 0 ? (
                  <p className="text-sm text-[#5C6B66] dark:text-[#A9BDB5]">
                    No special room, bus, or late check-out notes recorded yet.
                  </p>
                ) : (
                  specialNotes.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-[#082920]/10 dark:border-[#DFC082]/15 bg-[#F6F2E7] dark:bg-[#071D17] p-4"
                    >
                      <p className="text-xs font-semibold text-[#B8924A] dark:text-[#DFC082]">
                        {item.name} · <span className="tabular-nums">{item.ref}</span>
                      </p>
                      <p className="mt-1 text-sm text-[#082920] dark:text-[#F5F1E6]">{item.note}</p>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>

          {/* Interactive Coach Bus Overview */}
          <section className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                Coach Bus Seat Overview ({Object.keys(occupiedSeatOwners).length} / 45 Occupied)
              </h2>
              <span className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                Hover any seat to view pilgrim name
              </span>
            </div>
            <CoachSeatMap
              occupiedSeatOwners={occupiedSeatOwners}
              selectedSeats={[]}
              onToggleSeat={() => {}}
            />
          </section>

          {/* Clean Manifest Table */}
          <section className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                Pilgrim Manifest ({tripBookings.length} Families)
              </h2>
              <button
                type="button"
                onClick={exportManifestCsv}
                className="inline-flex items-center gap-2 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-4 py-2.5 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
              >
                <Download className="h-4 w-4" />
                Export CSV
              </button>
            </div>

            <div className="overflow-x-auto luxury-scroll rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/15">
              <table className="w-full text-start border-collapse">
                <thead>
                  <tr className="bg-[#EDE6D5] dark:bg-[#071D17] text-xs font-semibold text-[#082920] dark:text-[#DFC082]">
                    <th className="px-4 py-3 text-start whitespace-nowrap">Name &amp; Ref</th>
                    <th className="px-4 py-3 text-start whitespace-nowrap">Traveller(s)</th>
                    <th className="px-4 py-3 text-start whitespace-nowrap">Seat</th>
                    <th className="px-4 py-3 text-start whitespace-nowrap">Status</th>
                    <th className="px-4 py-3 text-start whitespace-nowrap">Total (SAR)</th>
                    <th className="px-4 py-3 text-start whitespace-nowrap">Organiser Reply</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#082920]/10 dark:divide-[#DFC082]/15 text-sm">
                  {tripBookings.map((b) => {
                    const total = calculateBookingPackageTotal(b, selectedTrip, meals).grandTotalSar;
                    return (
                      <tr key={b.id} className="hover:bg-[#F6F2E7]/60 dark:hover:bg-[#071D17]/50">
                        <td className="px-4 py-3 align-top min-w-[210px]">
                          <input
                            type="text"
                            value={b.familyHeadName}
                            onChange={(e) =>
                              updateBooking(b.id, { familyHeadName: e.target.value })
                            }
                            aria-label={`Family name for ${b.bookingRef}`}
                            className="w-full rounded-lg border border-transparent hover:border-[#082920]/15 focus:border-[#B8924A] bg-transparent px-2 py-1 font-semibold focus:outline-none"
                          />
                          <div className="mt-1 flex items-center gap-2 px-2 text-xs text-[#5C6B66] dark:text-[#A9BDB5] tabular-nums">
                            <span>{b.bookingRef}</span>
                            <span>·</span>
                            <span>{b.mobile}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 align-top min-w-[230px]">
                          <div className="space-y-1">
                            {b.passengers.map((p) => (
                              <div key={p.id} className="text-xs sm:text-sm whitespace-nowrap">
                                <span className="font-medium">{p.fullName}</span>{' '}
                                <span className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                                  ({p.category || p.gender}
                                  {p.nationality ? ` · ${p.nationality}` : ''}
                                  {p.idOrIqama ? ` · ${p.idOrIqama}` : ''})
                                </span>
                              </div>
                            ))}
                            {(b.bringingItems?.length || b.bringingOther) && (
                              <p className="text-[11px] text-[#B8924A] dark:text-[#DFC082]">
                                Bus: {[...(b.bringingItems ?? []), ...(b.bringingOther ? [b.bringingOther] : [])].join(', ')}
                              </p>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3 align-top whitespace-nowrap tabular-nums font-semibold">
                          {b.passengers.map((p) => p.seatNumber).join(', ')}
                        </td>
                        <td className="px-4 py-3 align-top whitespace-nowrap">
                          <select
                            value={b.status}
                            onChange={(e) =>
                              updateBookingStatus(b.id, e.target.value as BookingStatus)
                            }
                            aria-label={`Booking status for ${b.familyHeadName}`}
                            className="rounded-lg border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-2.5 py-1.5 text-xs font-semibold"
                          >
                            {STATUS_OPTIONS.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-3 align-top whitespace-nowrap tabular-nums font-bold text-[#B8924A] dark:text-[#DFC082]">
                          {total} SAR
                        </td>
                        <td className="px-4 py-3 align-top min-w-[230px]">
                          <input
                            type="text"
                            value={b.organiserReply ?? ''}
                            onChange={(e) =>
                              updateBooking(b.id, { organiserReply: e.target.value })
                            }
                            placeholder="Write reply for pilgrim ticket..."
                            aria-label={`Organiser reply for ${b.familyHeadName}`}
                            className="w-full rounded-lg border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#F6F2E7]/70 dark:bg-[#041410]/70 px-3 py-1.5 text-xs focus:border-[#B8924A] focus:outline-none"
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: FOOD LIST (ORDERS BY FAMILY) REPORT & CUSTOMIZER */}
      {devSubTab === 'food' && (
        <div className="space-y-8 print-only-full">
          {/* Actions Bar */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                Food List &amp; Kitchen Orders
              </h2>
              <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                Plate counts per meal and family-by-family catering matrix for {selectedTrip.title}.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setShowMealCustomizer((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8924A] px-4 py-2.5 text-xs font-semibold text-[#B8924A] dark:text-[#DFC082]"
              >
                <Utensils className="h-4 w-4" />
                Customise Meals for Trip
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-4 py-2.5 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
              >
                <Printer className="h-4 w-4" />
                Print / Save PDF Food List
              </button>
            </div>
          </div>

          {/* Customise Meals for Trip Toggle Panel */}
          {showMealCustomizer && (
            <section className="no-print rounded-3xl border border-[#B8924A]/40 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4">
              <h3 className="font-display text-xl font-bold">
                Enable / Disable Meals for {selectedTrip.title}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {meals.map((meal) => {
                  const enabled = selectedTrip.enabledMealIds.includes(meal.id);
                  return (
                    <label
                      key={meal.id}
                      className={`flex items-start gap-2.5 rounded-xl border p-3 cursor-pointer text-xs ${
                        enabled
                          ? 'border-[#B8924A] bg-[#EDE6D5]/70 dark:bg-[#071D17]'
                          : 'border-[#082920]/12 dark:border-[#DFC082]/15 opacity-60'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={enabled}
                        onChange={() => toggleTripMeal(selectedTrip.id, meal.id)}
                        className="mt-0.5 accent-[#082920] dark:accent-[#DFC082]"
                      />
                      <div>
                        <p className="font-semibold">
                          {meal.dayLabel} · {meal.city}
                        </p>
                        <p className="text-[#5C6B66] dark:text-[#A9BDB5]">
                          {meal.name} ({meal.price} SAR)
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </section>
          )}

          {/* Top Summary KPI Cards */}
          <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {enabledTripMeals.map((meal) => (
              <div
                key={meal.id}
                className="rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-4 shadow-xs"
              >
                <p className="text-[11px] text-[#5C6B66] dark:text-[#A9BDB5] truncate">
                  {meal.dayLabel} · {meal.city}
                </p>
                <p className="text-xs font-semibold text-[#082920] dark:text-[#F5F1E6] truncate">
                  {meal.name}
                </p>
                <p className="mt-2 font-display text-3xl font-bold tabular-nums text-[#082920] dark:text-[#DFC082]">
                  {foodReport.totalsByMealId[meal.id] || 0}
                </p>
              </div>
            ))}
            <div className="rounded-2xl border border-[#B8924A]/50 bg-[#082920] dark:bg-[#DFC082] p-4 text-[#F6F2E7] dark:text-[#041410] shadow-xs">
              <p className="text-[11px] opacity-80">Total Food Revenue</p>
              <p className="text-xs font-semibold">{foodReport.totalPlates} Total Plates</p>
              <p className="mt-2 font-display text-3xl font-bold tabular-nums">
                {foodReport.totalFoodAmountSar} SAR
              </p>
            </div>
          </section>

          {/* Orders by Family Matrix Table */}
          <section className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm">
            <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              Orders by Family — {selectedTrip.title}
            </h3>
            <div className="overflow-x-auto luxury-scroll rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/15">
              <table className="print-table w-full text-start border-collapse">
                <thead>
                  <tr className="bg-[#EDE6D5] dark:bg-[#071D17] text-xs font-semibold text-[#082920] dark:text-[#DFC082]">
                    <th className="px-4 py-3 text-start whitespace-nowrap">#</th>
                    <th className="px-4 py-3 text-start whitespace-nowrap">Name</th>
                    <th className="px-4 py-3 text-start whitespace-nowrap">Mobile</th>
                    {enabledTripMeals.map((m) => (
                      <th key={m.id} className="px-4 py-3 text-center whitespace-nowrap">
                        {m.shortLabel}
                      </th>
                    ))}
                    <th className="px-4 py-3 text-end whitespace-nowrap">Total Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#082920]/10 dark:divide-[#DFC082]/15 text-sm">
                  {foodReport.familyRows.map((row, idx) => (
                    <tr key={row.bookingId}>
                      <td className="px-4 py-3 whitespace-nowrap tabular-nums">{idx + 1}</td>
                      <td className="px-4 py-3 whitespace-nowrap font-semibold">
                        {row.familyHeadName}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap tabular-nums text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                        {row.mobile}
                      </td>
                      {enabledTripMeals.map((m) => (
                        <td
                          key={m.id}
                          className="px-4 py-3 text-center whitespace-nowrap tabular-nums"
                        >
                          {row.quantities[m.id] || 0}
                        </td>
                      ))}
                      <td className="px-4 py-3 text-end whitespace-nowrap tabular-nums font-bold text-[#B8924A] dark:text-[#DFC082]">
                        {row.totalAmountSar} SAR
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-[#082920] text-[#F6F2E7] dark:bg-[#041410] dark:text-[#DFC082] font-bold text-sm">
                    <td className="px-4 py-3.5 whitespace-nowrap" colSpan={3}>
                      TOTAL
                    </td>
                    {enabledTripMeals.map((m) => (
                      <td
                        key={m.id}
                        className="px-4 py-3.5 text-center whitespace-nowrap tabular-nums"
                      >
                        {foodReport.totalsByMealId[m.id] || 0}
                      </td>
                    ))}
                    <td className="px-4 py-3.5 text-end whitespace-nowrap tabular-nums">
                      {foodReport.totalFoodAmountSar} SAR
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: HOTEL ROOM REQUEST WHATSAPP GENERATOR (PERSISTENT STATE) */}
      {devSubTab === 'hotel' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Persistent Controls & Room Line Builder */}
          <section className="lg:col-span-7 rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-7 space-y-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                  Hotel Room Request Builder
                </h2>
                <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                  All changes auto-save to your browser so leaving this tab never resets your draft.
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

          {/* Right: Live Editable WhatsApp Message Box */}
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

      {/* TAB 4: GOOGLE FORMS/SHEETS & BANK SYNC */}
      {devSubTab === 'sync' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Organiser, Bank & Passcode */}
          <section className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm">
            <h2 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              Organiser, SNB Bank &amp; Security
            </h2>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Organiser Name</label>
                <input
                  type="text"
                  value={settings.organiserName}
                  onChange={(e) => updateSettings({ organiserName: e.target.value })}
                  className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Organiser WhatsApp</label>
                <input
                  type="text"
                  value={settings.organiserWhatsapp}
                  onChange={(e) => updateSettings({ organiserWhatsapp: e.target.value })}
                  className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2.5 text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">SNB Account Name</label>
                <input
                  type="text"
                  value={settings.bankAccountName}
                  onChange={(e) => updateSettings({ bankAccountName: e.target.value })}
                  className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">SNB IBAN</label>
                <input
                  type="text"
                  value={settings.bankIban}
                  onChange={(e) => updateSettings({ bankIban: e.target.value })}
                  className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2.5 text-sm tabular-nums"
                />
              </div>
              <div className="pt-2 border-t border-[#082920]/10 dark:border-[#DFC082]/15">
                <label className="block text-xs font-semibold mb-1">Change Dev Password</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newPasswordInput}
                    onChange={(e) => setNewPasswordInput(e.target.value)}
                    className="flex-1 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2 text-sm tabular-nums"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (newPasswordInput.trim()) {
                        updateSettings({ devPassword: newPasswordInput.trim() });
                        showToast('Dev password updated');
                      }
                    }}
                    className="rounded-xl bg-[#082920] dark:bg-[#DFC082] px-4 py-2 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
                  >
                    Update
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Google Forms, Google Sheets CSV & JSON Backup */}
          <section className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm">
            <h2 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              Google Forms / Sheets &amp; JSON Backup
            </h2>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Google Form Submission Action URL (docs.google.com)
                </label>
                <input
                  type="url"
                  value={settings.googleFormActionUrl}
                  onChange={(e) => updateSettings({ googleFormActionUrl: e.target.value })}
                  className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {Object.entries(settings.googleFormEntries).map(([key, val]) => (
                  <div key={key}>
                    <label className="block text-[10px] font-semibold text-[#5C6B66] dark:text-[#A9BDB5] mb-0.5">
                      {key}
                    </label>
                    <input
                      type="text"
                      value={val}
                      onChange={(e) =>
                        updateSettings({
                          googleFormEntries: {
                            ...settings.googleFormEntries,
                            [key]: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-lg border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#F6F2E7] dark:bg-[#041410] px-2.5 py-1.5 text-xs tabular-nums"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Published Google Sheet CSV URL (docs.google.com)
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={settings.googleSheetCsvUrl}
                    onChange={(e) => updateSettings({ googleSheetCsvUrl: e.target.value })}
                    className="flex-1 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2 text-xs"
                  />
                  <button
                    type="button"
                    disabled={isImportingCsv}
                    onClick={handleFetchCsv}
                    className="rounded-xl border border-[#B8924A] px-3.5 py-2 text-xs font-semibold text-[#B8924A] dark:text-[#DFC082] whitespace-nowrap"
                  >
                    {isImportingCsv ? 'Syncing...' : 'Sync URL'}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Quick Paste Google Sheet CSV Rows
                </label>
                <textarea
                  rows={2}
                  value={csvPaste}
                  onChange={(e) => setCsvPaste(e.target.value)}
                  placeholder="Name,Mobile,Seats,Special Request"
                  className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] p-2.5 text-xs"
                />
                <button
                  type="button"
                  onClick={handlePasteCsvImport}
                  className="mt-1.5 rounded-lg border border-[#082920]/20 dark:border-[#DFC082]/25 px-3 py-1.5 text-xs font-semibold"
                >
                  Import Pasted CSV
                </button>
              </div>

              {/* 1-Click JSON Backup Export / Import */}
              <div className="flex flex-wrap gap-3 pt-3 border-t border-[#082920]/10 dark:border-[#DFC082]/15">
                <button
                  type="button"
                  onClick={() => {
                    const dataStr = exportFullBackupJson();
                    const blob = new Blob([dataStr], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `abu-asma-backup-${new Date().toISOString().slice(0, 10)}.json`;
                    a.click();
                    URL.revokeObjectURL(url);
                    showToast('Full studio backup JSON downloaded');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-4 py-2.5 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
                >
                  <Download className="h-4 w-4" />
                  Export JSON Backup
                </button>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#B8924A] px-4 py-2.5 text-xs font-semibold text-[#B8924A] dark:text-[#DFC082]">
                  <Upload className="h-4 w-4" />
                  Import JSON Backup
                  <input
                    type="file"
                    accept="application/json"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      file.text().then((txt) => {
                        if (!importFullBackupJson(txt)) {
                          showToast('Invalid backup JSON file');
                        }
                      });
                    }}
                  />
                </label>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Interactive Seat Swapper Modal */}
      {swapModalRequest && swapTargetBooking && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Rearrange Pilgrim Seats"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041410]/70 backdrop-blur-sm p-4"
          onClick={() => setSwapModalRequest(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto luxury-scroll rounded-3xl border border-[#B8924A]/40 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-5 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#B8924A] dark:text-[#DFC082]">
                  Interactive Seat Swapper · {swapTargetBooking.bookingRef}
                </p>
                <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                  Rearrange Seats for {swapTargetBooking.familyHeadName}
                </h3>
                <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                  Request: “{swapModalRequest.note}”
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSwapModalRequest(null)}
                aria-label="Close seat swapper"
                className="h-9 w-9 inline-flex items-center justify-center rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Select Which Traveller to Move */}
            <div className="flex flex-wrap gap-2">
              {swapTargetBooking.passengers.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveSwapPassengerId(p.id)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                    activeSwapPassengerId === p.id
                      ? 'border-[#B8924A] bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                      : 'border-[#082920]/15 dark:border-[#DFC082]/20'
                  }`}
                >
                  {p.fullName} · Seat {p.seatNumber}
                </button>
              ))}
            </div>

            <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
              Click any available (or occupied) seat below to assign/swap it for the selected traveller.
            </p>

            {/* Allow clicking even occupied seats in swap mode by passing empty occupiedMap for disable logic? Let's pass a clickable seat grid */}
            <CoachSeatMap
              occupiedSeatOwners={{}}
              selectedSeats={swapTargetBooking.passengers.map((p) => p.seatNumber)}
              onToggleSeat={handleSeatSwapClick}
              highlightSeat={
                swapTargetBooking.passengers.find((p) => p.id === activeSwapPassengerId)
                  ?.seatNumber ?? null
              }
            />

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  markSeatRequestDone(swapModalRequest.id);
                  setSwapModalRequest(null);
                  showToast('Seat rearrangement saved & marked done');
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-5 py-2.5 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
              >
                <Check className="h-4 w-4" />
                Save &amp; Mark Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
