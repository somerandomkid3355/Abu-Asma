import React, { useState } from 'react';
import {
  Bot,
  Loader2,
  MessageSquareHeart,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { MadhhabPreference } from '../types/app';
import { EditableText } from './EditableText';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

const MADHHABS: MadhhabPreference[] = ['General', 'Hanafi', "Shafi'i", 'Maliki', 'Hanbali'];

const QUICK_CHIPS = [
  'When do men wear Ihram from Riyadh?',
  'What invalidates Tawaf or requires Fidyah?',
  'Women’s Umrah hair cutting & veil rulings',
  'How to book Rawdah permit in Nusuk?',
  'Al Furqan Mosque Riyadh departure & parking rules',
];

export const MurshidPanel: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { lang, t } = useApp();
  const [madhhab, setMadhhab] = useState<MadhhabPreference>('General');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-murshid',
      role: 'assistant',
      text: 'Assalamu Alaikum wa Rahmatullahi wa Barakatuh! I am Abu Asma AI Murshid. Select your Madhhab preference above and ask any question about Umrah Manasik, Qarn al-Manazil Miqat, women’s rulings, Rawdah Nusuk permits, or our Riyadh departures.',
    },
  ]);

  const askQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;
    setErrorMsg(null);

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/murshid', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          lang,
          madhhab,
          history: nextHistory.slice(-6).map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Could not reach Abu Asma AI Murshid.');
      }
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.answer,
        },
      ]);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to reach Abu Asma AI Murshid.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={
        compact
          ? 'flex flex-col h-full space-y-3'
          : 'rounded-3xl border border-[#B8924A]/35 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-8 space-y-5 shadow-sm'
      }
    >
      {!compact && (
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#082920]/10 dark:border-[#DFC082]/15 pb-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                <EditableText id="murshid-eyebrow" defaultValue={t.superApp.murshidEyebrow} />
              </span>
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              <EditableText id="murshid-title" defaultValue={t.superApp.murshidTitle} />
            </h2>
          </div>
        </div>
      )}

      {/* Madhhab Selector */}
      <div className="flex flex-wrap items-center gap-1.5">
        {MADHHABS.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMadhhab(m)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold luxury-transition ${
              madhhab === m
                ? 'bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                : 'bg-[#EDE6D5] dark:bg-[#071D17] text-[#5C6B66] dark:text-[#A9BDB5]'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Quick Chips */}
      <div className="flex flex-wrap gap-1.5">
        {QUICK_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => askQuestion(chip)}
            className="rounded-lg border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#F6F2E7]/80 dark:bg-[#071D17] px-3 py-1.5 text-xs font-medium text-[#082920] dark:text-[#F5F1E6] hover:border-[#B8924A]"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Messages Feed */}
      <div
        className={`flex-1 overflow-y-auto luxury-scroll rounded-2xl border border-[#082920]/10 dark:border-[#DFC082]/15 bg-[#F6F2E7]/60 dark:bg-[#041410]/60 p-4 space-y-3 ${
          compact ? 'min-h-[240px] max-h-[340px]' : 'min-h-[220px] max-h-[360px]'
        }`}
      >
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm whitespace-pre-line leading-relaxed ${
                m.role === 'user'
                  ? 'bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                  : 'bg-[#FFFFFF] dark:bg-[#0B261E] border border-[#082920]/10 dark:border-[#DFC082]/20 text-[#082920] dark:text-[#F5F1E6]'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Consulting Umrah Fiqh &amp; Riyadh guide...</span>
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-red-500/40 bg-red-50 dark:bg-red-950/30 px-4 py-2.5 text-xs text-red-700 dark:text-red-300">
          {errorMsg}
        </div>
      )}

      {/* Ask Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          askQuestion(input);
        }}
        className="flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.superApp.murshidPlaceholder}
          aria-label="Ask Abu Asma AI Murshid"
          className="flex-1 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-4 py-3 text-sm focus:border-[#B8924A] focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="Send question to AI Murshid"
          className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-4 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410] disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
          <span className="hidden sm:inline">{t.superApp.askMurshidBtn}</span>
        </button>
      </form>
    </div>
  );
};

export const MurshidFloatingButton: React.FC = () => {
  const { murshidOpen, setMurshidOpen, t } = useApp();

  return (
    <>
      <button
        type="button"
        onClick={() => setMurshidOpen(true)}
        aria-label={t.superApp.murshidTitle}
        className="no-print fixed bottom-[76px] min-[960px]:bottom-6 end-3 min-[960px]:end-auto min-[960px]:start-6 z-40 inline-flex items-center gap-1.5 rounded-full min-[960px]:rounded-2xl border border-[#DFC082]/50 bg-[#082920]/95 dark:bg-[#DFC082]/95 px-3.5 py-2.5 min-[960px]:px-4 min-[960px]:py-3 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410] shadow-xl hover:opacity-95 backdrop-blur-md luxury-transition"
      >
        <Bot className="h-4 w-4 text-[#DFC082] dark:text-[#041410]" />
        <span>{t.superApp.murshidShortBtn}</span>
      </button>

      {murshidOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.superApp.murshidTitle}
          onClick={() => setMurshidOpen(false)}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#041410]/70 backdrop-blur-sm p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl border border-[#B8924A]/45 bg-[#FFFFFF] dark:bg-[#0B261E] p-5 sm:p-7 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#082920]/10 dark:border-[#DFC082]/15 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-[#082920] dark:bg-[#DFC082] text-[#DFC082] dark:text-[#041410] flex items-center justify-center">
                  <MessageSquareHeart className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                    {t.superApp.murshidTitle}
                  </h3>
                  <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                    {t.superApp.murshidEyebrow}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMurshidOpen(false)}
                aria-label="Close AI Murshid"
                className="h-9 w-9 inline-flex items-center justify-center rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <MurshidPanel compact />
          </div>
        </div>
      )}
    </>
  );
};
