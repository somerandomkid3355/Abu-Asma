import React from 'react';
import {
  CheckCircle2,
  Compass,
  Download,
  Globe,
  MessageCircle,
  Moon,
  Phone,
  ShieldCheck,
  Smartphone,
  Sun,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRAND_LOGO_URL } from '../data/seedData';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { Language } from '../types/app';
import { formatWhatsappPhone } from '../utils/calculations';
import { CustomTilesSection, EditableImage } from './EditableElements';
import { EditableText } from './EditableText';

const LANGS: Array<{ id: Language; label: string; sub: string }> = [
  { id: 'en', label: 'English', sub: 'Left-to-Right' },
  { id: 'ar', label: 'العربية', sub: 'اتجاه من اليمين لليسار' },
  { id: 'si', label: 'සිංහල', sub: 'Sinhala' },
  { id: 'ta', label: 'தமிழ்', sub: 'Tamil' },
];

export const AccountView: React.FC = () => {
  const {
    t,
    lang,
    setLang,
    theme,
    setTheme,
    settings,
    setShowInstallModal,
    setActiveTab,
    devUnlocked,
    showToast,
  } = useApp();

  const { isInstallable, isInstalled, install } = usePWAInstall();

  const handleInstall = async () => {
    if (isInstallable) {
      const outcome = await install();
      if (outcome === 'accepted') {
        showToast('Abu Asma app installed');
        return;
      }
    }
    setShowInstallModal(true);
  };

  const waHref = `https://wa.me/${formatWhatsappPhone(settings.organiserWhatsapp)}`;

  return (
    <div className="space-y-8 pb-12">
      <div>
        <p className="text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
          <EditableText
            id="account-eyebrow"
            defaultValue="Device Installation · Language · Appearance · Riyadh Support"
          />
        </p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#082920] dark:text-[#F5F1E6]">
          <EditableText id="account-page-title" defaultValue={t.sections.accountTitle} />
        </h1>
      </div>

      {/* Dedicated "Install App on Your Phone" Card */}
      <section className="rounded-3xl border border-[#B8924A]/40 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <EditableImage
              id="brand-logo"
              defaultSrc={BRAND_LOGO_URL}
              alt="ABU ASMA App Icon"
              wrapperClassName="shrink-0"
              className="h-16 w-16 rounded-2xl object-contain border border-[#B8924A]/30 bg-[#F6F2E7]"
              fallbackTitle="ABU ASMA"
            />
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                <EditableText id="install-card-title" defaultValue="Install App on Your Phone" />
              </h2>
              <p className="text-sm text-[#5C6B66] dark:text-[#A9BDB5] max-w-xl">
                <EditableText
                  id="install-card-desc"
                  defaultValue="Add ABU ASMA to your iPhone or Android home screen for offline boarding passes, the 114-Surah Quran reader, Mosque Mode Tawaf counter, and instant trip alerts."
                  multiline
                />
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {isInstalled ? (
              <span className="inline-flex items-center gap-2 rounded-xl bg-[#EDE6D5] dark:bg-[#071D17] px-4 py-3 text-xs font-semibold text-[#082920] dark:text-[#DFC082]">
                <CheckCircle2 className="h-4 w-4" />
                Installed as App
              </span>
            ) : (
              <button
                type="button"
                onClick={handleInstall}
                className="inline-flex items-center gap-2 rounded-xl bg-[#B8924A] dark:bg-[#DFC082] px-5 py-3 text-sm font-semibold text-[#FFFFFF] dark:text-[#041410] hover:opacity-95"
              >
                <Smartphone className="h-4 w-4" />
                Install Now / iPhone Guide
              </button>
            )}
            <a
              href="/AbuAsma.apk"
              download="AbuAsma.apk"
              onClick={(e) => {
                e.preventDefault();
                setShowInstallModal(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 px-4 py-3 text-xs font-semibold text-[#082920] dark:text-[#F5F1E6]"
            >
              <Download className="h-4 w-4 text-[#B8924A] dark:text-[#DFC082]" />
              Android (.apk)
            </a>
          </div>
        </div>
      </section>

      {/* Language & Theme Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm">
          <h3 className="inline-flex items-center gap-2 font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
            <Globe className="h-5 w-5 text-[#B8924A] dark:text-[#DFC082]" />
            <EditableText id="account-lang-title" defaultValue="App Language" />
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {LANGS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setLang(l.id)}
                className={`rounded-2xl border p-4 text-start luxury-transition ${
                  lang === l.id
                    ? 'border-[#B8924A] bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                    : 'border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#F6F2E7]/60 dark:bg-[#071D17] hover:border-[#B8924A]'
                }`}
              >
                <p className="text-sm font-bold">{l.label}</p>
                <p className="text-xs opacity-75 mt-0.5">{l.sub}</p>
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm">
          <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
            <EditableText id="account-theme-title" defaultValue="Appearance Theme" />
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`flex flex-col items-start gap-2 rounded-2xl border p-4 luxury-transition ${
                theme === 'light'
                  ? 'border-[#B8924A] bg-[#EDE6D5] text-[#082920]'
                  : 'border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#F6F2E7]/40 dark:bg-[#071D17]'
              }`}
            >
              <Sun className="h-5 w-5 text-[#B8924A]" />
              <div>
                <p className="text-sm font-bold">Warm Alabaster</p>
                <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">Daylight Cream</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`flex flex-col items-start gap-2 rounded-2xl border p-4 luxury-transition ${
                theme === 'dark'
                  ? 'border-[#DFC082] bg-[#041410] text-[#F5F1E6]'
                  : 'border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#F6F2E7]/40 dark:bg-[#071D17]'
              }`}
            >
              <Moon className="h-5 w-5 text-[#DFC082]" />
              <div>
                <p className="text-sm font-bold">Royal Midnight Emerald</p>
                <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">Night &amp; Haram Mode</p>
              </div>
            </button>
          </div>
        </section>
      </div>

      {/* Support & Organiser Studio Entry */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm">
          <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
            <EditableText id="account-desk-title" defaultValue="Organiser Direct Desk" />
          </h3>
          <p className="text-sm text-[#5C6B66] dark:text-[#A9BDB5]">
            <EditableText
              id="account-desk-sub"
              defaultValue={`${settings.organiserName} · ${settings.bankAccountName}`}
            />
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${settings.organiserWhatsapp.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 px-4 py-2.5 text-xs font-semibold"
            >
              <Phone className="h-4 w-4 text-[#B8924A]" />
              <EditableText id="account-phone-text" defaultValue={settings.organiserWhatsapp} />
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-4 py-2.5 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Desk
            </a>
            <button
              type="button"
              onClick={() => setActiveTab('journeys')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#B8924A] px-4 py-2.5 text-xs font-semibold text-[#B8924A] dark:text-[#DFC082]"
            >
              <Compass className="h-4 w-4" />
              Official Departure Pin (See Journeys)
            </button>
          </div>
        </section>

        <section className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 flex flex-col justify-between gap-4 shadow-sm">
          <div>
            <h3 className="inline-flex items-center gap-2 font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              <ShieldCheck className="h-5 w-5 text-[#B8924A] dark:text-[#DFC082]" />
              <EditableText
                id="account-studio-title"
                defaultValue="Organiser Operations Studio"
              />
            </h3>
            <p className="mt-1 text-sm text-[#5C6B66] dark:text-[#A9BDB5]">
              {devUnlocked
                ? 'Studio is currently unlocked — live inline editing of all texts, photos, QR codes, and map pins is active.'
                : 'Manage pilgrim manifest, coach seat swaps, family food matrix, and hotel room requests.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('dev')}
            className="self-start rounded-xl bg-[#082920] dark:bg-[#DFC082] px-5 py-2.5 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
          >
            {devUnlocked ? 'Open Organiser Studio' : 'Unlock Organiser Studio'}
          </button>
        </section>
      </div>

      <CustomTilesSection sectionId="account" />
    </div>
  );
};
