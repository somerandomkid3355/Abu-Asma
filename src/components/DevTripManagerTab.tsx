import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Download,
  ExternalLink,
  Plus,
  Send,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/seedData';
import type { Booking, Trip } from '../types/app';
import { parseCsvToBookings } from '../utils/calculations';

interface DevTripManagerTabProps {
  selectedTrip: Trip;
  tripBookings: Booking[];
  setSelectedTripId: (id: string) => void;
}

export const DevTripManagerTab: React.FC<DevTripManagerTabProps> = ({
  selectedTrip,
  tripBookings,
  setSelectedTripId,
}) => {
  const {
    trips,
    addTrip,
    updateTripField,
    deleteTrip,
    moveTrip,
    importBookings,
    settings,
    updateSettings,
    exportFullBackupJson,
    importFullBackupJson,
    showToast,
  } = useApp();

  const [newPasswordInput, setNewPasswordInput] = useState(settings.devPassword);
  const [csvPaste, setCsvPaste] = useState('');
  const [isImportingCsv, setIsImportingCsv] = useState(false);
  const [pushingWebhook, setPushingWebhook] = useState(false);
  const [confirmDeleteTripId, setConfirmDeleteTripId] = useState<string | null>(null);

  // Create New Trip Form
  const [showCreateTrip, setShowCreateTrip] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('Weekend Umrah · 24/7 Haram Shuttle');
  const [newDateLabel, setNewDateLabel] = useState('Thu 14 Jan 2027');
  const [newMakkahHotel, setNewMakkahHotel] = useState('Le Méridien Towers Makkah');
  const [newMadinahHotel, setNewMadinahHotel] = useState('Madinah Markazia Hotel');
  const [newCouplePrice, setNewCouplePrice] = useState(450);
  const [newTriplePrice, setNewTriplePrice] = useState(375);
  const [newStdPrice, setNewStdPrice] = useState(335);

  const handleCreateTrip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const id = `trip-${Date.now()}`;
    const created: Trip = {
      id,
      title: newTitle.trim(),
      subtitle: newSubtitle.trim() || 'VIP Weekend Umrah Departure',
      dateLabel: newDateLabel.trim() || 'Thu 2027',
      departureTime: '03:00 PM',
      returnTime: 'Sunday 8:00 AM In Sha Allah',
      coachType: 'VIP 2026 Coach',
      makkahHotel: newMakkahHotel.trim() || 'Saja Makkah',
      madinahHotel: newMadinahHotel.trim() || 'Madinah Markazia Hotel',
      startingPrice: Math.min(newCouplePrice, newTriplePrice, newStdPrice),
      imageUrl: IMAGES.makkahHaram,
      secondaryImageUrl: IMAGES.makkahSuite,
      reservedSeats: ['11A', '11B', '11C', '11D', '11E'],
      roomTiers: [
        {
          id: `${id}-couples`,
          name: 'Couples double bed',
          capacityLabel: '2 Guests per room',
          bedCount: 2,
          pricePerPerson: Number(newCouplePrice) || 450,
        },
        {
          id: `${id}-triple`,
          name: 'Triple bed room',
          capacityLabel: '3 Guests per room',
          bedCount: 3,
          pricePerPerson: Number(newTriplePrice) || 375,
        },
        {
          id: `${id}-standard`,
          name: 'Standard sharing',
          capacityLabel: '4–6 Guests sharing',
          bedCount: 4,
          pricePerPerson: Number(newStdPrice) || 335,
        },
      ],
    };
    addTrip(created);
    setSelectedTripId(id);
    setNewTitle('');
    setShowCreateTrip(false);
    showToast(`Created trip "${created.title}"`);
  };

  const handleFetchCsv = async () => {
    if (!settings.googleSheetCsvUrl) return;
    setIsImportingCsv(true);
    try {
      const resp = await fetch('/api/fetch-google-sheet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ csvUrl: settings.googleSheetCsvUrl }),
      });
      const data = (await resp.json()) as { ok?: boolean; csv?: string };
      if (!data.ok || !data.csv) throw new Error('Fetch failed');
      const imported = parseCsvToBookings(data.csv, selectedTrip.id);
      if (imported.length === 0) throw new Error('No rows parsed');
      importBookings(imported);
      showToast(`Imported ${imported.length} rows from Google Sheet`);
    } catch {
      showToast('Could not fetch published sheet URL directly — paste rows below instead');
    } finally {
      setIsImportingCsv(false);
    }
  };

  const handlePasteCsvImport = () => {
    const parsed = parseCsvToBookings(csvPaste, selectedTrip.id);
    if (parsed.length === 0) {
      showToast('Paste valid sheet rows including a header line');
      return;
    }
    importBookings(parsed);
    setCsvPaste('');
    showToast(`Imported ${parsed.length} bookings into manifest`);
  };

  const handlePushWebhook = async () => {
    if (!settings.googleAppsScriptWebhookUrl.trim()) {
      showToast('Paste a Google Apps Script Webhook URL first');
      return;
    }
    setPushingWebhook(true);
    try {
      await fetch(settings.googleAppsScriptWebhookUrl.trim(), {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'manifest_sync',
          trip: selectedTrip,
          bookings: tripBookings,
        }),
      });
      showToast(`Pushed ${tripBookings.length} bookings to Google Apps Script Webhook`);
    } catch {
      showToast('Webhook push failed — verify your Apps Script Web App URL');
    } finally {
      setPushingWebhook(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* SECTION A: TRIP MANAGER (CREATE / EDIT / REORDER / DELETE) */}
      <section className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              Trip Manager ({trips.length} Departures)
            </h2>
            <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
              Create seasonal packages, switch featured Hero trip, reorder sequence, or delete old departures.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowCreateTrip((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-4 py-2.5 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
          >
            <Plus className="h-4 w-4" />
            Create New Trip
          </button>
        </div>

        {showCreateTrip && (
          <form
            onSubmit={handleCreateTrip}
            className="rounded-2xl border border-[#B8924A]/45 bg-[#F6F2E7]/85 dark:bg-[#071D17] p-5 space-y-3"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-[#B8924A] dark:text-[#DFC082]">
              New Umrah Departure
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Trip Title (e.g. Ramadan 1st Ashra)"
                className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={newDateLabel}
                onChange={(e) => setNewDateLabel(e.target.value)}
                placeholder="Date Label (e.g. Thu 14 Jan 2027)"
                className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={newSubtitle}
                onChange={(e) => setNewSubtitle(e.target.value)}
                placeholder="Subtitle"
                className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-xs"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={newMakkahHotel}
                onChange={(e) => setNewMakkahHotel(e.target.value)}
                placeholder="Makkah Hotel"
                className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={newMadinahHotel}
                onChange={(e) => setNewMadinahHotel(e.target.value)}
                placeholder="Madinah Hotel"
                className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-xs"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <label className="text-[11px] font-semibold">
                Couples Rate (SAR)
                <input
                  type="number"
                  value={newCouplePrice}
                  onChange={(e) => setNewCouplePrice(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-xs tabular-nums"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Triple Rate (SAR)
                <input
                  type="number"
                  value={newTriplePrice}
                  onChange={(e) => setNewTriplePrice(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-xs tabular-nums"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Standard Rate (SAR)
                <input
                  type="number"
                  value={newStdPrice}
                  onChange={(e) => setNewStdPrice(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-xs tabular-nums"
                />
              </label>
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[#B8924A] dark:bg-[#DFC082] px-5 py-2 text-xs font-semibold text-white dark:text-[#041410]"
            >
              Add Trip Departure
            </button>
          </form>
        )}

        <div className="space-y-3">
          {trips.map((tr, idx) => (
            <div
              key={tr.id}
              className={`rounded-2xl border p-4 space-y-3 ${
                tr.id === selectedTrip.id
                  ? 'border-[#B8924A] bg-[#F6F2E7] dark:bg-[#071D17]'
                  : 'border-[#082920]/12 dark:border-[#DFC082]/18 bg-[#F6F2E7]/50 dark:bg-[#041410]/40'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      trips.forEach((other) => {
                        if (other.id !== tr.id && other.isHero) {
                          updateTripField(other.id, { isHero: false });
                        }
                      });
                      updateTripField(tr.id, { isHero: true });
                      showToast(`Set "${tr.title}" as Featured Hero Trip`);
                    }}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                      tr.isHero
                        ? 'bg-[#B8924A] text-white dark:bg-[#DFC082] dark:text-[#041410]'
                        : 'border border-[#082920]/15 dark:border-[#DFC082]/25'
                    }`}
                  >
                    <Star className="h-3 w-3" />
                    {tr.isHero ? 'Hero Featured' : 'Make Hero'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedTripId(tr.id)}
                    className="text-xs font-semibold underline text-[#082920] dark:text-[#DFC082]"
                  >
                    {tr.id === selectedTrip.id ? 'Active in Studio' : 'Select in Studio'}
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveTrip(idx, 'up')}
                    aria-label={`Move ${tr.title} up`}
                    className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-[#082920]/15 dark:border-[#DFC082]/25 disabled:opacity-35"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === trips.length - 1}
                    onClick={() => moveTrip(idx, 'down')}
                    aria-label={`Move ${tr.title} down`}
                    className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-[#082920]/15 dark:border-[#DFC082]/25 disabled:opacity-35"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  {trips.length > 1 &&
                    (confirmDeleteTripId === tr.id ? (
                      <div className="inline-flex items-center gap-1 rounded-lg bg-red-700 px-2.5 py-1.5 text-[11px] font-semibold text-white">
                        <button
                          type="button"
                          onClick={() => {
                            deleteTrip(tr.id);
                            setConfirmDeleteTripId(null);
                            if (selectedTrip.id === tr.id) {
                              const nextTrip = trips.find((x) => x.id !== tr.id);
                              if (nextTrip) setSelectedTripId(nextTrip.id);
                            }
                            showToast(`Deleted "${tr.title}"`);
                          }}
                        >
                          Confirm
                        </button>
                        <button type="button" onClick={() => setConfirmDeleteTripId(null)}>
                          · Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteTripId(tr.id)}
                        aria-label={`Delete ${tr.title}`}
                        className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-red-400/35 text-red-700 dark:text-red-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <input
                  type="text"
                  value={tr.title}
                  onChange={(e) => updateTripField(tr.id, { title: e.target.value })}
                  aria-label="Trip title"
                  className="rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-xs font-semibold"
                />
                <input
                  type="text"
                  value={tr.dateLabel}
                  onChange={(e) => updateTripField(tr.id, { dateLabel: e.target.value })}
                  aria-label="Trip date"
                  className="rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={tr.makkahHotel}
                  onChange={(e) => updateTripField(tr.id, { makkahHotel: e.target.value })}
                  aria-label="Makkah hotel"
                  className="rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-xs"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION B: ORGANISER, SNB BANK & GOOGLE SYNC */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm">
          <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
            Organiser, SNB Bank &amp; Security
          </h3>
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
              <label className="block text-xs font-semibold mb-1">Change Dev Passcode</label>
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
                      showToast('Dev passcode updated');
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

        <section className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              Google Forms / Sheets &amp; Live Webhook
            </h3>
            <div className="flex gap-2">
              <a
                href={settings.googleFormUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-[#B8924A] px-2.5 py-1 text-[11px] font-semibold text-[#B8924A] dark:text-[#DFC082]"
              >
                <ExternalLink className="h-3 w-3" />
                Form
              </a>
              <a
                href={settings.googleSheetEditUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-[#B8924A] px-2.5 py-1 text-[11px] font-semibold text-[#B8924A] dark:text-[#DFC082]"
              >
                <ExternalLink className="h-3 w-3" />
                Sheet
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold mb-1">
                Google Apps Script Webhook URL (Live Auto-Sync)
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={settings.googleAppsScriptWebhookUrl}
                  onChange={(e) => updateSettings({ googleAppsScriptWebhookUrl: e.target.value })}
                  placeholder="https://script.google.com/macros/s/.../exec"
                  className="flex-1 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2 text-xs"
                />
                <button
                  type="button"
                  disabled={pushingWebhook}
                  onClick={handlePushWebhook}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-3.5 py-2 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410] whitespace-nowrap"
                >
                  <Send className="h-3.5 w-3.5" />
                  {pushingWebhook ? 'Pushing...' : 'Push Manifest'}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Google Form Submission Action URL
              </label>
              <input
                type="url"
                value={settings.googleFormActionUrl}
                onChange={(e) => updateSettings({ googleFormActionUrl: e.target.value })}
                className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Published Google Sheet Import URL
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
                  {isImportingCsv ? 'Syncing...' : 'Import Sheet'}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Quick Paste Google Sheets Rows
              </label>
              <textarea
                rows={2}
                value={csvPaste}
                onChange={(e) => setCsvPaste(e.target.value)}
                placeholder="Name, Mobile, Seats, Special Request"
                className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] p-2.5 text-xs"
              />
              <button
                type="button"
                onClick={handlePasteCsvImport}
                className="mt-1.5 rounded-lg border border-[#082920]/20 dark:border-[#DFC082]/25 px-3 py-1.5 text-xs font-semibold"
              >
                Import Pasted Rows
              </button>
            </div>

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
    </div>
  );
};
