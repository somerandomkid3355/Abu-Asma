import React from 'react';
import {
  Compass,
  Ticket,
  BookOpen,
  User,
  ShieldCheck,
  Sun,
  Moon,
  Download,
  Lock,
  ArrowLeftRight,
  Globe,
  UtensilsCrossed,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRAND_LOGO_URL } from '../data/seedData';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { Language, TabId } from '../types/app';

const LANG_OPTIONS: Array<{ id: Language; label: string }> = [
  { id: 'en', label: 'EN' },
  { id: 'ar', label: 'العربية' },
  { id: 'si', label: 'සිංහල' },
  { id: 'ta', label: 'தமிழ்' },
];

export const TopNav: React.FC = () => {
  const {
    lang,
    setLang,
    t,
    theme,
    toggleTheme,
    activeTab,
    setActiveTab,
    devUnlocked,
    lockDev,
    registerLogoTap,
    setShowInstallModal,
    getImage,
    showToast,
  } = useApp();

  const { isInstallable, isInstalled, install } = usePWAInstall();
  const brandLogoSrc = getImage('brand-logo', BRAND_LOGO_URL);

  const handleInstallClick = async () => {
    if (isInstallable) {
      const outcome = await install();
      if (outcome === 'accepted') {
        showToast('Abu Asma app installed');
        return;
      }
    }
    setShowInstallModal(true);
  };

  const navItems: Array<{ id: TabId; label: string; icon: React.ReactNode }> = [
    { id: 'journeys', label: t.nav.journeys, icon: <Compass className="h-[18px] w-[18px]" /> },
    { id: 'dining', label: t.nav.dining, icon: <UtensilsCrossed className="h-[18px] w-[18px]" /> },
    { id: 'tickets', label: t.nav.tickets, icon: <Ticket className="h-[18px] w-[18px]" /> },
    { id: 'guide', label: t.nav.guide, icon: <BookOpen className="h-[18px] w-[18px]" /> },
    { id: 'account', label: t.nav.account, icon: <User className="h-[18px] w-[18px]" /> },
    { id: 'dev', label: t.nav.dev, icon: <ShieldCheck className="h-[18px] w-[18px]" /> },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#082920]/10 dark:border-[#DFC082]/15 bg-[#F6F2E7]/95 dark:bg-[#041410]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-2 sm:gap-3 px-3 sm:px-6 h-16 sm:h-[72px]">
          {/* Brand Logo + Full Wordmark (Never Truncates in any language) */}
          <button
            type="button"
            onClick={registerLogoTap}
            aria-label="ABU ASMA Brand Logo"
            className="flex items-center gap-2 sm:gap-2.5 shrink-0 text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A] rounded-lg"
          >
            <img
              src={brandLogoSrc}
              alt="ABU ASMA | أبو أسماء Official Logo"
              referrerPolicy="no-referrer"
              className="h-9 w-9 sm:h-[44px] sm:w-[44px] shrink-0 object-contain rounded-lg border border-[#B8924A]/25 bg-[#F6F2E7]"
            />
            <span className="font-display text-[15px] sm:text-lg lg:text-xl font-bold tracking-wide text-[#082920] dark:text-[#F5F1E6] whitespace-nowrap shrink-0">
              ABU ASMA <span className="text-[#B8924A] dark:text-[#DFC082]">| أبو أسماء</span>
            </span>
          </button>

          {/* Desktop 6-Tab Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden min-[960px]:flex items-center gap-3.5 lg:gap-5"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`relative py-2 text-[13px] lg:text-sm font-medium whitespace-nowrap shrink-0 luxury-transition ${
                    isActive
                      ? 'text-[#082920] dark:text-[#DFC082] font-semibold'
                      : 'text-[#5C6B66] dark:text-[#A9BDB5] hover:text-[#082920] dark:hover:text-[#F5F1E6]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#B8924A] dark:bg-[#DFC082] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Language Pill, Theme, Install App */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* 4-Language Switcher Pill */}
            <div
              role="group"
              aria-label="Language switcher"
              className="hidden sm:flex items-center rounded-lg border border-[#082920]/15 dark:border-[#DFC082]/25 bg-[#EDE6D5]/70 dark:bg-[#0B261E] p-0.5 shrink-0"
            >
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLang(opt.id)}
                  className={`px-2 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 luxury-transition ${
                    lang === opt.id
                      ? 'bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410] shadow-xs'
                      : 'text-[#5C6B66] dark:text-[#A9BDB5] hover:text-[#082920] dark:hover:text-[#F5F1E6]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Mobile compact language cycle button */}
            <button
              type="button"
              onClick={() => {
                const order: Language[] = ['en', 'ar', 'si', 'ta'];
                setLang(order[(order.indexOf(lang) + 1) % order.length]);
              }}
              aria-label="Switch language"
              className="sm:hidden inline-flex items-center gap-1 rounded-lg border border-[#082920]/15 dark:border-[#DFC082]/25 bg-[#EDE6D5]/70 dark:bg-[#0B261E] px-2 h-9 text-[11px] font-semibold text-[#082920] dark:text-[#F5F1E6] whitespace-nowrap shrink-0"
            >
              <Globe className="h-3.5 w-3.5 text-[#B8924A] dark:text-[#DFC082]" />
              <span>{t.langName}</span>
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to Royal Dark Mode' : 'Switch to Light Mode'}
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-[#082920]/15 dark:border-[#DFC082]/25 bg-[#FFFFFF] dark:bg-[#0B261E] text-[#082920] dark:text-[#DFC082] hover:border-[#B8924A] luxury-transition shrink-0"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            {/* Prominent Gold Install App Button */}
            {!isInstalled && (
              <button
                type="button"
                onClick={handleInstallClick}
                aria-label={t.actions.installApp}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#B8924A] dark:bg-[#DFC082] px-2.5 sm:px-3.5 h-9 sm:h-10 text-xs sm:text-sm font-semibold text-[#FFFFFF] dark:text-[#041410] hover:opacity-95 shadow-xs whitespace-nowrap shrink-0 luxury-transition"
              >
                <Download className="h-4 w-4" />
                <span className="hidden lg:inline">{t.actions.installApp}</span>
              </button>
            )}
          </div>
        </div>

        {/* Persistent Dev Mode Floating Control Strip */}
        {devUnlocked && (
          <div className="border-t border-[#B8924A]/30 bg-[#082920] text-[#F6F2E7] dark:bg-[#0B261E] dark:border-[#DFC082]/30">
            <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-2 sm:gap-3 px-4 sm:px-6 py-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium">
                <span className="inline-block h-2 w-2 rounded-full bg-[#DFC082] shrink-0" />
                <span>{t.sections.liveEditBar}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveTab(activeTab === 'dev' ? 'journeys' : 'dev')}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#DFC082] px-3 py-1.5 text-xs font-semibold text-[#041410] hover:opacity-90 whitespace-nowrap"
                >
                  <ArrowLeftRight className="h-3.5 w-3.5" />
                  {activeTab === 'dev' ? t.actions.switchToPilgrim : t.actions.backToStudio}
                </button>
                <button
                  type="button"
                  onClick={lockDev}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#DFC082]/40 px-3 py-1.5 text-xs font-medium text-[#F5F1E6] hover:bg-white/10 whitespace-nowrap"
                >
                  <Lock className="h-3.5 w-3.5" />
                  {t.actions.lockStudio}
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Glassmorphic 6-Tab Bottom Navigation (< 960px) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="mobile-bottom-nav min-[960px]:hidden fixed bottom-2 inset-x-2 z-40 rounded-2xl border border-[#082920]/15 dark:border-[#DFC082]/25 bg-[#FFFFFF]/95 dark:bg-[#0B261E]/95 backdrop-blur-lg shadow-lg"
      >
        <div className="grid grid-cols-6 items-center min-h-[64px] py-1.5 px-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center min-h-[48px] py-1 rounded-xl luxury-transition ${
                  isActive
                    ? 'text-[#082920] dark:text-[#DFC082] font-semibold'
                    : 'text-[#5C6B66] dark:text-[#A9BDB5]'
                }`}
              >
                <span className={isActive ? 'scale-105' : ''}>{item.icon}</span>
                <span className="mt-1 text-[10.5px] leading-[1.25] truncate max-w-[56px]">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
