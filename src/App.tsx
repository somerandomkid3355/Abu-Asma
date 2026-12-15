import React from 'react';
import { WifiOff, CheckCircle2 } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { TopNav } from './components/TopNav';
import { JourneysView } from './components/JourneysView';
import { DiningLandmarksView } from './components/DiningLandmarksView';
import { TicketsView } from './components/TicketsView';
import { GuideView } from './components/GuideView';
import { AccountView } from './components/AccountView';
import { DevStudioView } from './components/DevStudioView';
import { BookingModal } from './components/BookingModal';
import { PWAInstallModal, PWABanner } from './components/PWAInstallModal';
import { MurshidFloatingButton } from './components/MurshidAssistant';

const AppShell: React.FC = () => {
  const { activeTab, t, toastMessage } = useApp();
  const isOnline = useOnlineStatus();

  return (
    <div className="min-h-screen bg-[#F6F2E7] dark:bg-[#041410] text-[#082920] dark:text-[#F5F1E6] luxury-transition">
      <TopNav />

      {/* Main Content Container (Spacious 1160px Luxury Dashboard) */}
      <main className="mx-auto max-w-[1160px] px-4 sm:px-6 pt-6 sm:pt-9 pb-28 min-[960px]:pb-24">
        {/* Subtle Greeting Strip */}
        <p className="no-print mb-5 text-xs sm:text-sm font-medium text-[#5C6B66] dark:text-[#A9BDB5]">
          {t.greeting} <span className="mx-2" aria-hidden="true">·</span> {t.brandSubtitle}
        </p>

        {activeTab === 'journeys' && <JourneysView />}
        {activeTab === 'dining' && <DiningLandmarksView />}
        {activeTab === 'tickets' && <TicketsView />}
        {activeTab === 'guide' && <GuideView />}
        {activeTab === 'account' && <AccountView />}
        {activeTab === 'dev' && <DevStudioView />}
      </main>

      <BookingModal />
      <PWAInstallModal />
      <PWABanner />
      <MurshidFloatingButton />

      {/* Offline Mode Indicator */}
      {!isOnline && (
        <div className="fixed bottom-24 min-[960px]:bottom-5 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg">
          <WifiOff className="h-3.5 w-3.5" />
          <span>{t.offlineBanner}</span>
        </div>
      )}

      {/* Action Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 sm:right-6 z-50 flex items-center gap-2 rounded-xl border border-[#B8924A]/40 bg-[#082920] dark:bg-[#DFC082] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#F6F2E7] dark:text-[#041410] shadow-xl"
        >
          <CheckCircle2 className="h-4 w-4 text-[#DFC082] dark:text-[#041410] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
