import React, { useEffect, useState } from 'react';
import {
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Plus,
  Trash2,
  UtensilsCrossed,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  DEFAULT_PACKING_ITEMS,
  GUIDE_FAQS,
  IHRAM_ALLOWED,
  IHRAM_PROHIBITED,
  UMRAH_STEPS,
} from '../data/seedData';
import { DuaAndDhikrSection } from './DuaLibrary';
import { CustomTilesSection } from './EditableElements';
import { EditableText } from './EditableText';
import { MurshidPanel } from './MurshidAssistant';
import { QiblaAndHaramHub } from './QiblaCompass';
import { QuranReader } from './QuranReader';

interface ExpenseItem {
  id: string;
  label: string;
  amountSar: number;
}

export const GuideView: React.FC = () => {
  const { t, setActiveTab } = useApp();

  // Packing checklist (with Indian & Sri Lankan defaults + custom items)
  const [packing, setPacking] = useState<Array<{ id: string; label: string; checked: boolean }>>(() => {
    try {
      const saved = localStorage.getItem('abuasma_packing_v2');
      return saved ? JSON.parse(saved) : DEFAULT_PACKING_ITEMS;
    } catch {
      return DEFAULT_PACKING_ITEMS;
    }
  });
  const [newPackingLabel, setNewPackingLabel] = useState('');

  // SAR Group Expense Splitter
  const [groupSize, setGroupSize] = useState<number>(4);
  const [expenses, setExpenses] = useState<ExpenseItem[]>([
    { id: 'ex-1', label: 'Haram Taxi & Zamzam Carrier', amountSar: 60 },
    { id: 'ex-2', label: 'Group Chai & Dates', amountSar: 48 },
  ]);
  const [newExpLabel, setNewExpLabel] = useState('');
  const [newExpAmt, setNewExpAmt] = useState('');

  // FAQ state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    try {
      localStorage.setItem('abuasma_packing_v2', JSON.stringify(packing));
    } catch {
      // ignore
    }
  }, [packing]);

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
    setPacking((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const addPackingItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPackingLabel.trim()) return;
    setPacking((prev) => [
      ...prev,
      { id: `pk-${Date.now()}`, label: newPackingLabel.trim(), checked: false },
    ]);
    setNewPackingLabel('');
  };

  return (
    <div className="space-y-9 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
            <EditableText
              id="guide-eyebrow"
              defaultValue="114-Surah Quran · AI Murshid · Qibla Compass · Tawaf & Dhikr · Haram SOS"
            />
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#082920] dark:text-[#F5F1E6]">
            <EditableText id="guide-page-title" defaultValue={t.sections.guideTitle} />
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setActiveTab('dining')}
          className="inline-flex items-center gap-2 rounded-xl border border-[#B8924A] bg-[#FFFFFF] dark:bg-[#0B261E] px-4 py-2.5 text-xs font-semibold text-[#082920] dark:text-[#DFC082] hover:bg-[#B8924A]/10 self-start md:self-auto"
        >
          <UtensilsCrossed className="h-4 w-4 text-[#B8924A] dark:text-[#DFC082]" />
          <Compass className="h-4 w-4 text-[#B8924A] dark:text-[#DFC082]" />
          <span>{t.actions.openDiningHub}</span>
        </button>
      </div>

      {/* 1. Live Qibla Compass + Haramain Salah Countdown + Gate Advisory + SOS */}
      <QiblaAndHaramHub />

      {/* 2. Full 114-Surah Noble Quran Reader & Reciter Player */}
      <QuranReader />

      {/* 3. Embedded Abu Asma AI Murshid (Madhhab-Aware Umrah Jurisprudence) */}
      <MurshidPanel />

      {/* 4. 7-Lap Tawaf/Sa'i Mosque Mode + Audio Tasbih + Hisn al-Muslim Dua Library */}
      <DuaAndDhikrSection />

      {/* 5. Complete Umrah Steps (1–7) */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
          <EditableText
            id="guide-steps-title"
            defaultValue="Complete Umrah Steps (Miqat to Halq / Taqsir)"
          />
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
                    <EditableText id={`umrah-step-title-${st.step}`} defaultValue={st.title} />
                  </h3>
                </div>
                <span className="font-arabic text-base text-[#B8924A] dark:text-[#DFC082] text-end">
                  {st.arabicTitle}
                </span>
              </div>
              <p className="text-sm text-[#5C6B66] dark:text-[#A9BDB5] leading-relaxed">
                <EditableText
                  id={`umrah-step-sum-${st.step}`}
                  defaultValue={st.summary}
                  multiline
                />
              </p>
              <div className="rounded-2xl bg-[#F6F2E7] dark:bg-[#071D17] p-4 space-y-1.5">
                <p dir="rtl" className="font-arabic text-right text-[#082920] dark:text-[#F5F1E6]">
                  {st.duaArabic}
                </p>
                <p className="text-xs italic text-[#5C6B66] dark:text-[#A9BDB5]">
                  <EditableText
                    id={`umrah-step-translit-${st.step}`}
                    defaultValue={st.duaTranslit}
                  />
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Prohibited & Allowed in Ihram */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-red-600/25 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-3 shadow-sm">
          <h3 className="inline-flex items-center gap-2 font-display text-2xl font-bold text-red-700 dark:text-red-400">
            <XCircle className="h-5 w-5" />
            <EditableText id="ihram-prohibited-title" defaultValue="Prohibited in Ihram" />
          </h3>
          <ul className="space-y-2.5 text-sm text-[#082920] dark:text-[#F5F1E6]">
            {IHRAM_PROHIBITED.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-red-600 shrink-0" />
                <span>
                  <EditableText id={`ihram-proh-${i}`} defaultValue={item} multiline />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-emerald-700/25 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-3 shadow-sm">
          <h3 className="inline-flex items-center gap-2 font-display text-2xl font-bold text-[#082920] dark:text-[#DFC082]">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-[#DFC082]" />
            <EditableText id="ihram-allowed-title" defaultValue="Allowed in Ihram" />
          </h3>
          <ul className="space-y-2.5 text-sm text-[#082920] dark:text-[#F5F1E6]">
            {IHRAM_ALLOWED.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-[#DFC082] shrink-0" />
                <span>
                  <EditableText id={`ihram-allow-${i}`} defaultValue={item} multiline />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Smart Indian/Sri Lankan Packing Checklist & SAR Group Expense Splitter */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              <EditableText
                id="packing-title"
                defaultValue="Smart Indian & Sri Lankan Pilgrim Packing Checklist"
              />
            </h3>
            <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
              Tailored for Riyadh expat families — check off items or add custom luggage notes.
            </p>
          </div>
          <div className="space-y-2 max-h-72 overflow-y-auto luxury-scroll pe-1">
            {packing.map((item) => (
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
          <form onSubmit={addPackingItem} className="flex gap-2">
            <input
              type="text"
              value={newPackingLabel}
              onChange={(e) => setNewPackingLabel(e.target.value)}
              placeholder="Add custom item (e.g. Kids Snacks, Prescription)..."
              className="flex-1 rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs sm:text-sm"
            />
            <button
              type="submit"
              aria-label="Add packing item"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#082920] dark:bg-[#DFC082] text-[#F6F2E7] dark:text-[#041410]"
            >
              <Plus className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* SAR Group Expense Splitter */}
        <div className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="inline-flex items-center gap-2 font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                <Calculator className="h-5 w-5 text-[#B8924A] dark:text-[#DFC082]" />
                <EditableText id="splitter-title" defaultValue="SAR Group Expense Splitter" />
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

            <div className="space-y-2 max-h-48 overflow-y-auto luxury-scroll">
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

      <CustomTilesSection sectionId="guide" />

      {/* 8. Pilgrim FAQ */}
      <section className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-8 space-y-4 shadow-sm">
        <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
          <EditableText id="faq-title" defaultValue="Frequently Asked Questions" />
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
                  <span>
                    <EditableText id={`faq-q-${idx}`} defaultValue={item.q} />
                  </span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-[#B8924A]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#5C6B66]" />
                  )}
                </button>
                {isOpen && (
                  <p className="mt-2 text-sm text-[#5C6B66] dark:text-[#A9BDB5] leading-relaxed">
                    <EditableText id={`faq-a-${idx}`} defaultValue={item.a} multiline />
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
