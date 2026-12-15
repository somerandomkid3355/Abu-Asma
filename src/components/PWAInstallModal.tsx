import React, { useState } from 'react';
import { X, Share, PlusSquare, Smartphone, Download, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BRAND_LOGO_URL } from '../data/seedData';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallModal: React.FC = () => {
  const { showInstallModal, setShowInstallModal, showToast } = useApp();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  const handleNativeInstall = async () => {
    const res = await install();
    if (res === 'accepted') {
      showToast('App installed on your device');
      setShowInstallModal(false);
    }
  };

  if (!showInstallModal) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pwa-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#041410]/70 backdrop-blur-sm p-4"
      onClick={() => setShowInstallModal(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-[#082920]/15 dark:border-[#DFC082]/25 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-7 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={BRAND_LOGO_URL}
              alt="ABU ASMA Logo"
              referrerPolicy="no-referrer"
              className="h-14 w-14 rounded-xl object-contain border border-[#B8924A]/30 bg-[#F6F2E7]"
            />
            <div>
              <h2
                id="pwa-modal-title"
                className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]"
              >
                Install Abu Asma App
              </h2>
              <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                Offline Boarding Pass · Umrah Guide · Instant Updates
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowInstallModal(false)}
            aria-label="Close install guide"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#082920]/15 dark:border-[#DFC082]/25 text-[#5C6B66] dark:text-[#A9BDB5] hover:text-[#082920]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {isInstalled ? (
            <div className="flex items-center gap-3 rounded-xl bg-[#EDE6D5] dark:bg-[#071D17] p-4 text-sm text-[#082920] dark:text-[#F5F1E6]">
              <CheckCircle2 className="h-5 w-5 text-[#B8924A] dark:text-[#DFC082] shrink-0" />
              <span>Abu Asma Journeys is already installed on this device.</span>
            </div>
          ) : (
            <>
              {isInstallable && (
                <button
                  type="button"
                  onClick={handleNativeInstall}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-5 py-3 text-sm font-semibold text-[#F6F2E7] dark:text-[#041410] hover:opacity-95"
                >
                  <Smartphone className="h-4 w-4" />
                  1-Tap Install on Device
                </button>
              )}

              {/* Visual 2-Step iPhone Safari Guide */}
              <div className="rounded-xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#F6F2E7] dark:bg-[#071D17] p-4 space-y-3">
                <p className="text-sm font-semibold text-[#082920] dark:text-[#DFC082]">
                  {isIOS ? 'iPhone / iPad Safari (2 Quick Steps)' : 'iPhone Safari / Desktop Browser Guide'}
                </p>
                <div className="flex items-start gap-3 text-sm text-[#082920] dark:text-[#F5F1E6]">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#B8924A] text-white text-xs font-bold">
                    1
                  </span>
                  <div className="flex-1">
                    Tap the <strong className="inline-flex items-center gap-1"><Share className="h-3.5 w-3.5" /> Share</strong> icon in Safari’s bottom toolbar (or Chrome’s menu on Android).
                  </div>
                </div>
                <div className="flex items-start gap-3 text-sm text-[#082920] dark:text-[#F5F1E6]">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#B8924A] text-white text-xs font-bold">
                    2
                  </span>
                  <div className="flex-1">
                    Select <strong className="inline-flex items-center gap-1"><PlusSquare className="h-3.5 w-3.5" /> Add to Home Screen</strong> to save the official ABU ASMA icon on your phone.
                  </div>
                </div>
              </div>

              {/* Optional Direct Android APK Action */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#082920]/12 dark:border-[#DFC082]/20 p-3.5">
                <div className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                  Android direct package option
                </div>
                <a
                  href="/AbuAsma.apk"
                  download="AbuAsma.apk"
                  onClick={(e) => {
                    e.preventDefault();
                    showToast('Android WebAPK package queued — or use 1-Tap Chrome Install above');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#B8924A] px-3 py-1.5 text-xs font-semibold text-[#B8924A] dark:text-[#DFC082] hover:bg-[#B8924A]/10 whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download /AbuAsma.apk
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export const PWABanner: React.FC = () => {
  const { setShowInstallModal, showToast } = useApp();
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [dismissed, setDismissed] = useState(false);

  if (isInstalled || dismissed) return null;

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

  return (
    <div className="pwa-banner hidden min-[860px]:flex fixed bottom-5 right-5 z-30 items-center gap-3 rounded-2xl border border-[#B8924A]/40 bg-[#FFFFFF]/95 dark:bg-[#0B261E]/95 backdrop-blur-md px-4 py-3 shadow-xl">
      <img
        src={BRAND_LOGO_URL}
        alt="ABU ASMA Icon"
        referrerPolicy="no-referrer"
        className="h-10 w-10 rounded-lg object-contain border border-[#B8924A]/25 bg-[#F6F2E7]"
      />
      <div className="text-start">
        <p className="text-sm font-semibold text-[#082920] dark:text-[#F5F1E6]">
          Abu Asma Mobile App
        </p>
        <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
          Save offline boarding pass &amp; Tawaf counter
        </p>
      </div>
      <button
        type="button"
        onClick={handleInstall}
        className="rounded-lg bg-[#B8924A] dark:bg-[#DFC082] px-3.5 py-2 text-xs font-semibold text-[#FFFFFF] dark:text-[#041410] hover:opacity-95 whitespace-nowrap"
      >
        Install App
      </button>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss install banner"
        className="p-1 text-[#5C6B66] dark:text-[#A9BDB5] hover:text-[#082920]"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};
