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

const MADHHAB_GUIDANCE: Record<string, string> = {
  General: 'Provide balanced, mainstream Sunni guidance noting where Hanafi and Shafi\'i/Hanbali scholars differ briefly when relevant for Indian, Sri Lankan, and Pakistani pilgrims.',
  Hanafi: 'Prioritize Hanafi Fiqh rulings (e.g. Wajib vs Sunnah in Tawaf/Sa\'i, Hair cutting 1/4 of head minimum, Dam/Fidyah triggers, women\'s face veil touching rules), noting respectfully when another Madhhab offers ease for crowds.',
  'Shafi\'i': 'Prioritize Shafi\'i Fiqh rulings (e.g. Wudu requirement during Tawaf, Niyyah alignment, trimming at least 3 strands, Al-Fatihah clarity, Mashaf handling), very helpful for Sri Lankan and Kerala Shafi\'i pilgrims.',
  Maliki: 'Prioritize Maliki Fiqh rulings for Tawaf, Sa\'i, and Ihram restrictions clearly and concisely.',
  Hanbali: 'Prioritize Hanbali Fiqh rulings common in Saudi Arabia (Haramain guidance, Miqat Qarn al-Manazil, hair cutting across the whole head).',
};

const LANG_NAMES: Record<string, string> = {
  en: 'English',
  ar: 'Arabic (العربية الفصحى الميسّرة)',
  si: 'Sinhala (සිංහල)',
  ta: 'Tamil (தமிழ்)',
};

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'abu-asma-journeys' });
  });

  app.post('/api/murshid', async (req: Request, res: Response) => {
    try {
      const { question, lang = 'en', madhhab = 'General', history = [] } = req.body as {
        question?: string;
        lang?: string;
        madhhab?: string;
        history?: ChatTurn[];
      };

      if (!question || typeof question !== 'string' || !question.trim()) {
        res.status(400).json({ error: 'Please enter a question for Abu Asma AI Murshid.' });
        return;
      }

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'GEMINI_API_KEY is not configured yet. Please add your Gemini API key in Settings > Secrets to enable live AI Murshid answers.',
        });
        return;
      }

      const targetLang = LANG_NAMES[lang] ?? 'English';
      const fiqhInstruction = MADHHAB_GUIDANCE[madhhab] ?? MADHHAB_GUIDANCE.General;

      const systemInstruction = `You are "Abu Asma AI Murshid", the warm, scholarly, and practical Umrah & Ziyarah assistant for ABU ASMA | أبو أسماء (Abu Asma Journeys, operated by مؤسسة ماسة الأعمال للتجارة in Riyadh, Saudi Arabia), serving Indian, Sri Lankan, Pakistani, and Arab expat families.

CRITICAL CONTEXT ABOUT OUR RIYADH TRIPS:
- Departure point: Al Furqan Mosque near Chinese Park, Ar Rabwah, Riyadh (Bus arrives 02:45 PM, report by Asr Adhan 03:00 PM, latest departure 03:45 PM, return Sunday 8:00 AM In Sha Allah). Do not park directly in front of the Masjid or residential entrances; use surrounding open streets.
- Miqat for Riyadh road travellers: Qarn al-Manazil (As-Sayl al-Kabir).
- Hotels: Le Méridien Towers Makkah / Saja Makkah (with 24/7 private AC Haram shuttle) and Madinah Markazia Hotel.
- Organiser desk: Moulavi Mafhoom (+966 50 415 0373). SNB Bank: مؤسسة ماسة الأعمال للتجارة (IBAN: SA0910000001400038716802).

FIQH & RESPONSE STYLE:
- ${fiqhInstruction}
- Respond strictly in ${targetLang} (with concise Arabic Duas included alongside transliteration when quoting Duas).
- Keep answers warm, clear, well-structured in short paragraphs or bullet points, and directly practical for families travelling with elders or children.`;

      const recentHistory = Array.isArray(history)
        ? history
            .slice(-6)
            .map((h) => `${h.role === 'user' ? 'Pilgrim' : 'Murshid'}: ${h.text}`)
            .join('\n')
        : '';

      const prompt = recentHistory
        ? `Previous conversation:\n${recentHistory}\n\nCurrent question (${madhhab} Fiqh preference, reply in ${targetLang}): ${question.trim()}`
        : `Question (${madhhab} Fiqh preference, reply in ${targetLang}): ${question.trim()}`;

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
        res.status(502).json({ error: 'The assistant returned an empty response. Please try again.' });
        return;
      }

      res.json({ answer });
    } catch (err) {
      const rawMessage = err instanceof Error ? err.message : 'Unable to reach AI Murshid right now.';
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
        // rawMessage is already plain text
      }
      console.error('AI Murshid error:', cleanMessage);
      res.status(statusCode).json({ error: cleanMessage });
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
