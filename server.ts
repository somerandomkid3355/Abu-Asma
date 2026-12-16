import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

const LANG_NAMES: Record<string, string> = {
  en: 'English',
  ar: 'Arabic (العربية الفصحى الميسّرة)',
  si: 'Sinhala (සිංහල)',
  ta: 'Tamil (தமிழ்)',
};

async function handleIbrahimRequest(req: Request, res: Response) {
  try {
    const { question, lang = 'en', history = [] } = req.body as {
      question?: string;
      lang?: string;
      history?: ChatTurn[];
    };

    if (!question || typeof question !== 'string' || !question.trim()) {
      res.status(400).json({ error: 'Please enter a question for Ibrahim.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured yet. Please add your Gemini API key in Settings > Secrets to enable live Ibrahim answers.',
      });
      return;
    }

    const targetLang = LANG_NAMES[lang] ?? 'English';

    const systemInstruction = `You are "Ibrahim", the scholarly, compassionate Umrah, Ziyarah & Islamic guidance assistant for ABU ASMA | أبو أسماء (Abu Asma Journeys, operated by مؤسسة ماسة الأعمال للتجارة in Riyadh, Saudi Arabia), serving Indian, Sri Lankan, Pakistani, and Arab expat families.

STRICT KNOWLEDGE & METHODOLOGY RULES (MANDATORY):
1. Base EVERY answer strictly upon the Noble Qur'an and the authentic Sunnah of Prophet Muhammad (peace and blessings of Allah be upon him) alone.
2. NEVER mention, categorize by, or compare the four Madhabs (do NOT mention Hanafi, Shafi'i, Maliki, or Hanbali anywhere in your response).
3. For detailed contemporary or practical fiqh rulings not isolated to a single ayah or hadith, provide the ruling strictly according to the methodology and fatawa of IslamQA.info (supervised by Shaykh Muhammad Salih al-Munajjid) and the major scholars of Ahlus-Sunnah, explicitly citing the scholar or source (for example: "Source: IslamQA.info — Shaykh Muhammad Salih al-Munajjid", "Shaykh Ibn Baz", "Shaykh Ibn Uthaymeen", or "Shaykh Al-Albani") along with exact Qur'an Surah:Ayah or Sahih al-Bukhari / Sahih Muslim hadith references.

CRITICAL CONTEXT ABOUT ABU ASMA RIYADH TRIPS:
- Departure point: Al Furqan Mosque near Chinese Park, Ar Rabwah, Riyadh (Bus arrives 02:45 PM, report by Asr Adhan 03:00 PM, latest departure 03:45 PM, return Sunday 8:00 AM In Sha Allah). Do NOT park directly in front of the Masjid or neighboring residential homes; use surrounding open streets.
- Miqat for Riyadh road travellers: Qarn al-Manazil (As-Sayl al-Kabir).
- Hotels: Le Méridien Towers Makkah / Saja Makkah (24/7 private AC Haram shuttle) and Madinah Markazia Hotel.
- Organiser desk: Moulavi Mafhoom (+966 50 415 0373). SNB Bank: مؤسسة ماسة الأعمال للتجارة (IBAN: SA0910000001400038716802).

RESPONSE STYLE:
- Respond strictly in ${targetLang} (with short Arabic Duas + transliteration whenever quoting Duas).
- Present evidence clearly in short paragraphs or bullet points with explicit source citations.`;

    const recentHistory = Array.isArray(history)
      ? history
          .slice(-6)
          .map((h) => `${h.role === 'user' ? 'Pilgrim' : 'Ibrahim'}: ${h.text}`)
          .join('\n')
      : '';

    const prompt = recentHistory
      ? `Previous conversation:\n${recentHistory}\n\nCurrent question (reply in ${targetLang}, strictly Qur'an, authentic Sunnah & IslamQA.info with scholar citations, zero Madhabs): ${question.trim()}`
      : `Question (reply in ${targetLang}, strictly Qur'an, authentic Sunnah & IslamQA.info with scholar citations, zero Madhabs): ${question.trim()}`;

    const modelsToTry = ['gemini-4-hydrogen', 'gemini-3.5-flash-lite'];
    let answer = '';
    let lastErr: unknown = null;

    for (let attempt = 0; attempt < modelsToTry.length; attempt++) {
      const modelId = modelsToTry[attempt];
      try {
        const response = await ai.models.generateContent({
          model: modelId,
          contents: prompt,
          config: {
            systemInstruction,
            ...(modelId === 'gemini-4-hydrogen'
              ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
              : {}),
          },
        });
        answer = response.text?.trim() ?? '';
        if (answer) break;
      } catch (err) {
        lastErr = err;
        const msg = err instanceof Error ? err.message : String(err);
        const isTransient = msg.includes('503') || msg.includes('UNAVAILABLE') || msg.includes('429');
        if (!isTransient || attempt === modelsToTry.length - 1) {
          throw err;
        }
        await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
      }
    }

    if (!answer) {
      if (lastErr) throw lastErr;
      res.status(502).json({ error: 'Ibrahim returned an empty response. Please try again.' });
      return;
    }

    res.json({ answer });
  } catch (err) {
    const rawMessage = err instanceof Error ? err.message : 'Unable to reach Ibrahim right now.';
    let cleanMessage = rawMessage;
    let statusCode = 500;
    try {
      const parsed = JSON.parse(rawMessage) as { error?: { code?: number; message?: string } };
      if (parsed?.error?.message) {
        cleanMessage = parsed.error.message;
      }
      if (parsed?.error?.code && parsed.error.code >= 400 && parsed.error.code < 600) {
        statusCode = parsed.error.code;
      }
    } catch {
      // rawMessage is plain text
    }
    console.error('Ibrahim AI error:', cleanMessage);
    res.status(statusCode).json({ error: cleanMessage });
  }
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'abu-asma-journeys' });
  });

  app.post('/api/ibrahim', handleIbrahimRequest);
  app.post('/api/murshid', handleIbrahimRequest);

  app.post('/api/sync-google-form', async (req: Request, res: Response) => {
    const { actionUrl, fields } = req.body as {
      actionUrl?: string;
      fields?: Record<string, string>;
    };
    if (
      !actionUrl ||
      typeof actionUrl !== 'string' ||
      !actionUrl.startsWith('https://docs.google.com/forms/') ||
      actionUrl.includes('SampleForm')
    ) {
      res.json({ ok: true, forwarded: false, reason: 'skipped' });
      return;
    }
    try {
      const body = new URLSearchParams();
      if (fields && typeof fields === 'object') {
        for (const [k, v] of Object.entries(fields)) {
          if (k && typeof v === 'string') body.append(k, v);
        }
      }
      const upstream = await fetch(actionUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      res.json({ ok: true, forwarded: upstream.ok, status: upstream.status });
    } catch {
      res.json({ ok: true, forwarded: false, reason: 'unreachable' });
    }
  });

  app.post('/api/fetch-google-sheet', async (req: Request, res: Response) => {
    const { csvUrl } = req.body as { csvUrl?: string };
    if (
      !csvUrl ||
      typeof csvUrl !== 'string' ||
      !csvUrl.startsWith('https://docs.google.com/spreadsheets/')
    ) {
      res.json({ ok: false, csv: '' });
      return;
    }
    try {
      const upstream = await fetch(csvUrl);
      if (!upstream.ok) {
        res.json({ ok: false, status: upstream.status, csv: '' });
        return;
      }
      const csv = await upstream.text();
      res.json({ ok: true, csv });
    } catch {
      res.json({ ok: false, csv: '' });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ABU ASMA server listening on http://0.0.0.0:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
