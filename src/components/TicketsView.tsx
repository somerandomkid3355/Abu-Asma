import React, { useState } from 'react';
import {
  Check,
  Copy,
  Edit3,
  MessageCircle,
  Phone,
  PlaneTakeoff,
  PlusCircle,
  Save,
  ShieldCheck,
  Sparkles,
  Upload,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRAND_LOGO_URL } from '../data/seedData';
import type { BedPreference, Booking } from '../types/app';
import { calculateBookingPackageTotal, formatWhatsappPhone } from '../utils/calculations';
import { EditableImage, EditableQR } from './EditableElements';
import { EditableText } from './EditableText';

const BRINGING_CHOICES = [
  'Plain Tea Flask',
  'Milk Tea Flask',
  'Arabic Coffee / Qahwa Flask',
  'Dates & Snacks',
  'Zamzam Can',
];

export const TicketsView: React.FC = () => {
  const {
    t,
    trips,
    bookings,
    updateBooking,
    addOrUpdateSeatRequest,
    settings,
    openBookingModal,
    showToast,
  } = useApp();

  const [selectedId, setSelectedId] = useState<string>(bookings[0]?.id ?? '');
  const [editingTicketId, setEditingTicketId] = useState<string | null>(null);
  const [copiedIban, setCopiedIban] = useState(false);

  // Post-booking self-service editor draft state (zero paid meal add-ons)
  const [draftMobile, setDraftMobile] = useState('');
  const [draftEmergencyName, setDraftEmergencyName] = useState('');
  const [draftEmergency, setDraftEmergency] = useState('');
  const [draftBedPref, setDraftBedPref] = useState<BedPreference>('Twin');
  const [draftBedOther, setDraftBedOther] = useState('');
  const [draftWheelchair, setDraftWheelchair] = useState(false);
  const [draftNotReturning, setDraftNotReturning] = useState(false);
  const [draftBringing, setDraftBringing] = useState<string[]>([]);
  const [draftBringingOther, setDraftBringingOther] = useState('');
  const [draftSpecial, setDraftSpecial] = useState('');
  const [draftSeatReq, setDraftSeatReq] = useState('');

  const activeBooking =
    bookings.find((b) => b.id === selectedId) ?? bookings[0] ?? null;

  const startEditing = (booking: Booking) => {
    setEditingTicketId(booking.id);
    setDraftMobile(booking.mobile);
    setDraftEmergencyName(booking.emergencyContactName ?? '');
    setDraftEmergency(booking.emergencyContact ?? '');
    setDraftBedPref(booking.bedPreference ?? 'Twin');
    setDraftBedOther(booking.bedPreferenceOther ?? '');
    setDraftWheelchair(Boolean(booking.wheelchairNeeded));
    setDraftNotReturning(Boolean(booking.notReturningToRiyadh));
    setDraftBringing(booking.bringingItems ?? []);
    setDraftBringingOther(booking.bringingOther ?? '');
    setDraftSpecial(booking.specialRequest);
    setDraftSeatReq(booking.seatChangeRequest);
  };

  const toggleDraftBringing = (item: string) => {
    setDraftBringing((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const saveSelfServiceEdits = (booking: Booking) => {
    updateBooking(booking.id, {
      mobile: draftMobile.trim() || booking.mobile,
      emergencyContactName: draftEmergencyName.trim() || undefined,
      emergencyContact: draftEmergency.trim() || undefined,
      bedPreference: draftBedPref,
      bedPreferenceOther: draftBedPref === 'Other' ? draftBedOther.trim() : undefined,
      wheelchairNeeded: draftWheelchair,
      notReturningToRiyadh: draftNotReturning,
      bringingItems: draftBringing,
      bringingOther: draftBringingOther.trim() || undefined,
      specialRequest: draftSpecial.trim(),
      seatChangeRequest: draftSeatReq.trim(),
    });
    if (draftSeatReq.trim()) {
      addOrUpdateSeatRequest(booking, draftSeatReq.trim());
    }
    setEditingTicketId(null);
    showToast('Ticket updated & synced with organiser manifest');
  };

  const handleCopyIban = () => {
    navigator.clipboard?.writeText(settings.bankIban).catch(() => {});
    setCopiedIban(true);
    showToast('SNB IBAN copied');
    setTimeout(() => setCopiedIban(false), 2000);
  };

  const handleSlipUpload = (booking: Booking, file?: File) => {
    if (!file) return;
    updateBooking(booking.id, {
      paymentSlipName: file.name,
      status: 'Slip Uploaded',
    });
    showToast(`Payment slip "${file.name}" attached`);
  };

  if (!activeBooking) {
    return (
      <div className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-10 text-center space-y-4">
        <h2 className="font-display text-3xl font-bold">No Active Boarding Passes Yet</h2>
        <p className="text-sm text-[#5C6B66] dark:text-[#A9BDB5]">
          Reserve your family seats on an upcoming Riyadh departure to receive your digital RUH → MKK boarding pass.
        </p>
        <button
          type="button"
          onClick={() => openBookingModal(trips[0]?.id ?? 'trip-dec-24')}
          className="inline-flex items-center gap-2 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-6 py-3 text-sm font-semibold text-[#F6F2E7] dark:text-[#041410]"
        >
          <PlusCircle className="h-4 w-4" />
          Book First Journey
        </button>
      </div>
    );
  }

  const trip = trips.find((tr) => tr.id === activeBooking.tripId) ?? trips[0];
  const tier =
    trip.roomTiers.find((r) => r.id === activeBooking.roomTierId) ?? trip.roomTiers[0];
  const pricing = calculateBookingPackageTotal(activeBooking, trip);
  const isEditing = editingTicketId === activeBooking.id;
  const waHref = `https://wa.me/${formatWhatsappPhone(settings.organiserWhatsapp)}?text=${encodeURIComponent(
    `Assalamu Alaikum, regarding booking ${activeBooking.bookingRef} (${activeBooking.familyHeadName}).`
  )}`;

  const qrPayload = JSON.stringify({
    ref: activeBooking.bookingRef,
    head: activeBooking.familyHeadName,
    seats: [
      ...activeBooking.passengers.map((p) => p.seatNumber),
      ...(activeBooking.extraSeatNumbers ?? []),
    ],
    trip: trip.dateLabel,
    status: activeBooking.status,
  });

  const bankQrPayload = `BANK:${settings.bankName}|NAME:${settings.bankAccountName}|IBAN:${settings.bankIban}`;

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
            <EditableText
              id="tickets-eyebrow"
              defaultValue="Airline-Style Boarding Pass · SNB Payment · Post-Booking Self-Service"
            />
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#082920] dark:text-[#F5F1E6]">
            <EditableText id="tickets-page-title" defaultValue={t.sections.ticketsTitle} />
          </h1>
        </div>
        <button
          type="button"
          onClick={() => openBookingModal(trip.id)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-5 py-3 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410] whitespace-nowrap self-start sm:self-auto"
        >
          <PlusCircle className="h-4 w-4" />
          New Family Booking
        </button>
      </div>

      {bookings.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {bookings.map((bk) => {
            const active = bk.id === activeBooking.id;
            return (
              <button
                key={bk.id}
                type="button"
                onClick={() => {
                  setSelectedId(bk.id);
                  setEditingTicketId(null);
                }}
                className={`rounded-xl border px-4 py-2.5 text-xs font-semibold luxury-transition ${
                  active
                    ? 'border-[#082920] bg-[#082920] text-[#F6F2E7] dark:border-[#DFC082] dark:bg-[#DFC082] dark:text-[#041410]'
                    : 'border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] text-[#082920] dark:text-[#F5F1E6]'
                }`}
              >
                <span className="tabular-nums">{bk.bookingRef}</span> · {bk.familyHeadName}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 relative overflow-hidden rounded-3xl border border-[#B8924A]/35 bg-[#FFFFFF] dark:bg-[#0B261E] shadow-sm">
          <div className="bg-[#082920] dark:bg-[#041410] px-6 sm:px-8 py-6 text-[#F5F1E6] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <EditableImage
                id="brand-logo"
                defaultSrc={BRAND_LOGO_URL}
                alt="ABU ASMA Seal"
                wrapperClassName="shrink-0"
                className="h-12 w-12 rounded-xl object-contain bg-[#F6F2E7] p-0.5 border border-[#DFC082]/50"
                fallbackTitle="ABU ASMA"
              />
              <div>
                <p className="text-xs font-medium text-[#DFC082]">
                  ABU ASMA JOURNEYS · {activeBooking.bookingRef}
                </p>
                <p className="font-display text-2xl font-bold tracking-wide">
                  RUH <PlaneTakeoff className="inline h-5 w-5 mx-1 text-[#DFC082]" /> MKK / MED
                </p>
              </div>
            </div>
            <div className="text-end">
              <p className="text-xs text-[#DFC082]">Booking &amp; ID Status</p>
              <p className="text-sm font-bold">
                {t.status[activeBooking.status]} · {activeBooking.verificationStatus || 'Pending Review'}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-dashed border-[#082920]/20 dark:border-[#DFC082]/25 pb-6">
              <div className="space-y-2">
                <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                  {trip.title} · {trip.dateLabel}
                  {activeBooking.groupType ? ` · ${activeBooking.groupType}` : ''}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                  {activeBooking.familyHeadName}
                </h2>
                <p className="text-sm text-[#5C6B66] dark:text-[#A9BDB5] tabular-nums">
                  Mobile: {activeBooking.mobile} · Room: {tier?.name}
                  {activeBooking.bedPreference
                    ? ` (${
                        activeBooking.bedPreference === 'Other' && activeBooking.bedPreferenceOther
                          ? activeBooking.bedPreferenceOther
                          : activeBooking.bedPreference
                      })`
                    : ''}
                  {activeBooking.paymentMethod ? ` · ${activeBooking.paymentMethod}` : ''}
                </p>
                {activeBooking.emergencyContact && (
                  <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5] tabular-nums">
                    Emergency Contact: {activeBooking.emergencyContactName ? `${activeBooking.emergencyContactName} — ` : ''}{activeBooking.emergencyContact}
                  </p>
                )}
              </div>
              <div className="shrink-0 self-start sm:self-center">
                <EditableQR
                  id={`qr-boarding-${activeBooking.id}`}
                  defaultPayload={qrPayload}
                  title="Boarding Pass QR Code"
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C6B66] dark:text-[#A9BDB5]">
                Pilgrims &amp; Coach Seats ({activeBooking.passengers.length}
                {activeBooking.extraEmptySeats ? ` + ${activeBooking.extraEmptySeats} extra seat` : ''})
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeBooking.passengers.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#082920]/10 dark:border-[#DFC082]/15 bg-[#F6F2E7] dark:bg-[#071D17] px-4 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#082920] dark:text-[#F5F1E6] truncate">
                        {p.fullName}
                      </p>
                      <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                        {p.category || p.gender}
                        {p.preferredLanguage ? ` · ${p.preferredLanguage}` : ''}
                        {p.nationality ? ` · ${p.nationality}` : ''}
                      </p>
                      {(p.idOrIqama || p.idPhotoDataUrl) && (
                        <p className="text-[11px] text-[#5C6B66] dark:text-[#A9BDB5] tabular-nums">
                          {p.idDocType || 'ID'}: {p.idOrIqama || 'Provided'}
                          {p.idPhotoDataUrl ? ' · ID Photo Attached' : ''}
                        </p>
                      )}
                    </div>
                    <span className="rounded-lg bg-[#082920] dark:bg-[#DFC082] px-2.5 py-1 text-xs font-bold tabular-nums text-[#F6F2E7] dark:text-[#041410] whitespace-nowrap shrink-0">
                      Seat {p.seatNumber}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bus Refreshments, Mobility & Organiser Feedback */}
            {(activeBooking.specialRequest ||
              activeBooking.seatChangeRequest ||
              activeBooking.organiserReply ||
              activeBooking.wheelchairNeeded ||
              activeBooking.notReturningToRiyadh ||
              (activeBooking.bringingItems && activeBooking.bringingItems.length > 0) ||
              activeBooking.bringingOther) && (
              <div className="space-y-2 rounded-2xl bg-[#EDE6D5]/70 dark:bg-[#071D17] p-4 text-sm">
                {(activeBooking.wheelchairNeeded || activeBooking.notReturningToRiyadh) && (
                  <p className="text-xs font-semibold text-[#B8924A] dark:text-[#DFC082]">
                    {[
                      activeBooking.wheelchairNeeded ? 'Wheelchair Assistance Requested' : '',
                      activeBooking.notReturningToRiyadh ? 'Not Returning to Riyadh with Group' : '',
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                )}
                {(activeBooking.bringingItems?.length || activeBooking.bringingOther) && (
                  <p>
                    <strong className="text-[#082920] dark:text-[#DFC082]">
                      Bus Beverage &amp; Refreshment Contribution:
                    </strong>{' '}
                    {[
                      ...(activeBooking.bringingItems ?? []),
                      ...(activeBooking.bringingOther ? [activeBooking.bringingOther] : []),
                    ].join(', ')}
                  </p>
                )}
                {activeBooking.specialRequest && (
                  <p>
                    <strong className="text-[#082920] dark:text-[#DFC082]">Special Request:</strong>{' '}
                    {activeBooking.specialRequest}
                  </p>
                )}
                {activeBooking.seatChangeRequest && (
                  <p>
                    <strong className="text-[#082920] dark:text-[#DFC082]">
                      Seat Change Note:
                    </strong>{' '}
                    {activeBooking.seatChangeRequest}
                  </p>
                )}
                {activeBooking.organiserReply && (
                  <p className="text-[#082920] dark:text-[#F5F1E6] flex items-start gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-[#B8924A] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#B8924A] dark:text-[#DFC082]">Organiser Update:</strong>{' '}
                      {activeBooking.organiserReply}
                    </span>
                  </p>
                )}
              </div>
            )}

            {/* Financial Summary & Self-Service Trigger */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#082920]/10 dark:border-[#DFC082]/15 pt-5">
              <div>
                <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5] tabular-nums">
                  Package {pricing.packageSar} SAR
                  {pricing.extraSeatsSar > 0 ? ` + Extra Seats ${pricing.extraSeatsSar} SAR` : ''}
                  {pricing.extraBedsSar > 0 ? ` + Extra Beds ${pricing.extraBedsSar} SAR` : ''}
                  {pricing.receivedSar > 0 ? ` · Paid ${pricing.receivedSar} SAR` : ''}
                </p>
                <p className="font-display text-2xl font-bold tabular-nums text-[#B8924A] dark:text-[#DFC082]">
                  {pricing.balanceDueSar > 0
                    ? `Balance Due: ${pricing.balanceDueSar} SAR`
                    : `Paid in Full: ${pricing.netTotalSar} SAR`}
                </p>
              </div>

              {!isEditing && (
                <button
                  type="button"
                  onClick={() => startEditing(activeBooking)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#B8924A] px-4 py-2.5 text-xs font-semibold text-[#B8924A] dark:text-[#DFC082] hover:bg-[#B8924A]/10"
                >
                  <Edit3 className="h-4 w-4" />
                  Edit Contact, Refreshments &amp; Requests
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: SNB Bank Transfer */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
                  <EditableText id="snb-bank-name" defaultValue={settings.bankName} />
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                  <EditableText id="snb-card-title" defaultValue="SNB Bank Transfer" />
                </h3>
              </div>
              <EditableQR
                id="qr-snb-bank"
                defaultPayload={bankQrPayload}
                title="SNB Payment QR"
                sizeClass="h-24 w-24"
              />
            </div>

            <div className="rounded-2xl bg-[#F6F2E7] dark:bg-[#071D17] p-4 space-y-3">
              <div>
                <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">Account Name</p>
                <p className="font-arabic text-lg font-bold text-[#082920] dark:text-[#F5F1E6]">
                  <EditableText id="snb-acct-name" defaultValue={settings.bankAccountName} />
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">IBAN</p>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <code className="text-xs sm:text-sm font-bold tabular-nums text-[#082920] dark:text-[#DFC082] break-all">
                    <EditableText id="snb-iban-code" defaultValue={settings.bankIban} />
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyIban}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#082920] dark:bg-[#DFC082] px-3 py-1.5 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410] shrink-0"
                  >
                    {copiedIban ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedIban ? t.actions.copied : t.actions.copyIban}
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C6B66] dark:text-[#A9BDB5]">
                <EditableText id="upload-slip-label" defaultValue="Upload Payment Receipt / Slip" />
              </label>
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#B8924A] bg-[#F6F2E7]/60 dark:bg-[#041410]/60 px-4 py-3.5 text-xs font-semibold text-[#082920] dark:text-[#DFC082] hover:bg-[#B8924A]/10">
                <Upload className="h-4 w-4" />
                <span>
                  {activeBooking.paymentSlipName
                    ? `Uploaded: ${activeBooking.paymentSlipName} (Replace)`
                    : 'Choose Image or PDF Transfer Slip'}
                </span>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  className="hidden"
                  onChange={(e) => handleSlipUpload(activeBooking, e.target.files?.[0])}
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={`tel:${settings.organiserWhatsapp.replace(/\s+/g, '')}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 py-3 text-xs font-semibold text-[#082920] dark:text-[#F5F1E6] hover:border-[#B8924A]"
              >
                <Phone className="h-4 w-4 text-[#B8924A] dark:text-[#DFC082]" />
                {t.actions.callOrganiser}
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#082920] dark:bg-[#DFC082] py-3 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Post-Booking Self-Service Editor */}
      {isEditing && (
        <section className="rounded-3xl border border-[#B8924A]/45 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-8 space-y-6 shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#082920]/10 dark:border-[#DFC082]/15 pb-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
                <Sparkles className="h-3.5 w-3.5" />
                Post-Booking Self-Service Editor
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                Update Ticket {activeBooking.bookingRef}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setEditingTicketId(null)}
              className="rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/20 px-4 py-2 text-xs font-semibold"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="edit-mobile" className="block text-xs font-semibold mb-1.5">
                    Mobile / WhatsApp
                  </label>
                  <input
                    id="edit-mobile"
                    type="tel"
                    value={draftMobile}
                    onChange={(e) => setDraftMobile(e.target.value)}
                    className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="edit-emerg-name" className="block text-xs font-semibold mb-1.5">
                    Emergency Name
                  </label>
                  <input
                    id="edit-emerg-name"
                    type="text"
                    value={draftEmergencyName}
                    onChange={(e) => setDraftEmergencyName(e.target.value)}
                    placeholder="Relative name"
                    className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="edit-emergency" className="block text-xs font-semibold mb-1.5">
                    Emergency Mobile
                  </label>
                  <input
                    id="edit-emergency"
                    type="tel"
                    value={draftEmergency}
                    onChange={(e) => setDraftEmergency(e.target.value)}
                    placeholder="+966 5x xxx xxxx"
                    className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-sm tabular-nums"
                  />
                </div>
              </div>

              <div>
                <p className="text-sm font-medium mb-1.5">Room Bed Preference</p>
                <div className="grid grid-cols-3 gap-2">
                  {(['Twin', 'King', 'Other'] as BedPreference[]).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setDraftBedPref(opt)}
                      className={`rounded-xl border py-2 text-xs font-semibold ${
                        draftBedPref === opt
                          ? 'border-[#B8924A] bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                          : 'border-[#082920]/15 dark:border-[#DFC082]/20'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {draftBedPref === 'Other' && (
                  <input
                    type="text"
                    value={draftBedOther}
                    onChange={(e) => setDraftBedOther(e.target.value)}
                    placeholder="Specify custom bed arrangement..."
                    className="mt-2 w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2 text-xs"
                  />
                )}
              </div>

              <div className="flex flex-wrap gap-4 pt-1">
                <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draftWheelchair}
                    onChange={(e) => setDraftWheelchair(e.target.checked)}
                    className="h-4 w-4 accent-[#082920] dark:accent-[#DFC082]"
                  />
                  Wheelchair Needed
                </label>
                <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draftNotReturning}
                    onChange={(e) => setDraftNotReturning(e.target.checked)}
                    className="h-4 w-4 accent-[#082920] dark:accent-[#DFC082]"
                  />
                  Not Returning to Riyadh with Group
                </label>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium mb-1.5">
                  Voluntary Bus Hot Beverage &amp; Refreshment Contribution
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {BRINGING_CHOICES.map((item) => {
                    const selected = draftBringing.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleDraftBringing(item)}
                        className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                          selected
                            ? 'border-[#B8924A] bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                            : 'border-[#082920]/15 dark:border-[#DFC082]/20'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  value={draftBringingOther}
                  onChange={(e) => setDraftBringingOther(e.target.value)}
                  placeholder="Other refreshment — specify..."
                  className="mt-2 w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2 text-xs"
                />
              </div>

              <div>
                <label htmlFor="edit-special" className="block text-sm font-medium mb-1.5">
                  Special Requests &amp; Room / Bus Notes
                </label>
                <textarea
                  id="edit-special"
                  rows={2}
                  value={draftSpecial}
                  onChange={(e) => setDraftSpecial(e.target.value)}
                  className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-4 py-2.5 text-sm"
                />
              </div>

              <div>
                <label htmlFor="edit-seat-req" className="block text-sm font-medium mb-1.5">
                  Submit a Seat Change Request
                </label>
                <input
                  id="edit-seat-req"
                  type="text"
                  value={draftSeatReq}
                  onChange={(e) => setDraftSeatReq(e.target.value)}
                  placeholder='e.g. "I want front seat" or "Keep me with br. Abdullah"'
                  className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-4 py-2.5 text-sm"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => saveSelfServiceEdits(activeBooking)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-6 py-3 text-sm font-semibold text-[#F6F2E7] dark:text-[#041410]"
            >
              <Save className="h-4 w-4" />
              Save Ticket Changes
            </button>
          </div>
        </section>
      )}
    </div>
  );
};
