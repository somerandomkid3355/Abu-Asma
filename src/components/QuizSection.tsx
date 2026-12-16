import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UMRAH_QUIZ_QUESTIONS } from '../data/quizData';
import { EditableText } from './EditableText';

type QuizLang = 'en' | 'ta' | 'si';
type CategoryFilter = 'All' | 'Madinah Al-Munawwarah' | "Qur'an, Prophets & History";

export const QuizSection: React.FC = () => {
  const { lang } = useApp();
  const [quizLang, setQuizLang] = useState<QuizLang>(
    lang === 'ta' ? 'ta' : lang === 'si' ? 'si' : 'en'
  );
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showSummary, setShowSummary] = useState(false);

  useEffect(() => {
    if (lang === 'ta' || lang === 'si' || lang === 'en') {
      setQuizLang(lang);
    }
  }, [lang]);

  const filteredQuestions = useMemo(() => {
    if (categoryFilter === 'All') return UMRAH_QUIZ_QUESTIONS;
    return UMRAH_QUIZ_QUESTIONS.filter((q) => q.category === categoryFilter);
  }, [categoryFilter]);

  const safeIdx = Math.min(currentIdx, Math.max(0, filteredQuestions.length - 1));
  const currentQ = filteredQuestions[safeIdx];

  const stats = useMemo(() => {
    let answeredCount = 0;
    let correctCount = 0;
    filteredQuestions.forEach((q) => {
      if (q.id in answers) {
        answeredCount++;
        if (answers[q.id] === q.correctIndex) correctCount++;
      }
    });
    return { answeredCount, correctCount, total: filteredQuestions.length };
  }, [answers, filteredQuestions]);

  const handleSelectOption = (optionIdx: number) => {
    if (!currentQ) return;
    if (currentQ.id in answers) return; // Lock answer once chosen
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optionIdx }));
  };

  const resetQuiz = () => {
    setAnswers({});
    setCurrentIdx(0);
    setShowSummary(false);
  };

  const switchCategory = (cat: CategoryFilter) => {
    setCategoryFilter(cat);
    setCurrentIdx(0);
    setShowSummary(false);
  };

  const selectedOption = currentQ ? answers[currentQ.id] : undefined;
  const hasAnswered = selectedOption !== undefined;

  return (
    <section className="space-y-6">
      {/* Header + Language Toggle */}
      <div className="rounded-3xl border border-[#B8924A]/35 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#082920]/10 dark:border-[#DFC082]/15 pb-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
              <Award className="h-3.5 w-3.5" />
              <span>
                <EditableText
                  id="quiz-eyebrow"
                  defaultValue="32 Questions · Madinah Al-Munawwarah & Qur’an History · English, Tamil & Sinhala"
                />
              </span>
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              <EditableText id="quiz-title" defaultValue="Umrah & Islamic Knowledge Quiz" />
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'en', label: 'English' },
                { id: 'ta', label: 'தமிழ்' },
                { id: 'si', label: 'සිංහල' },
              ] as Array<{ id: QuizLang; label: string }>
            ).map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setQuizLang(l.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold luxury-transition ${
                  quizLang === l.id
                    ? 'bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                    : 'bg-[#EDE6D5] dark:bg-[#071D17] text-[#5C6B66] dark:text-[#A9BDB5]'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter + Live Score */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'All', label: 'All (32)' },
                { id: 'Madinah Al-Munawwarah', label: 'Madinah Al-Munawwarah (16)' },
                { id: "Qur'an, Prophets & History", label: "Qur'an, Prophets & History (16)" },
              ] as Array<{ id: CategoryFilter; label: string }>
            ).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => switchCategory(cat.id)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold luxury-transition ${
                  categoryFilter === cat.id
                    ? 'border-[#B8924A] bg-[#EDE6D5] dark:bg-[#071D17] text-[#082920] dark:text-[#DFC082]'
                    : 'border-[#082920]/12 dark:border-[#DFC082]/20 text-[#5C6B66] dark:text-[#A9BDB5]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs font-semibold tabular-nums">
            <span className="rounded-xl bg-[#F6F2E7] dark:bg-[#071D17] px-3 py-1.5 text-[#082920] dark:text-[#DFC082]">
              Score: {stats.correctCount} / {stats.answeredCount} ({stats.total} Total)
            </span>
            <button
              type="button"
              onClick={resetQuiz}
              className="inline-flex items-center gap-1 rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25 px-3 py-1.5 hover:border-[#B8924A]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Quick Question Jump Grid */}
        <div className="flex flex-wrap gap-1.5">
          {filteredQuestions.map((q, idx) => {
            const ans = answers[q.id];
            const isCurrent = idx === safeIdx && !showSummary;
            let pillClass =
              'border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#F6F2E7]/70 dark:bg-[#041410] text-[#5C6B66] dark:text-[#A9BDB5]';
            if (ans !== undefined) {
              pillClass =
                ans === q.correctIndex
                  ? 'border-emerald-600/40 bg-emerald-100/70 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300'
                  : 'border-red-500/40 bg-red-100/70 dark:bg-red-950/50 text-red-800 dark:text-red-300';
            }
            if (isCurrent) {
              pillClass =
                'border-[#082920] dark:border-[#DFC082] bg-[#082920] dark:bg-[#DFC082] text-[#F6F2E7] dark:text-[#041410] font-bold';
            }
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setShowSummary(false);
                  setCurrentIdx(idx);
                }}
                aria-label={`Jump to question ${q.number}`}
                className={`h-8 min-w-[34px] rounded-lg border px-2 text-xs tabular-nums ${pillClass}`}
              >
                {q.number}
              </button>
            );
          })}
        </div>

        {/* Active Question or Summary View */}
        {showSummary ? (
          <div className="rounded-2xl border border-[#B8924A]/40 bg-[#F6F2E7] dark:bg-[#071D17] p-6 sm:p-8 text-center space-y-4">
            <Award className="h-10 w-10 mx-auto text-[#B8924A] dark:text-[#DFC082]" />
            <h3 className="font-display text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              MashaAllah! Quiz Summary
            </h3>
            <p className="text-base font-semibold tabular-nums text-[#082920] dark:text-[#DFC082]">
              You scored {stats.correctCount} out of {stats.total} questions ({Math.round((stats.correctCount / Math.max(1, stats.total)) * 100)}%).
            </p>
            <p className="text-sm text-[#5C6B66] dark:text-[#A9BDB5] max-w-lg mx-auto">
              Every question reinforces authentic Qur’an and Sunnah knowledge for your family’s pilgrimage to Makkah and Madinah.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowSummary(false)}
                className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 px-5 py-2.5 text-xs font-semibold"
              >
                Review Questions
              </button>
              <button
                type="button"
                onClick={resetQuiz}
                className="rounded-xl bg-[#082920] dark:bg-[#DFC082] px-5 py-2.5 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
              >
                Play Again
              </button>
            </div>
          </div>
        ) : (
          currentQ && (
            <div className="rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#F6F2E7]/70 dark:bg-[#071D17] p-5 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#B8924A] dark:text-[#DFC082]">
                <span>
                  Question {currentQ.number} of 32 · {currentQ.category}
                </span>
                <span className="tabular-nums">
                  {safeIdx + 1} / {filteredQuestions.length}
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#082920] dark:text-[#F5F1E6] leading-snug">
                {currentQ.question[quizLang]}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQ.options[quizLang].map((optText, oIdx) => {
                  const isCorrect = oIdx === currentQ.correctIndex;
                  const isPicked = oIdx === selectedOption;

                  let optStyle =
                    'border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] hover:border-[#B8924A]';
                  if (hasAnswered) {
                    if (isCorrect) {
                      optStyle =
                        'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold';
                    } else if (isPicked) {
                      optStyle =
                        'border-red-500 bg-red-50 dark:bg-red-950/60 text-red-900 dark:text-red-200';
                    } else {
                      optStyle =
                        'border-[#082920]/10 dark:border-[#DFC082]/10 bg-[#FFFFFF]/60 dark:bg-[#0B261E]/60 opacity-70';
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(oIdx)}
                      className={`flex items-center justify-between gap-3 rounded-2xl border p-4 text-start text-sm luxury-transition ${optStyle}`}
                    >
                      <span>
                        <strong className="me-2 tabular-nums">
                          {String.fromCharCode(65 + oIdx)}.
                        </strong>
                        {optText}
                      </span>
                      {hasAnswered && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      )}
                      {hasAnswered && isPicked && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <div className="rounded-2xl border border-[#B8924A]/35 bg-[#FFFFFF] dark:bg-[#0B261E] p-4 space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#B8924A] dark:text-[#DFC082]">
                    {selectedOption === currentQ.correctIndex
                      ? 'Correct — BarakAllahu Feekum'
                      : 'Authentic Explanation'}
                  </p>
                  <p className="text-sm text-[#082920] dark:text-[#F5F1E6] leading-relaxed">
                    {currentQ.explanation[quizLang]}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  disabled={safeIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 px-4 py-2.5 text-xs font-semibold disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>

                {safeIdx < filteredQuestions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentIdx((i) => Math.min(filteredQuestions.length - 1, i + 1))}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-5 py-2.5 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
                  >
                    Next Question
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowSummary(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#B8924A] dark:bg-[#DFC082] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] dark:text-[#041410]"
                  >
                    <Award className="h-4 w-4" />
                    View Final Score
                  </button>
                )}
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
};
