import React, { useEffect, useState } from 'react';
import {
  BookHeart,
  Maximize2,
  Minimize2,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HISN_DUA_LIBRARY, type DuaEntry } from '../data/islamicData';
import { TAWAF_LAP_DUAS } from '../data/seedData';
import { EditableText } from './EditableText';

const DUA_CATEGORIES: Array<'All' | DuaEntry['category']> = [
  'All',
  'Talbiyah',
  'Travel',
  'Haram & Tawaf',
  'Zamzam & Sa’i',
  'Rawdah',
  'Morning & Evening',
];

const TASBIH_PRESETS = [
  { id: 'subhan', arabic: 'سُبْحَانَ اللَّهِ', label: 'SubhanAllah', target: 33 },
  { id: 'hamd', arabic: 'الْحَمْدُ لِلَّهِ', label: 'Alhamdulillah', target: 33 },
  { id: 'akbar', arabic: 'اللَّهُ أَكْبَرُ', label: 'Allahu Akbar', target: 34 },
  { id: 'istighfar', arabic: 'أَسْتَغْفِرُ اللَّهَ', label: 'Astaghfirullah', target: 100 },
  { id: 'salawat', arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ', label: 'Durood Sharif', target: 100 },
];

function playSoftClickChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(620, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(240, ctx.currentTime + 0.045);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.055);
  } catch {
    // ignore Web Audio block
  }
}

function speakArabicDua(text: string) {
  try {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ar-SA';
    utter.rate = 0.88;
    window.speechSynthesis.speak(utter);
  } catch {
    // ignore speech synthesis fallback
  }
}

export const DuaAndDhikrSection: React.FC = () => {
  const { lang, t } = useApp();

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

  // Digital Tasbih Counter with soft audio click
  const [tasbihIdx, setTasbihIdx] = useState(0);
  const [tasbihCount, setTasbihCount] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('abuasma_tasbih_count') || 0);
    } catch {
      return 0;
    }
  });
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Dua Library filter
  const [duaCategory, setDuaCategory] = useState<'All' | DuaEntry['category']>('All');
  const [playingDuaId, setPlayingDuaId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('abuasma_lap_count', String(lapCount));
    } catch {
      // ignore
    }
  }, [lapCount]);

  useEffect(() => {
    try {
      localStorage.setItem('abuasma_tasbih_count', String(tasbihCount));
    } catch {
      // ignore
    }
  }, [tasbihCount]);

  const handleLapIncrement = () => {
    if (soundEnabled) playSoftClickChime();
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(35);
    }
    setLapCount((prev) => (prev >= 7 ? 1 : prev + 1));
  };

  const handleTasbihTap = () => {
    if (soundEnabled) playSoftClickChime();
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(25);
    }
    setTasbihCount((prev) => prev + 1);
  };

  const activeTasbih = TASBIH_PRESETS[tasbihIdx] ?? TASBIH_PRESETS[0];
  const visibleDuas = HISN_DUA_LIBRARY.filter(
    (d) => duaCategory === 'All' || d.category === duaCategory
  );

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
              {ritualType === 'tawaf'
                ? 'Tawaf Counter (7 Circuits)'
                : 'Sa’i Counter (Safa – Marwah)'}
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
    <div className="space-y-8">
      {/* 1. Tawaf / Sa'i 7-Lap Counter + Interactive Digital Audio Tasbih */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Tawaf & Sa'i 7-Lap Counter */}
        <div className="lg:col-span-7 rounded-3xl border border-[#B8924A]/35 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#082920]/10 dark:border-[#DFC082]/15 pb-5">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                <EditableText id="tawaf-counter-title" defaultValue={t.superApp.tawafCounterTitle} />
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
                  Tawaf (7)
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
                  Sa’i (7)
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

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
            <div className="sm:col-span-5 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={handleLapIncrement}
                className="flex h-40 w-40 flex-col items-center justify-center rounded-full border-2 border-[#B8924A] bg-[#F6F2E7] dark:bg-[#071D17] shadow-md active:scale-95 transition-transform"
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

            <div className="sm:col-span-7 space-y-3.5">
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setLapCount(n)}
                    className={`flex-1 h-9 rounded-xl text-xs font-bold tabular-nums luxury-transition ${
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
              <div className="rounded-2xl border border-[#082920]/10 dark:border-[#DFC082]/15 bg-[#F6F2E7] dark:bg-[#071D17] p-4">
                <p className="text-xs font-semibold text-[#B8924A] dark:text-[#DFC082]">
                  Suggested Dua · Round {lapCount} of 7
                </p>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#082920] dark:text-[#F5F1E6]">
                  {TAWAF_LAP_DUAS[lapCount - 1]}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Audio Dhikr Tasbih Counter */}
        <div className="lg:col-span-5 rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-8 flex flex-col justify-between space-y-4 shadow-sm">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
                Digital Dhikr Tasbih
              </p>
              <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                {activeTasbih.label}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setSoundEnabled((v) => !v)}
              aria-label="Toggle Dhikr click audio"
              className="h-9 w-9 inline-flex items-center justify-center rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25 text-[#082920] dark:text-[#DFC082]"
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {TASBIH_PRESETS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setTasbihIdx(idx);
                  setTasbihCount(0);
                }}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                  tasbihIdx === idx
                    ? 'bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                    : 'bg-[#EDE6D5] dark:bg-[#071D17] text-[#5C6B66] dark:text-[#A9BDB5]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleTasbihTap}
            className="w-full rounded-2xl border border-[#B8924A]/45 bg-[#F6F2E7] dark:bg-[#071D17] py-5 px-4 flex flex-col items-center justify-center gap-1 active:scale-[0.98] transition-transform"
          >
            <span className="font-arabic text-2xl text-[#082920] dark:text-[#DFC082]">
              {activeTasbih.arabic}
            </span>
            <span className="font-display text-5xl font-bold tabular-nums text-[#082920] dark:text-[#F5F1E6]">
              {tasbihCount}
            </span>
            <span className="text-xs text-[#5C6B66] dark:text-[#A9BDB5] tabular-nums">
              Target: {activeTasbih.target} · Tap anywhere to count
            </span>
          </button>

          <div className="flex items-center justify-between text-xs">
            <span className="text-[#5C6B66] dark:text-[#A9BDB5]">
              Audio Chime: {soundEnabled ? 'On' : 'Muted'}
            </span>
            <button
              type="button"
              onClick={() => setTasbihCount(0)}
              className="inline-flex items-center gap-1 font-semibold text-[#B8924A] dark:text-[#DFC082]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Tasbih
            </button>
          </div>
        </div>
      </section>

      {/* 2. Categorized Hisn al-Muslim Dua Library with Audio */}
      <section className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
              <BookHeart className="h-3.5 w-3.5" />
              <EditableText id="dua-lib-eyebrow" defaultValue={t.superApp.duaEyebrow} />
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              <EditableText id="dua-lib-title" defaultValue={t.superApp.duaTitle} />
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {DUA_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setDuaCategory(cat)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold luxury-transition ${
                  duaCategory === cat
                    ? 'bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                    : 'bg-[#EDE6D5] dark:bg-[#071D17] text-[#5C6B66] dark:text-[#A9BDB5]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleDuas.map((dua) => (
            <article
              key={dua.id}
              className="rounded-2xl border border-[#082920]/10 dark:border-[#DFC082]/15 bg-[#F6F2E7]/70 dark:bg-[#071D17] p-5 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-semibold text-[#B8924A] dark:text-[#DFC082]">
                      {dua.category}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                      <EditableText id={`dua-title-${dua.id}`} defaultValue={dua.title} />
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPlayingDuaId(dua.id);
                      speakArabicDua(dua.arabic);
                    }}
                    aria-label={`Listen to ${dua.title}`}
                    className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold shrink-0 ${
                      playingDuaId === dua.id
                        ? 'border-[#B8924A] bg-[#082920] text-[#DFC082]'
                        : 'border-[#082920]/15 dark:border-[#DFC082]/25'
                    }`}
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Recite</span>
                  </button>
                </div>

                <p
                  dir="rtl"
                  className="font-arabic text-right text-xl leading-loose text-[#082920] dark:text-[#F5F1E6]"
                >
                  {dua.arabic}
                </p>
                <p className="text-xs italic text-[#5C6B66] dark:text-[#A9BDB5]">
                  {dua.transliteration}
                </p>
              </div>
              <p className="text-sm text-[#082920] dark:text-[#F5F1E6] border-t border-[#082920]/10 dark:border-[#DFC082]/15 pt-2.5">
                {dua.meaning[lang]}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
