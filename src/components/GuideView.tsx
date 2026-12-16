import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Award,
  BookOpen,
  BookOpenCheck,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Footprints,
  Landmark,
  Plus,
  ShieldAlert,
  Sparkles,
  Trash2,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEFAULT_PACKING_ITEMS } from '../data/seedData';
import type { GuideSubTab } from '../types/app';
import { DuaAndDhikrSection } from './DuaLibrary';
import { CustomTilesSection } from './EditableElements';
import { EditableText } from './EditableText';
import { IbrahimPanel } from './MurshidAssistant';
import { QiblaAndHaramHub } from './QiblaCompass';
import { QuizSection } from './QuizSection';
import { QuranReader } from './QuranReader';
import { ZiyarahLandmarksSection } from './ZiyarahLandmarksSection';

interface ExpenseItem {
  id: string;
  label: string;
  amountSar: number;
}

const GUIDE_TABS: Array<{ id: GuideSubTab; label: string; icon: React.ReactNode }> = [
  { id: 'steps', label: '1. Umrah Steps (1–7)', icon: <Footprints className="h-4 w-4" /> },
  { id: 'ihram', label: '2. Ihram Rules', icon: <ShieldAlert className="h-4 w-4" /> },
  { id: 'ibrahim', label: '3. Ibrahim AI', icon: <BookOpenCheck className="h-4 w-4" /> },
  { id: 'quran', label: '4. Full Holy Qur’an', icon: <BookOpen className="h-4 w-4" /> },
  { id: 'qibla', label: '5. Qibla & Salah', icon: <Compass className="h-4 w-4" /> },
  { id: 'dhikr', label: '6. Audio Dhikr & Duas', icon: <Sparkles className="h-4 w-4" /> },
  { id: 'ziyarah', label: '7. Ziyarah & Landmarks', icon: <Landmark className="h-4 w-4" /> },
  { id: 'quiz', label: '8. Umrah Quiz (32)', icon: <Award className="h-4 w-4" /> },
];

export const GuideView: React.FC = () => {
  const {
    t,
    devUnlocked,
    guideSubTab,
    setGuideSubTab,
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
    showToast,
  } = useApp();

  // Packing checklist
  const [packing, setPacking] = useState<Array<{ id: string; label: string; checked: boolean }>>(
    () => {
      try {
        const saved = localStorage.getItem('abuasma_packing_v2');
        return saved ? JSON.parse(saved) : DEFAULT_PACKING_ITEMS;
      } catch {
        return DEFAULT_PACKING_ITEMS;
      }
    }
  );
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
  const [newFaqQ, setNewFaqQ] = useState('');
  const [newFaqA, setNewFaqA] = useState('');

  // Dev Add Step state
  const [newStepTitle, setNewStepTitle] = useState('');
  const [newStepArabicTitle, setNewStepArabicTitle] = useState('');
  const [newStepSummary, setNewStepSummary] = useState('');
  const [newStepDua, setNewStepDua] = useState('');
  const [newStepTranslit, setNewStepTranslit] = useState('');

  // Dev Add Ihram rule
  const [newProhRule, setNewProhRule] = useState('');
  const [newAllowRule, setNewAllowRule] = useState('');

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
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
            <EditableText
              id="guide-eyebrow"
              defaultValue="8-Part Islamic Companion · Ibrahim AI · Full Qur’an · Qibla · Dhikr · Ziyarah · 32-Q Quiz"
            />
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#082920] dark:text-[#F5F1E6]">
            <EditableText id="guide-page-title" defaultValue={t.sections.guideTitle} />
          </h1>
        </div>
      </div>

      {/* 8-Tab Islamic Sub-Navigation Bar */}
      <nav
        aria-label="Islamic Companion Sections"
        className="flex flex-wrap gap-2 rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#EDE6D5]/75 dark:bg-[#071D17] p-2"
      >
        {GUIDE_TABS.map((tab) => {
          const active = guideSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setGuideSubTab(tab.id)}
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
      </nav>

      {/* TAB 1: UMRAH STEPS (1-7) + PACKING + EXPENSE SPLITTER + FAQS */}
      {guideSubTab === 'steps' && (
        <div className="space-y-9">
          <section className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              <EditableText
                id="guide-steps-title"
                defaultValue="Complete Umrah Steps (Miqat to Halq / Taqsir)"
              />
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {umrahSteps.map((st, idx) => (
                <article
                  key={st.id}
                  className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-3 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#B8924A] dark:text-[#DFC082]">
                        Step {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="mt-0.5 font-display text-xl sm:text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                        <EditableText id={`umrah-step-title-${st.id}`} defaultValue={st.title} />
                      </h3>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <span className="font-arabic text-base text-[#B8924A] dark:text-[#DFC082] text-end">
                        {st.arabicTitle}
                      </span>
                      {devUnlocked && (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => moveUmrahStep(idx, 'up')}
                            aria-label="Move step up"
                            className="h-7 w-7 inline-flex items-center justify-center rounded-lg border border-[#082920]/15 dark:border-[#DFC082]/25 disabled:opacity-35"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === umrahSteps.length - 1}
                            onClick={() => moveUmrahStep(idx, 'down')}
                            aria-label="Move step down"
                            className="h-7 w-7 inline-flex items-center justify-center rounded-lg border border-[#082920]/15 dark:border-[#DFC082]/25 disabled:opacity-35"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              deleteUmrahStep(st.id);
                              showToast('Step removed');
                            }}
                            aria-label="Delete step"
                            className="h-7 w-7 inline-flex items-center justify-center rounded-lg border border-red-400/30 text-red-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-[#5C6B66] dark:text-[#A9BDB5] leading-relaxed">
                    <EditableText
                      id={`umrah-step-sum-${st.id}`}
                      defaultValue={st.summary}
                      multiline
                    />
                  </p>
                  <div className="rounded-2xl bg-[#F6F2E7] dark:bg-[#071D17] p-4 space-y-1.5">
                    <p dir="rtl" className="font-arabic text-right text-[#082920] dark:text-[#F5F1E6]">
                      <EditableText id={`umrah-step-dua-${st.id}`} defaultValue={st.duaArabic} />
                    </p>
                    <p className="text-xs italic text-[#5C6B66] dark:text-[#A9BDB5]">
                      <EditableText
                        id={`umrah-step-translit-${st.id}`}
                        defaultValue={st.duaTranslit}
                      />
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {devUnlocked && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newStepTitle.trim()) return;
                  addUmrahStep({
                    title: newStepTitle.trim(),
                    arabicTitle: newStepArabicTitle.trim() || 'خطوة العمرة',
                    summary: newStepSummary.trim() || 'Umrah guidance step.',
                    duaArabic: newStepDua.trim() || 'سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ',
                    duaTranslit: newStepTranslit.trim() || 'SubhanAllahi wal-hamdulillah',
                  });
                  setNewStepTitle('');
                  setNewStepArabicTitle('');
                  setNewStepSummary('');
                  setNewStepDua('');
                  setNewStepTranslit('');
                  showToast('New Umrah step added');
                }}
                className="rounded-3xl border border-dashed border-[#B8924A] bg-[#FFFFFF] dark:bg-[#0B261E] p-5 space-y-3"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#B8924A] dark:text-[#DFC082]">
                  Add New Umrah Step (Organiser Mode)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={newStepTitle}
                    onChange={(e) => setNewStepTitle(e.target.value)}
                    placeholder="Step title"
                    className="rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={newStepArabicTitle}
                    onChange={(e) => setNewStepArabicTitle(e.target.value)}
                    placeholder="Arabic title (optional)"
                    className="rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs"
                  />
                </div>
                <textarea
                  rows={2}
                  value={newStepSummary}
                  onChange={(e) => setNewStepSummary(e.target.value)}
                  placeholder="Summary instruction..."
                  className="w-full rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={newStepDua}
                    onChange={(e) => setNewStepDua(e.target.value)}
                    placeholder="Arabic Dua"
                    className="rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={newStepTranslit}
                    onChange={(e) => setNewStepTranslit(e.target.value)}
                    placeholder="Transliteration"
                    className="rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-4 py-2 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Step
                </button>
              </form>
            )}
          </section>

          {/* Smart Indian/Sri Lankan Packing Checklist & SAR Group Expense Splitter */}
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
                <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                  Total Group Spend: <strong className="tabular-nums">{totalExpenseSar} SAR</strong>
                </p>
                <p className="font-display text-2xl font-bold tabular-nums text-[#B8924A] dark:text-[#DFC082]">
                  {perPersonSar} SAR / each
                </p>
              </div>
            </div>
          </section>

          <CustomTilesSection sectionId="guide" />

          {/* Pilgrim FAQ with Dev Reorder/Add/Delete */}
          <section className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-8 space-y-4 shadow-sm">
            <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              <EditableText id="faq-title" defaultValue="Frequently Asked Questions" />
            </h3>
            <div className="divide-y divide-[#082920]/10 dark:divide-[#DFC082]/15">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.id} className="py-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex flex-1 items-center justify-between gap-4 text-start text-sm sm:text-base font-semibold text-[#082920] dark:text-[#F5F1E6]"
                      >
                        <span>
                          <EditableText id={`faq-q-${item.id}`} defaultValue={item.q} />
                        </span>
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4 shrink-0 text-[#B8924A]" />
                        ) : (
                          <ChevronDown className="h-4 w-4 shrink-0 text-[#5C6B66]" />
                        )}
                      </button>

                      {devUnlocked && (
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => moveFaq(idx, 'up')}
                            aria-label="Move FAQ up"
                            className="h-7 w-7 inline-flex items-center justify-center rounded-lg border border-[#082920]/15 dark:border-[#DFC082]/25 disabled:opacity-35"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === faqs.length - 1}
                            onClick={() => moveFaq(idx, 'down')}
                            aria-label="Move FAQ down"
                            className="h-7 w-7 inline-flex items-center justify-center rounded-lg border border-[#082920]/15 dark:border-[#DFC082]/25 disabled:opacity-35"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              deleteFaq(item.id);
                              showToast('FAQ deleted');
                            }}
                            aria-label="Delete FAQ"
                            className="h-7 w-7 inline-flex items-center justify-center rounded-lg border border-red-400/30 text-red-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                    {isOpen && (
                      <p className="mt-2 text-sm text-[#5C6B66] dark:text-[#A9BDB5] leading-relaxed">
                        <EditableText id={`faq-a-${item.id}`} defaultValue={item.a} multiline />
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {devUnlocked && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newFaqQ.trim() || !newFaqA.trim()) return;
                  addFaq(newFaqQ, newFaqA);
                  setNewFaqQ('');
                  setNewFaqA('');
                  showToast('FAQ added');
                }}
                className="pt-3 border-t border-[#082920]/10 dark:border-[#DFC082]/15 space-y-2.5"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#B8924A] dark:text-[#DFC082]">
                  Add FAQ (Organiser Mode)
                </p>
                <input
                  type="text"
                  value={newFaqQ}
                  onChange={(e) => setNewFaqQ(e.target.value)}
                  placeholder="Question..."
                  className="w-full rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs"
                />
                <textarea
                  rows={2}
                  value={newFaqA}
                  onChange={(e) => setNewFaqA(e.target.value)}
                  placeholder="Answer..."
                  className="w-full rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-4 py-2 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add FAQ
                </button>
              </form>
            )}
          </section>
        </div>
      )}

      {/* TAB 2: IHRAM RULES (WITH DEV ADD/DELETE/EDIT) */}
      {guideSubTab === 'ihram' && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-red-600/25 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm">
            <h2 className="inline-flex items-center gap-2 font-display text-2xl font-bold text-red-700 dark:text-red-400">
              <XCircle className="h-5 w-5" />
              <EditableText id="ihram-prohibited-title" defaultValue="Prohibited in Ihram" />
            </h2>
            <ul className="space-y-2.5 text-sm text-[#082920] dark:text-[#F5F1E6]">
              {ihramProhibited.map((item, i) => (
                <li key={i} className="flex items-start justify-between gap-2.5">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-red-600 shrink-0" />
                    <span>
                      <EditableText id={`ihram-proh-${i}`} defaultValue={item} multiline />
                    </span>
                  </div>
                  {devUnlocked && (
                    <button
                      type="button"
                      onClick={() => {
                        deleteIhramRule('prohibited', i);
                        showToast('Rule removed');
                      }}
                      aria-label="Delete prohibited rule"
                      className="text-red-600 hover:opacity-80 shrink-0"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
            {devUnlocked && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newProhRule.trim()) return;
                  addIhramRule('prohibited', newProhRule);
                  setNewProhRule('');
                  showToast('Prohibited rule added');
                }}
                className="flex gap-2 pt-2"
              >
                <input
                  type="text"
                  value={newProhRule}
                  onChange={(e) => setNewProhRule(e.target.value)}
                  placeholder="Add prohibited item..."
                  className="flex-1 rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-red-700 px-3 py-2 text-xs font-semibold text-white"
                >
                  Add
                </button>
              </form>
            )}
          </div>

          <div className="rounded-3xl border border-emerald-700/25 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm">
            <h2 className="inline-flex items-center gap-2 font-display text-2xl font-bold text-[#082920] dark:text-[#DFC082]">
              <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-[#DFC082]" />
              <EditableText id="ihram-allowed-title" defaultValue="Allowed in Ihram" />
            </h2>
            <ul className="space-y-2.5 text-sm text-[#082920] dark:text-[#F5F1E6]">
              {ihramAllowed.map((item, i) => (
                <li key={i} className="flex items-start justify-between gap-2.5">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-[#DFC082] shrink-0" />
                    <span>
                      <EditableText id={`ihram-allow-${i}`} defaultValue={item} multiline />
                    </span>
                  </div>
                  {devUnlocked && (
                    <button
                      type="button"
                      onClick={() => {
                        deleteIhramRule('allowed', i);
                        showToast('Rule removed');
                      }}
                      aria-label="Delete allowed rule"
                      className="text-red-600 hover:opacity-80 shrink-0"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
            {devUnlocked && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newAllowRule.trim()) return;
                  addIhramRule('allowed', newAllowRule);
                  setNewAllowRule('');
                  showToast('Allowed rule added');
                }}
                className="flex gap-2 pt-2"
              >
                <input
                  type="text"
                  value={newAllowRule}
                  onChange={(e) => setNewAllowRule(e.target.value)}
                  placeholder="Add allowed item..."
                  className="flex-1 rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-[#082920] dark:bg-[#DFC082] px-3 py-2 text-xs font-semibold text-white dark:text-[#041410]"
                >
                  Add
                </button>
              </form>
            )}
          </div>
        </section>
      )}

      {/* TAB 3: IBRAHIM AI */}
      {guideSubTab === 'ibrahim' && <IbrahimPanel />}

      {/* TAB 4: FULL 114-SURAH NOBLE QUR'AN */}
      {guideSubTab === 'quran' && <QuranReader />}

      {/* TAB 5: QIBLA COMPASS & HARAMAIN / RIYADH SALAH TIMETABLE */}
      {guideSubTab === 'qibla' && <QiblaAndHaramHub />}

      {/* TAB 6: AUDIO DHIKR & HISN AL-MUSLIM DUAS */}
      {guideSubTab === 'dhikr' && <DuaAndDhikrSection />}

      {/* TAB 7: ZIYARAH & CURATED HALAL SPOTS */}
      {guideSubTab === 'ziyarah' && <ZiyarahLandmarksSection />}

      {/* TAB 8: 32-QUESTION KNOWLEDGE QUIZ */}
      {guideSubTab === 'quiz' && <QuizSection />}
    </div>
  );
};
