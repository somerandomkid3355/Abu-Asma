import React, { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Pause,
  Play,
  Search,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { OFFLINE_SURAH_VERSES, SURAH_INDEX, type SurahAyah } from '../data/islamicData';
import { EditableText } from './EditableText';

type ReciterId = 'alafasy' | 'sudais';

const RECITERS: Array<{ id: ReciterId; name: string; buildUrl: (num: number) => string }> = [
  {
    id: 'alafasy',
    name: 'Sheikh Mishary Rashid Alafasy',
    buildUrl: (n) => `https://server8.mp3quran.net/afs/${String(n).padStart(3, '0')}.mp3`,
  },
  {
    id: 'sudais',
    name: 'Sheikh Abdul Rahman Al-Sudais',
    buildUrl: (n) => `https://server11.mp3quran.net/sds/${String(n).padStart(3, '0')}.mp3`,
  },
];

function toArabicDigits(n: number): string {
  return String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
}

export const QuranReader: React.FC = () => {
  const { lang, t, showToast } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyPinned, setOnlyPinned] = useState(false);
  const [selectedSurahNum, setSelectedSurahNum] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('abuasma_quran_bookmark') || 1);
    } catch {
      return 1;
    }
  });
  const [bookmarkSurah, setBookmarkSurah] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('abuasma_quran_bookmark') || 1);
    } catch {
      return 1;
    }
  });
  const [verses, setVerses] = useState<SurahAyah[]>(OFFLINE_SURAH_VERSES[1] ?? []);
  const [loadingSurah, setLoadingSurah] = useState(false);
  const [surahFetchNote, setSurahFetchNote] = useState<string | null>(null);

  // Audio player state
  const [reciter, setReciter] = useState<ReciterId>('alafasy');
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const selectedSurah =
    SURAH_INDEX.find((s) => s.number === selectedSurahNum) ?? SURAH_INDEX[0];

  const filteredSurahs = SURAH_INDEX.filter((s) => {
    if (onlyPinned && !s.pinnedUmrah) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      s.nameEnglish.toLowerCase().includes(q) ||
      s.nameArabic.includes(searchQuery.trim()) ||
      s.meaning.en.toLowerCase().includes(q) ||
      String(s.number) === q.trim()
    );
  });

  useEffect(() => {
    let active = true;
    setSurahFetchNote(null);

    const cacheKey = `abuasma_surah_cache_${selectedSurahNum}`;
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached) as SurahAyah[];
        if (parsed.length > 0) {
          setVerses(parsed);
          return;
        }
      }
    } catch {
      // ignore
    }

    const offlineSeed = OFFLINE_SURAH_VERSES[selectedSurahNum];
    if (offlineSeed && selectedSurahNum !== 2 && selectedSurahNum !== 18 && selectedSurahNum !== 36 && selectedSurahNum !== 55 && selectedSurahNum !== 67) {
      setVerses(offlineSeed);
      return;
    }

    setLoadingSurah(true);
    if (offlineSeed) {
      setVerses(offlineSeed);
    }

    fetch(
      `https://api.alquran.cloud/v1/surah/${selectedSurahNum}/editions/quran-uthmani,en.sahih`
    )
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Network error'))))
      .then((data) => {
        if (!active) return;
        const arabicEdition = data?.data?.[0]?.ayahs;
        const enEdition = data?.data?.[1]?.ayahs;
        if (Array.isArray(arabicEdition) && arabicEdition.length > 0) {
          const combined: SurahAyah[] = arabicEdition.map(
            (a: { numberInSurah: number; text: string }, idx: number) => {
              const seedMatch = offlineSeed?.find(
                (s) => s.numberInSurah === a.numberInSurah
              );
              return {
                numberInSurah: a.numberInSurah,
                arabic: a.text,
                en: enEdition?.[idx]?.text ?? seedMatch?.en ?? '',
                si: seedMatch?.si,
                ta: seedMatch?.ta,
              };
            }
          );
          setVerses(combined);
          try {
            localStorage.setItem(cacheKey, JSON.stringify(combined));
          } catch {
            // ignore quota limits for large surahs
          }
        }
      })
      .catch(() => {
        if (!active) return;
        if (!offlineSeed) {
          setVerses([]);
          setSurahFetchNote(
            'Offline mode: Full text for pinned Umrah Surahs (Al-Fatihah, Al-Kahf, Yaseen, Ar-Rahman, Al-Mulk, Quls) is pre-cached; connect to internet to stream all 114 Surahs.'
          );
        }
      })
      .finally(() => {
        if (active) setLoadingSurah(false);
      });

    return () => {
      active = false;
    };
  }, [selectedSurahNum]);

  useEffect(() => {
    setIsPlaying(false);
    setAudioError(null);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [selectedSurahNum, reciter]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setAudioError(null);
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
          setAudioError('Audio stream requires active internet connection.');
        });
    }
  };

  const saveBookmark = () => {
    setBookmarkSurah(selectedSurahNum);
    try {
      localStorage.setItem('abuasma_quran_bookmark', String(selectedSurahNum));
    } catch {
      // ignore
    }
    showToast(`Bookmarked Surah ${selectedSurah.nameEnglish}`);
  };

  const reciterObj = RECITERS.find((r) => r.id === reciter) ?? RECITERS[0];

  return (
    <section className="rounded-3xl border border-[#B8924A]/35 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#082920]/10 dark:border-[#DFC082]/15 pb-5">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
            <BookOpen className="h-3.5 w-3.5" />
            <span>
              <EditableText id="quran-eyebrow" defaultValue={t.superApp.quranEyebrow} />
            </span>
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
            <EditableText id="quran-title" defaultValue={t.superApp.quranTitle} />
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedSurahNum(bookmarkSurah)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25 px-3.5 py-2 text-xs font-semibold text-[#082920] dark:text-[#F5F1E6]"
          >
            <Bookmark className="h-3.5 w-3.5 text-[#B8924A] dark:text-[#DFC082]" />
            <span>Resume #{bookmarkSurah}</span>
          </button>
          <button
            type="button"
            onClick={saveBookmark}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-3.5 py-2 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span>{t.superApp.saveBookmark}</span>
          </button>
        </div>
      </div>

      {/* 114-Surah Search & Pinned Filter + Reader Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Searchable 114-Surah Index */}
        <div className="lg:col-span-4 space-y-3">
          <div className="relative">
            <Search className="h-4 w-4 text-[#5C6B66] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.superApp.searchSurahPlaceholder}
              aria-label="Search 114 Surahs"
              className="w-full rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] ps-10 pe-3.5 py-2.5 text-sm focus:border-[#B8924A] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 rounded-xl bg-[#EDE6D5] dark:bg-[#071D17] p-1">
            <button
              type="button"
              onClick={() => setOnlyPinned(false)}
              className={`flex-1 rounded-lg py-1.5 text-xs font-semibold luxury-transition ${
                !onlyPinned
                  ? 'bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                  : 'text-[#5C6B66] dark:text-[#A9BDB5]'
              }`}
            >
              All 114 Surahs
            </button>
            <button
              type="button"
              onClick={() => setOnlyPinned(true)}
              className={`flex-1 rounded-lg py-1.5 text-xs font-semibold luxury-transition ${
                onlyPinned
                  ? 'bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                  : 'text-[#5C6B66] dark:text-[#A9BDB5]'
              }`}
            >
              Pinned Umrah
            </button>
          </div>

          <div className="max-h-[420px] overflow-y-auto luxury-scroll space-y-1.5 pe-1">
            {filteredSurahs.map((s) => {
              const active = s.number === selectedSurahNum;
              return (
                <button
                  key={s.number}
                  type="button"
                  onClick={() => setSelectedSurahNum(s.number)}
                  className={`w-full flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-start luxury-transition ${
                    active
                      ? 'border-[#B8924A] bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                      : 'border-[#082920]/10 dark:border-[#DFC082]/15 bg-[#F6F2E7]/60 dark:bg-[#071D17] hover:border-[#B8924A]/60'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="h-7 w-7 shrink-0 inline-flex items-center justify-center rounded-lg bg-[#B8924A]/20 text-xs font-bold tabular-nums">
                      {s.number}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate">{s.nameEnglish}</p>
                      <p className="text-[11px] opacity-75 truncate">
                        {s.meaning.en} · {s.ayahCount} Ayahs
                      </p>
                    </div>
                  </div>
                  <span className="font-arabic text-base shrink-0 ms-2">
                    {s.nameArabic}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Mushaf Reader & Audio Player */}
        <div className="lg:col-span-8 space-y-4">
          {/* Reciter & Audio Player Bar */}
          <div className="rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#F6F2E7] dark:bg-[#071D17] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#B8924A] dark:text-[#DFC082]">
                Surah {selectedSurah.number} · {selectedSurah.place} · {selectedSurah.ayahCount} Verses
              </p>
              <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                {selectedSurah.nameEnglish}{' '}
                <span className="font-arabic text-[#B8924A] dark:text-[#DFC082] ms-2">
                  سورة {selectedSurah.nameArabic}
                </span>
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={reciter}
                onChange={(e) => setReciter(e.target.value as ReciterId)}
                aria-label="Choose Quran Reciter"
                className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#FFFFFF] dark:bg-[#0B261E] px-3 py-2 text-xs font-semibold"
              >
                {RECITERS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-4 py-2 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410] whitespace-nowrap"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play Surah'}</span>
              </button>
            </div>
            <audio
              ref={audioRef}
              src={reciterObj.buildUrl(selectedSurah.number)}
              onEnded={() => setIsPlaying(false)}
              onError={() => {
                setIsPlaying(false);
                setAudioError('Audio stream unavailable offline.');
              }}
            />
          </div>

          {audioError && (
            <p className="text-xs font-medium text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
              <Volume2 className="h-3.5 w-3.5" />
              {audioError}
            </p>
          )}

          {/* Verses List */}
          <div className="rounded-2xl border border-[#082920]/10 dark:border-[#DFC082]/15 bg-[#F6F2E7]/50 dark:bg-[#041410]/60 p-5 sm:p-6 max-h-[420px] overflow-y-auto luxury-scroll space-y-5">
            {selectedSurah.number !== 1 && selectedSurah.number !== 9 && (
              <p
                dir="rtl"
                className="font-arabic text-center text-2xl text-[#B8924A] dark:text-[#DFC082] pb-2 border-b border-[#082920]/10 dark:border-[#DFC082]/15"
              >
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
            )}

            {loadingSurah && verses.length === 0 && (
              <p className="text-sm text-[#5C6B66] dark:text-[#A9BDB5] text-center py-6">
                Loading Uthmani script...
              </p>
            )}

            {surahFetchNote && (
              <div className="rounded-xl border border-[#B8924A]/30 bg-[#EDE6D5]/60 dark:bg-[#071D17] p-4 text-xs text-[#082920] dark:text-[#F5F1E6] flex items-start gap-2">
                <Sparkles className="h-4 w-4 text-[#B8924A] shrink-0 mt-0.5" />
                <span>{surahFetchNote}</span>
              </div>
            )}

            {verses.map((ayah) => {
              const translation =
                lang === 'si' && ayah.si
                  ? ayah.si
                  : lang === 'ta' && ayah.ta
                  ? ayah.ta
                  : ayah.en;
              return (
                <div
                  key={ayah.numberInSurah}
                  className="border-b border-[#082920]/10 dark:border-[#DFC082]/15 pb-4 last:border-b-0 space-y-2"
                >
                  <p
                    dir="rtl"
                    className="font-arabic text-right text-2xl sm:text-[26px] leading-[2] text-[#082920] dark:text-[#F5F1E6]"
                  >
                    {ayah.arabic}{' '}
                    <span className="inline-block text-lg text-[#B8924A] dark:text-[#DFC082] ms-1.5">
                      ﴿{toArabicDigits(ayah.numberInSurah)}﴾
                    </span>
                  </p>
                  {lang !== 'ar' && translation && (
                    <p className="text-sm text-[#5C6B66] dark:text-[#A9BDB5] leading-relaxed">
                      <span className="tabular-nums font-semibold text-[#B8924A] dark:text-[#DFC082] me-1.5">
                        {ayah.numberInSurah}.
                      </span>
                      {translation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
