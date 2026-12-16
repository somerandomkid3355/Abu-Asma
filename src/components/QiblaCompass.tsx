import React, { useEffect, useMemo, useState } from 'react';
import { Compass, Clock, PhoneCall, ShieldAlert, Navigation } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { QIBLA_CITIES } from '../data/islamicData';
import { PRAYER_TIMETABLE } from '../data/seedData';
import {
  calculateQiblaBearing,
  formatWhatsappPhone,
  getNextPrayerCountdown,
} from '../utils/calculations';
import { EditableText } from './EditableText';

export const QiblaAndHaramHub: React.FC = () => {
  const { t, settings } = useApp();
  const [cityId, setCityId] = useState('riyadh');
  const [deviceHeading, setDeviceHeading] = useState<number | null>(null);
  const [sensorNote, setSensorNote] = useState<string | null>(null);
  const [nowTick, setNowTick] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNowTick(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const selectedCity = QIBLA_CITIES.find((c) => c.id === cityId) ?? QIBLA_CITIES[0];
  const qiblaBearing = useMemo(
    () => calculateQiblaBearing(selectedCity.lat, selectedCity.lon),
    [selectedCity]
  );

  const relativeNeedleDeg =
    deviceHeading !== null ? (qiblaBearing - deviceHeading + 360) % 360 : qiblaBearing;

  const enableCompassSensor = async () => {
    setSensorNote(null);
    const devOri = window.DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };
    try {
      if (devOri && typeof devOri.requestPermission === 'function') {
        const res = await devOri.requestPermission();
        if (res !== 'granted') {
          setSensorNote('Compass permission declined — showing true North bearing.');
          return;
        }
      }
      const handler = (e: DeviceOrientationEvent) => {
        const webkitHeading = (e as unknown as { webkitCompassHeading?: number })
          .webkitCompassHeading;
        const heading =
          typeof webkitHeading === 'number'
            ? webkitHeading
            : typeof e.alpha === 'number'
            ? (360 - e.alpha) % 360
            : null;
        if (heading !== null) setDeviceHeading(Math.round(heading));
      };
      window.addEventListener('deviceorientation', handler, true);
      setSensorNote('Sensor active — rotate your phone flat to align Kaaba pointer.');
    } catch {
      setSensorNote('Compass sensor unavailable on desktop — showing exact True North bearing.');
    }
  };

  // Next Salah countdown (Makkah KSA local approximation)
  const ksaMinutes = useMemo(() => {
    const utcMins = nowTick.getUTCHours() * 60 + nowTick.getUTCMinutes();
    return (utcMins + 180) % (24 * 60); // KSA UTC+3
  }, [nowTick]);

  const makkahSchedule = [
    { name: 'Fajr', timeStr: PRAYER_TIMETABLE[0].fajr },
    { name: 'Dhuhr', timeStr: PRAYER_TIMETABLE[0].dhuhr },
    { name: 'Asr', timeStr: PRAYER_TIMETABLE[0].asr },
    { name: 'Maghrib', timeStr: PRAYER_TIMETABLE[0].maghrib },
    { name: 'Isha', timeStr: PRAYER_TIMETABLE[0].isha },
  ];
  const nextSalah = getNextPrayerCountdown(ksaMinutes, makkahSchedule);
  const countdownH = Math.floor(nextSalah.minutesRemaining / 60);
  const countdownM = nextSalah.minutesRemaining % 60;

  const waSosHref = `https://wa.me/${formatWhatsappPhone(settings.organiserWhatsapp)}?text=${encodeURIComponent(
    'Assalamu Alaikum, I need urgent assistance / lost-pin help at the Haram.'
  )}`;

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* 1. Nusuk-Style Live Qibla Compass */}
      <div className="lg:col-span-5 rounded-3xl border border-[#B8924A]/35 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-4 shadow-sm flex flex-col justify-between">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
              <Compass className="h-3.5 w-3.5" />
              <EditableText id="qibla-eyebrow" defaultValue={t.superApp.qiblaEyebrow} />
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              <EditableText id="qibla-title" defaultValue={t.superApp.qiblaTitle} />
            </h2>
          </div>
          <span className="font-display text-2xl font-bold tabular-nums text-[#B8924A] dark:text-[#DFC082]">
            {qiblaBearing}°
          </span>
        </div>

        <div className="flex flex-col items-center justify-center py-2">
          <div className="relative h-44 w-44 rounded-full border-2 border-[#B8924A]/50 bg-[#F6F2E7] dark:bg-[#041410] flex items-center justify-center shadow-inner">
            <span className="absolute top-2 text-[10px] font-bold text-[#5C6B66]">N</span>
            <span className="absolute right-2.5 text-[10px] font-bold text-[#5C6B66]">E</span>
            <span className="absolute bottom-2 text-[10px] font-bold text-[#5C6B66]">S</span>
            <span className="absolute left-2.5 text-[10px] font-bold text-[#5C6B66]">W</span>

            <div
              style={{ transform: `rotate(${relativeNeedleDeg}deg)` }}
              className="transition-transform duration-300 flex flex-col items-center"
            >
              <Navigation className="h-12 w-12 text-[#082920] dark:text-[#DFC082] fill-[#B8924A]" />
              <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-[#B8924A] dark:text-[#DFC082]">
                Kaaba
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-2.5">
          <select
            value={cityId}
            onChange={(e) => setCityId(e.target.value)}
            aria-label="Calibrate Qibla City"
            className="w-full rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3.5 py-2 text-xs font-semibold"
          >
            {QIBLA_CITIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({calculateQiblaBearing(c.lat, c.lon)}°)
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={enableCompassSensor}
            className="w-full rounded-xl border border-[#B8924A] py-2 text-xs font-semibold text-[#B8924A] dark:text-[#DFC082] hover:bg-[#B8924A]/10"
          >
            Calibrate Phone Compass Sensor
          </button>
          {sensorNote && (
            <p className="text-[11px] text-[#5C6B66] dark:text-[#A9BDB5] text-center">
              {sensorNote}
            </p>
          )}
        </div>
      </div>

      {/* 2. Haramain Live Salah Timetable + Crowd Advisory + SOS */}
      <div className="lg:col-span-7 rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 space-y-5 shadow-sm flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
              <Clock className="h-3.5 w-3.5" />
              <span>Local KSA Time · Next: {nextSalah.nextName} ({nextSalah.nextTime})</span>
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              Haramain Salah Timetable &amp; Gate Advisory
            </h2>
          </div>
          <span className="font-display text-xl font-bold tabular-nums text-[#082920] dark:text-[#DFC082]">
            In {countdownH}h {countdownM}m
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PRAYER_TIMETABLE.map((city) => (
            <div
              key={city.city}
              className="rounded-2xl border border-[#082920]/10 dark:border-[#DFC082]/15 bg-[#F6F2E7] dark:bg-[#071D17] p-4 space-y-2.5"
            >
              <p className="text-sm font-bold text-[#082920] dark:text-[#DFC082]">
                {city.city}
              </p>
              <div className="grid grid-cols-5 gap-1.5 text-center text-xs">
                {[
                  { name: 'Fajr', time: city.fajr },
                  { name: 'Dhuhr', time: city.dhuhr },
                  { name: 'Asr', time: city.asr },
                  { name: 'Maghrib', time: city.maghrib },
                  { name: 'Isha', time: city.isha },
                ].map((salah) => (
                  <div
                    key={salah.name}
                    className="rounded-lg bg-[#FFFFFF] dark:bg-[#0B261E] py-2 px-1"
                  >
                    <span className="block text-[10px] text-[#5C6B66] dark:text-[#A9BDB5]">
                      {salah.name}
                    </span>
                    <span className="mt-0.5 block font-bold tabular-nums text-[11px]">
                      {salah.time.replace(' AM', '').replace(' PM', '')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Gate Advisory + SOS Strip */}
        <div className="rounded-2xl border border-amber-600/30 bg-[#EDE6D5]/70 dark:bg-[#071D17] p-4 space-y-3">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs text-[#082920] dark:text-[#F5F1E6]">
              <strong>Haram Shuttle &amp; Crowd Advisory:</strong>{' '}
              <EditableText
                id="haram-crowd-advisory"
                defaultValue="King Fahd Gate 79 & Ajyad Courtyard easiest for families; rooftop Mataf & 1st Floor are calmest for elders before Maghrib."
              />
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <a
              href="tel:997"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-red-700 px-3 py-2.5 text-xs font-semibold text-white"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              Ambulance 997
            </a>
            <a
              href="tel:911"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 px-3 py-2.5 text-xs font-semibold"
            >
              <PhoneCall className="h-3.5 w-3.5 text-[#B8924A]" />
              Haram Security 911
            </a>
            <a
              href={waSosHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-3 py-2.5 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
            >
              Lost-Pin WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
