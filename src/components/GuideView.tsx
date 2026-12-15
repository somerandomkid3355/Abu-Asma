import React, { useEffect, useState } from 'react';
import {
  Clock,
  PhoneCall,
  ShieldAlert,
  RotateCcw,
  Maximize2,
  Minimize2,
  CheckCircle2,
  XCircle,
  Calculator,
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  DEFAULT_PACKING_ITEMS,
  GUIDE_FAQS,
  IHRAM_ALLOWED,
  IHRAM_PROHIBITED,
  PRAYER_TIMETABLE,
  TAWAF_LAP_DUAS,
  UMRAH_STEPS,
} from '../data/seedData';
import { formatWhatsappPhone } from '../utils/calculations';
import { EditableText } from './EditableText';

interface ExpenseItem {
  id: string;
  label: string;
  amountSar: number;
}

export const GuideView: React.FC = () => {
  const { t, settings } = useApp();

  // Digital Tawaf & Sa'i Counter
  const [ritualType, setRitualType] = useState<'tawaf' | 'sai'>('tawaf');
  const [lapCount, setLapCount] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('abuasma_lap_count') || 1);
    } catch {
      return 1;
    }
  });
  const [mosqueMode, setMosqueMode] = useState(false);

  // Packing checklist
  const [packing, setPacking] = useState(() => {
    try {
      const saved = localStorage.getItem('abuasma_packing_v1');
      return saved ? JSON.parse(saved) : DEFAULT_PACKING_ITEMS;
    } catch {
      return DEFAULT_PACKING_ITEMS;
    }
  });

  // SAR Group Expense Splitter
  const [groupSize, setGroupSize] = useState<number>(4);
  const [expenses, setExpenses] = useState<ExpenseItem[]>([
    { id: 'ex-1', label: 'Haram Taxi & Zamzam Carrier', amountSar: 60 },
    { id: 'ex-2', label: 'Group Tea & Dates', amountSar: 48 },
  ]);
  const [newExpLabel, setNewExpLabel] = useState('');
  const [newExpAmt, setNewExpAmt] = useState('');

  // FAQ state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    try {
      localStorage.setItem('abuasma_lap_count', String(lapCount));
    } catch {
      // ignore
    }
  }, [lapCount]);

  useEffect(() => {
    try {
      localStorage.setItem('abuasma_packing_v1', JSON.stringify(packing));
    } catch {
      // ignore
    }
  }, [packing]);

  const handleLapIncrement = () => {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(35);
    }
    setLapCount((prev) => (prev >= 7 ? 1 : prev + 1));
  };

  const totalExpenseSar = expenses.reduce((sum, e) => sum + e.amountSar, 0);
  const perPersonSar = groupSize > 0 ? (totalExpenseSar / groupSize).toFixed(2) : '0.00';

  const addExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(newExpAmt);
    if (!newExpLabel.trim() || Number.isNaN(amt) || amt <= 0) return;
    setExpenses((prev) => [
      ...prev,
      { id: `ex-${Date.now()}`, label: newExpLabel.trim(), amountSar: amt },
    ]);
    setNewExpLabel('');
    setNewExpAmt('');
  };

  const togglePackingItem = (id: string) => {
    setPacking((prev: Array<{ id: string; label: string; checked: boolean }>) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const waSosHref = `https://wa.me/${formatWhatsappPhone(settings.organiserWhatsapp)}?text=${encodeURIComponent(
    'Assalamu Alaikum, I need assistance / lost-pin help at the Haram.'
  )}`;

  // Full-Screen Mosque Mode Overlay
  if (mosqueMode) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col justify-between bg-[#041410] text-[#F5F1E6] p-6 sm:p-10">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#DFC082]">
              Mosque Mode · Low Glare
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              {ritualType === 'tawaf' ? 'Tawaf Counter (7 Circuits)' : 'Sa’i Counter (Safa – Marwah)'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setMosqueMode(false)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DFC082]/40 px-4 py-2.5 text-xs font-semibold text-[#DFC082]"
          >
            <Minimize2 className="h-4 w-4" />
            Exit Mosque Mode
          </button>
        </div>

        <button
          type="button"
          onClick={handleLapIncrement}
          className="my-auto mx-auto flex h-72 w-72 sm:h-80 sm:w-80 flex-col items-center justify-center rounded-full border-2 border-[#DFC082]/60 bg-[#0B261E] shadow-2xl active:scale-95 transition-transform"
        >
          <span className="text-xs uppercase tracking-widest text-[#DFC082]">
            Tap to Complete Lap
          </span>
          <span className="mt-2 font-display text-8xl font-bold tabular-nums text-[#F5F1E6]">
            {lapCount}
          </span>
          <span className="mt-1 text-sm text-[#A9BDB5]">of 7</span>
        </button>

        <div className="mx-auto max-w-2xl text-center space-y-4">
          <p className="rounded-2xl border border-[#DFC082]/20 bg-[#0B261E] p-4 text-sm sm:text-base text-[#F5F1E6]">
            {TAWAF_LAP_DUAS[lapCount - 1]}
          </p>
          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setLapCount(1)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFC082]/30 px-4 py-2 text-xs font-semibold text-[#DFC082]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset to 1
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-9 pb-12">
      <div>
        <p className="text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
          Step-by-Step Manasik · Interactive Tawaf Counter · Haram SOS &amp; Prayer Times
        </p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#082920] dark:text-[#F5F1E6]">
          <EditableText id="guide-page-title" defaultValue={t.sections.guideTitle} />
        </h1>
      </div>

      {/* 1. Makkah & Madinah Salah Timetable Strip + Haram SOS Hub */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="inline-flex items-center gap-2 font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              <Clock className="h-5 w-5 text-[#B8924A] dark:text-[#DFC082]" />
              Haramain Salah Timetable
            </h2>
            <span className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">Local KSA Time</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PRAYER_TIMETABLE.map((city) => (
              <div
                key={city.city}
                className="rounded-2xl border border-[#082920]/10 dark:border-[#DFC082]/15 bg-[#F6F2E7] dark:bg-[#071D17] p-4 space-y-2.5"
              >
                <p className="text-sm font-bold text-[#082920] dark:text-[#DFC082]">
                  {city.city}
                </p>
                <div className="grid grid-cols-5 gap-2 text-center text-xs">
                  {[
                    { name: 'Fajr', time: city.fajr },
                    { name: 'Dhuhr', time: city.dhuhr },
                    { name: 'Asr', time: city.asr },
                    { name: 'Maghrib', time: city.maghrib },
                    { name: 'Isha', time: city.isha },
                  ].map((salah) => (
                    <div key={salah.name} className="rounded-lg bg-[#FFFFFF] dark:bg-[#0B261E] py-2 px-1">
                      <span className="block text-[10px] text-[#5C6B66] dark:text-[#A9BDB5]">
                        {salah.name}
                      </span>
                      <span className="mt-0.5 block font-bold tabular-nums text-[11px]">
                        {salah.time.replace(' AM', '').replace(' PM', '')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Haram Safety & Lost-Pin SOS Hub */}
        <div className="lg:col-span-4 rounded-3xl border border-amber-600/30 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm">
          <h2 className="inline-flex items-center gap-2 font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
            <ShieldAlert className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            Haram SOS &amp; Lost-Pin
          </h2>
          <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
            Note your nearest Haram Gate Number (e.g., King Fahd Gate 79) if separated.
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href="tel:997"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-red-700 px-3 py-2.5 text-xs font-semibold text-white"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              Ambulance 997
            </a>
            <a
              href="tel:911"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 px-3 py-2.5 text-xs font-semibold"
            >
              <PhoneCall className="h-3.5 w-3.5 text-[#B8924A]" />
              Haram Security 911
            </a>
          </div>
          <a
            href={waSosHref}
            target="_blank"
            rel="noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#082920] dark:bg-[#DFC082] py-3 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
          >
            Message Group Ameer on WhatsApp
          </a>
        </div>
      </section>

      {/* 2. Interactive 7-Lap Digital Tawaf & Sa'i Counter */}
      <section className="rounded-3xl border border-[#B8924A]/35 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#082920]/10 dark:border-[#DFC082]/15 pb-5">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              Digital 7-Lap Tawaf &amp; Sa’i Counter
            </h2>
            <p className="text-xs sm:text-sm text-[#5C6B66] dark:text-[#A9BDB5]">
              Haptic tap counter with round-by-round Duas and low-glare Mosque Mode.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-xl bg-[#EDE6D5] dark:bg-[#071D17] p-1">
              <button
                type="button"
                onClick={() => {
                  setRitualType('tawaf');
                  setLapCount(1);
                }}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold ${
                  ritualType === 'tawaf'
                    ? 'bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                    : 'text-[#5C6B66] dark:text-[#A9BDB5]'
                }`}
              >
                Tawaf (7 Laps)
              </button>
              <button
                type="button"
                onClick={() => {
                  setRitualType('sai');
                  setLapCount(1);
                }}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold ${
                  ritualType === 'sai'
                    ? 'bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                    : 'text-[#5C6B66] dark:text-[#A9BDB5]'
                }`}
              >
                Sa’i (7 Laps)
              </button>
            </div>
            <button
              type="button"
              onClick={() => setMosqueMode(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8924A] px-3.5 py-2 text-xs font-semibold text-[#B8924A] dark:text-[#DFC082]"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              Mosque Mode
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={handleLapIncrement}
              className="flex h-44 w-44 flex-col items-center justify-center rounded-full border-2 border-[#B8924A] bg-[#F6F2E7] dark:bg-[#071D17] shadow-md active:scale-95 transition-transform"
            >
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B8924A] dark:text-[#DFC082]">
                {ritualType === 'tawaf' ? 'Tawaf Lap' : 'Sa’i Lap'}
              </span>
              <span className="font-display text-6xl font-bold tabular-nums text-[#082920] dark:text-[#F5F1E6]">
                {lapCount}
              </span>
              <span className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">Tap for Next</span>
            </button>
            <button
              type="button"
              onClick={() => setLapCount(1)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C6B66] dark:text-[#A9BDB5] hover:text-[#082920]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Counter
            </button>
          </div>

          <div className="md:col-span-7 space-y-4">
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setLapCount(n)}
                  className={`flex-1 h-10 rounded-xl text-xs font-bold tabular-nums luxury-transition ${
                    lapCount === n
                      ? 'bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                      : n < lapCount
                      ? 'bg-[#B8924A]/25 text-[#082920] dark:text-[#DFC082]'
                      : 'bg-[#EDE6D5] dark:bg-[#071D17] text-[#5C6B66] dark:text-[#A9BDB5]'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
            <div className="rounded-2xl border border-[#082920]/10 dark:border-[#DFC082]/15 bg-[#F6F2E7] dark:bg-[#071D17] p-5">
              <p className="text-xs font-semibold text-[#B8924A] dark:text-[#DFC082]">
                Suggested Dua · Round {lapCount} of 7
              </p>
              <p className="mt-2 text-sm sm:text-base font-medium leading-relaxed text-[#082920] dark:text-[#F5F1E6]">
                {TAWAF_LAP_DUAS[lapCount - 1]}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Umrah Steps 1–7 */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
          Complete Umrah Steps (Miqat to Halq / Taqsir)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {UMRAH_STEPS.map((st) => (
            <article
              key={st.step}
              className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-3 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#B8924A] dark:text-[#DFC082]">
                    Step 0{st.step}
                  </span>
                  <h3 className="mt-0.5 font-display text-xl sm:text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                    {st.title}
                  </h3>
                </div>
                <span className="font-arabic text-base text-[#B8924A] dark:text-[#DFC082] text-end">
                  {st.arabicTitle}
                </span>
              </div>
              <p className="text-sm text-[#5C6B66] dark:text-[#A9BDB5] leading-relaxed">
                {st.summary}
              </p>
              <div className="rounded-2xl bg-[#F6F2E7] dark:bg-[#071D17] p-4 space-y-1.5">
                <p dir="rtl" className="font-arabic text-right text-[#082920] dark:text-[#F5F1E6]">
                  {st.duaArabic}
                </p>
                <p className="text-xs italic text-[#5C6B66] dark:text-[#A9BDB5]">
                  {st.duaTranslit}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Prohibited & Allowed in Ihram */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-red-600/25 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-3 shadow-sm">
          <h3 className="inline-flex items-center gap-2 font-display text-2xl font-bold text-red-700 dark:text-red-400">
            <XCircle className="h-5 w-5" />
            Prohibited in Ihram
          </h3>
          <ul className="space-y-2.5 text-sm text-[#082920] dark:text-[#F5F1E6]">
            {IHRAM_PROHIBITED.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-red-600 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-emerald-700/25 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-3 shadow-sm">
          <h3 className="inline-flex items-center gap-2 font-display text-2xl font-bold text-[#082920] dark:text-[#DFC082]">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-[#DFC082]" />
            Allowed in Ihram
          </h3>
          <ul className="space-y-2.5 text-sm text-[#082920] dark:text-[#F5F1E6]">
            {IHRAM_ALLOWED.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-[#DFC082] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Smart Packing Checklist & SAR Group Expense Splitter */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm">
          <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
            Smart Pilgrim Packing Checklist
          </h3>
          <div className="space-y-2.5">
            {packing.map((item: { id: string; label: string; checked: boolean }) => (
              <label
                key={item.id}
                className="flex items-center gap-3 rounded-xl border border-[#082920]/10 dark:border-[#DFC082]/15 bg-[#F6F2E7]/70 dark:bg-[#071D17] px-4 py-3 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={() => togglePackingItem(item.id)}
                  className="h-4 w-4 accent-[#082920] dark:accent-[#DFC082]"
                />
                <span
                  className={`text-sm ${
                    item.checked ? 'line-through text-[#5C6B66] dark:text-[#A9BDB5]' : ''
                  }`}
                >
                  {item.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* SAR Group Expense Splitter */}
        <div className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="inline-flex items-center gap-2 font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              <Calculator className="h-5 w-5 text-[#B8924A] dark:text-[#DFC082]" />
              SAR Group Expense Splitter
            </h3>
            <label className="flex items-center gap-2 text-xs font-semibold">
              <span>Pilgrims:</span>
              <input
                type="number"
                min={1}
                max={50}
                value={groupSize}
                onChange={(e) => setGroupSize(Math.max(1, Number(e.target.value) || 1))}
                className="w-16 rounded-lg border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-2.5 py-1 text-center tabular-nums"
              />
            </label>
          </div>

          <form onSubmit={addExpense} className="grid grid-cols-[1fr_95px_44px] gap-2">
            <input
              type="text"
              value={newExpLabel}
              onChange={(e) => setNewExpLabel(e.target.value)}
              placeholder="Expense item (e.g. Uber)"
              className="rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-sm"
            />
            <input
              type="number"
              value={newExpAmt}
              onChange={(e) => setNewExpAmt(e.target.value)}
              placeholder="SAR"
              className="rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-sm tabular-nums"
            />
            <button
              type="submit"
              aria-label="Add expense"
              className="inline-flex items-center justify-center rounded-xl bg-[#082920] dark:bg-[#DFC082] text-[#F6F2E7] dark:text-[#041410]"
            >
              <Plus className="h-4 w-4" />
            </button>
          </form>

          <div className="space-y-2 max-h-44 overflow-y-auto luxury-scroll">
            {expenses.map((ex) => (
              <div
                key={ex.id}
                className="flex items-center justify-between rounded-xl bg-[#F6F2E7] dark:bg-[#071D17] px-3.5 py-2 text-sm"
              >
                <span>{ex.label}</span>
                <div className="flex items-center gap-3">
                  <span className="font-semibold tabular-nums">{ex.amountSar} SAR</span>
                  <button
                    type="button"
                    onClick={() => setExpenses((p) => p.filter((item) => item.id !== ex.id))}
                    aria-label={`Remove ${ex.label}`}
                    className="text-[#5C6B66] hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-[#EDE6D5] dark:bg-[#071D17] px-4 py-3">
            <div>
              <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                Total Group Spend: <strong className="tabular-nums">{totalExpenseSar} SAR</strong>
              </p>
            </div>
            <p className="font-display text-2xl font-bold tabular-nums text-[#B8924A] dark:text-[#DFC082]">
              {perPersonSar} SAR / each
            </p>
          </div>
        </div>
      </section>

      {/* 6. Pilgrim FAQ */}
      <section className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-8 space-y-4 shadow-sm">
        <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
          Frequently Asked Questions
        </h3>
        <div className="divide-y divide-[#082920]/10 dark:divide-[#DFC082]/15">
          {GUIDE_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="py-3.5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-start text-sm sm:text-base font-semibold text-[#082920] dark:text-[#F5F1E6]"
                >
                  <span>{item.q}</span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-[#B8924A]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#5C6B66]" />
                  )}
                </button>
                {isOpen && (
                  <p className="mt-2 text-sm text-[#5C6B66] dark:text-[#A9BDB5] leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
