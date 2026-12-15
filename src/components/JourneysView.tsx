import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  ShieldAlert,
  Utensils,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AYAH_OF_THE_DAY } from '../data/islamicData';
import {
  BRAND_LOGO_URL,
  HEALTH_REMINDERS,
  IMAGES,
  MAP_PINS,
  OFFICIAL_GUIDELINES,
} from '../data/seedData';
import { formatWhatsappPhone } from '../utils/calculations';
import { CustomTilesSection, EditableImage, EditableLocation } from './EditableElements';
import { EditableText } from './EditableText';
import { ReviewsSection } from './ReviewsSection';

export const JourneysView: React.FC = () => {
  const { lang, t, trips, meals, openBookingModal, settings, setActiveTab } = useApp();

  const heroTrip = trips.find((tr) => tr.isHero) ?? trips[0];
  const otherTrips = trips.filter((tr) => tr.id !== heroTrip.id);
  const waHref = `https://wa.me/${formatWhatsappPhone(settings.organiserWhatsapp)}`;

  return (
    <div className="space-y-9 sm:space-y-12 pb-12">
      {/* 1. Hero Trip 2-Column Editorial Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left: Editorial Copy & Room Tiers */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-8 shadow-sm">
          <div className="space-y-5">
            <p className="text-xs sm:text-sm font-medium text-[#B8924A] dark:text-[#DFC082]">
              <EditableText id="hero-eyebrow" defaultValue={t.sections.heroEyebrow} />
            </p>

            <h1 className="font-display text-3xl sm:text-[42px] font-bold text-[#082920] dark:text-[#F5F1E6]">
              <EditableText id={`trip-title-${heroTrip.id}`} defaultValue={heroTrip.title} />
            </h1>

            <p className="text-sm sm:text-base text-[#5C6B66] dark:text-[#A9BDB5] leading-relaxed">
              <EditableText id="hero-desc" defaultValue={t.sections.heroDesc} multiline />
            </p>

            {/* Key Trip Logistics Line */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="rounded-2xl bg-[#F6F2E7] dark:bg-[#071D17] p-4 space-y-1">
                <p className="text-xs font-medium text-[#5C6B66] dark:text-[#A9BDB5]">
                  <EditableText id="label-makkah-stay" defaultValue={t.sections.makkahStay} />
                </p>
                <p className="text-sm font-semibold text-[#082920] dark:text-[#F5F1E6]">
                  <EditableText
                    id={`trip-makkah-${heroTrip.id}`}
                    defaultValue={heroTrip.makkahHotel}
                  />
                </p>
              </div>
              <div className="rounded-2xl bg-[#F6F2E7] dark:bg-[#071D17] p-4 space-y-1">
                <p className="text-xs font-medium text-[#5C6B66] dark:text-[#A9BDB5]">
                  <EditableText id="label-madinah-coach" defaultValue={t.sections.madinahCoach} />
                </p>
                <p className="text-sm font-semibold text-[#082920] dark:text-[#F5F1E6]">
                  <EditableText
                    id={`trip-madinah-${heroTrip.id}`}
                    defaultValue={`${heroTrip.madinahHotel} · ${heroTrip.coachType}`}
                  />
                </p>
              </div>
            </div>

            {/* Room Tier Cards */}
            <div className="space-y-2.5 pt-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C6B66] dark:text-[#A9BDB5]">
                <EditableText id="label-room-tiers" defaultValue={t.sections.accommodationTiers} />
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {heroTrip.roomTiers.map((tier) => (
                  <div
                    key={tier.id}
                    className="rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#F6F2E7]/70 dark:bg-[#041410]/70 p-4"
                  >
                    <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                      <EditableText id={`tier-cap-${tier.id}`} defaultValue={tier.capacityLabel} />
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#082920] dark:text-[#F5F1E6]">
                      <EditableText id={`tier-name-${tier.id}`} defaultValue={tier.name} />
                    </p>
                    <p className="mt-2 font-display text-2xl font-bold tabular-nums text-[#B8924A] dark:text-[#DFC082]">
                      <EditableText
                        id={`tier-price-${tier.id}`}
                        defaultValue={`${tier.pricePerPerson} SAR`}
                      />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#082920]/10 dark:border-[#DFC082]/15 pt-5">
            <div className="text-xs sm:text-sm text-[#5C6B66] dark:text-[#A9BDB5]">
              <span>
                <EditableText id={`trip-date-${heroTrip.id}`} defaultValue={heroTrip.dateLabel} />
              </span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>
                <EditableText
                  id={`trip-dep-${heroTrip.id}`}
                  defaultValue={`Departs ${heroTrip.departureTime}`}
                />
              </span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>
                <EditableText
                  id={`trip-ret-${heroTrip.id}`}
                  defaultValue={`Return ${heroTrip.returnTime}`}
                />
              </span>
            </div>
            <button
              type="button"
              onClick={() => openBookingModal(heroTrip.id)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-6 py-3.5 text-sm font-semibold text-[#F6F2E7] dark:text-[#041410] hover:opacity-95 shadow-sm whitespace-nowrap"
            >
              <span>{t.actions.bookNow}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right: Dual Visual Showcase (All Photos Inline-Editable) */}
        <div className="lg:col-span-5 grid grid-cols-1 gap-4">
          <div className="relative min-h-[250px] lg:h-full rounded-3xl overflow-hidden border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#082920]">
            <EditableImage
              id="img-hero-haram"
              defaultSrc={heroTrip.imageUrl}
              alt="Masjid al-Haram in Makkah at twilight"
              wrapperClassName="h-full w-full"
              className="h-full w-full object-cover"
              fallbackTitle="Al-Masjid al-Haram · Makkah"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041410]/85 via-[#041410]/25 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6 text-[#F5F1E6]">
              <p className="text-xs font-medium text-[#DFC082]">
                <EditableText
                  id="hero-photo-eyebrow"
                  defaultValue="Al-Masjid al-Haram · Makkah Al-Mukarramah"
                />
              </p>
              <p className="mt-1 font-display text-2xl font-bold">
                <EditableText
                  id="hero-photo-title"
                  defaultValue="24/7 Private AC Haram Shuttle"
                />
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="relative h-44 rounded-2xl overflow-hidden border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#082920]">
              <EditableImage
                id="img-makkah-suite"
                defaultSrc={IMAGES.makkahSuite}
                alt="Luxury Makkah Hotel Suite"
                wrapperClassName="h-full w-full"
                className="h-full w-full object-cover"
                fallbackTitle="Le Méridien Towers & Saja"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041410]/80 via-transparent to-transparent" />
              <p className="absolute bottom-3 inset-x-3 text-xs font-semibold text-[#F5F1E6]">
                <EditableText
                  id="caption-makkah-suite"
                  defaultValue="Le Méridien Towers & Saja"
                />
              </p>
            </div>
            <div className="relative h-44 rounded-2xl overflow-hidden border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#082920]">
              <EditableImage
                id="img-vip-coach"
                defaultSrc={IMAGES.vipCoach}
                alt="VIP 2026 Pilgrimage Coach"
                wrapperClassName="h-full w-full"
                className="h-full w-full object-cover"
                fallbackTitle="VIP 2026 Touring Coach"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041410]/80 via-transparent to-transparent" />
              <p className="absolute bottom-3 inset-x-3 text-xs font-semibold text-[#F5F1E6]">
                <EditableText id="caption-vip-coach" defaultValue="VIP 2026 Touring Coach" />
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ayah of the Day Spiritual Banner */}
      <section className="rounded-3xl border border-[#B8924A]/35 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-sm">
        <div className="space-y-2 max-w-3xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B8924A] dark:text-[#DFC082]">
            <BookOpen className="h-3.5 w-3.5" />
            <span>
              <EditableText
                id="ayah-day-label"
                defaultValue={`${t.superApp.ayahTitle} · ${AYAH_OF_THE_DAY.surahRef}`}
              />
            </span>
          </p>
          <p
            dir="rtl"
            className="font-arabic text-2xl sm:text-3xl text-[#082920] dark:text-[#F5F1E6]"
          >
            {AYAH_OF_THE_DAY.arabic}
          </p>
          <p className="text-sm text-[#5C6B66] dark:text-[#A9BDB5]">
            <EditableText
              id={`ayah-day-tr-${lang}`}
              defaultValue={AYAH_OF_THE_DAY.translations[lang]}
            />
          </p>
        </div>

        <button
          type="button"
          onClick={() => setActiveTab('guide')}
          className="inline-flex items-center gap-2 rounded-xl border border-[#B8924A] bg-[#F6F2E7] dark:bg-[#071D17] px-5 py-3 text-xs sm:text-sm font-semibold text-[#082920] dark:text-[#DFC082] hover:bg-[#B8924A]/15 whitespace-nowrap shrink-0 self-start lg:self-center"
        >
          <BookOpen className="h-4 w-4 text-[#B8924A] dark:text-[#DFC082]" />
          <span>{t.actions.openQuranReader}</span>
        </button>
      </section>

      <CustomTilesSection sectionId="journeys" />

      {/* 2. ONE Authoritative Departure & Parking Guide Card (Zero Duplicate Pins) */}
      <section className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
              <EditableText
                id="departure-eyebrow"
                defaultValue={t.sections.departureEyebrow}
              />
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              <EditableText id="sec-departure-title" defaultValue={t.sections.departureTitle} />
            </h2>
          </div>

          <div className="rounded-2xl border border-[#B8924A]/35 bg-[#F6F2E7] dark:bg-[#071D17] p-4 sm:min-w-[340px]">
            <EditableLocation
              id="official-departure-location"
              defaultLocation={{
                name: 'Al Furqan Mosque near Chinese Park, Ar Rabwah, Riyadh',
                note: 'Do not park directly in front of Al Furqan Mosque or residential entrances; use surrounding open streets.',
                mapsUrl: MAP_PINS.departureMasjid,
              }}
              buttonLabel={t.actions.openMapPin}
            />
          </div>
        </div>

        {/* Prominent Parking Warning Banner */}
        <div className="flex items-start gap-3.5 rounded-2xl border border-amber-600/35 bg-amber-50/90 dark:bg-amber-950/30 p-4 sm:p-5 text-amber-950 dark:text-amber-200">
          <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <p className="text-sm sm:text-base font-semibold">
            <EditableText
              id="parking-warning-banner"
              defaultValue={t.sections.parkingWarning}
              multiline
            />
          </p>
        </div>

        {/* Schedule Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { label: t.sections.coachArrives, val: '02:45 PM', id: 'sched-arrives', lid: 'label-sched-arrives' },
            { label: t.sections.reportAsr, val: '03:00 PM', id: 'sched-report', lid: 'label-sched-report' },
            { label: t.sections.latestDeparture, val: '03:45 PM', id: 'sched-depart', lid: 'label-sched-depart' },
            { label: t.sections.expectedReturn, val: 'Sunday 8:00 AM In Sha Allah', id: 'sched-return', lid: 'label-sched-return' },
          ].map((slot) => (
            <div
              key={slot.id}
              className="rounded-2xl border border-[#082920]/10 dark:border-[#DFC082]/15 bg-[#F6F2E7] dark:bg-[#071D17] p-4"
            >
              <p className="inline-flex items-center gap-1.5 text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                <Clock className="h-3.5 w-3.5 text-[#B8924A] dark:text-[#DFC082]" />
                <EditableText id={slot.lid} defaultValue={slot.label} />
              </p>
              <p className="mt-1.5 text-sm sm:text-base font-bold tabular-nums text-[#082920] dark:text-[#F5F1E6]">
                <EditableText id={slot.id} defaultValue={slot.val} />
              </p>
            </div>
          ))}
        </div>

        {/* 9 Guidelines + Health Safety */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
          <div className="lg:col-span-7 space-y-3">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              <EditableText id="guidelines-title" defaultValue={t.sections.guidelinesTitle} />
            </h3>
            <ol className="space-y-2.5">
              {OFFICIAL_GUIDELINES.map((g, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-[#082920] dark:text-[#F5F1E6]"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EDE6D5] dark:bg-[#071D17] text-xs font-bold tabular-nums text-[#B8924A] dark:text-[#DFC082]">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">
                    <EditableText id={`guideline-${idx + 1}`} defaultValue={g} multiline />
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#F6F2E7] dark:bg-[#071D17] p-5 space-y-3">
              <h3 className="inline-flex items-center gap-2 font-display text-xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                <ShieldAlert className="h-5 w-5 text-[#B8924A] dark:text-[#DFC082]" />
                <EditableText id="health-title" defaultValue={t.sections.healthTitle} />
              </h3>
              <ul className="space-y-3">
                {HEALTH_REMINDERS.map((rem, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-[#5C6B66] dark:text-[#A9BDB5]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#B8924A] dark:text-[#DFC082] shrink-0 mt-1" />
                    <span>
                      <EditableText id={`health-rem-${idx + 1}`} defaultValue={rem} multiline />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {heroTrip && (
              <div className="rounded-2xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#EDE6D5]/70 dark:bg-[#071D17] p-5 space-y-2">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#082920] dark:text-[#DFC082]">
                  <Building2 className="h-4 w-4" />
                  <EditableText
                    id="verified-hotels-title"
                    defaultValue="Verified Haram Hotels & Shuttles"
                  />
                </p>
                <p className="text-sm text-[#5C6B66] dark:text-[#A9BDB5]">
                  <EditableText
                    id="verified-hotels-desc"
                    defaultValue="Makkah: Le Méridien Towers Makkah / Saja Makkah (24/7 private AC Haram shuttle). Madeenah: Madinah Markazia Hotel steps from Masjid an-Nabawi gates."
                    multiline
                  />
                </p>
              </div>
            )}
          </div>
        </div>

        <CustomTilesSection sectionId="departure" />
      </section>

      {/* 3. Additional Upcoming Trips */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
              <EditableText
                id="calendar-eyebrow"
                defaultValue="2026–2027 Riyadh Departure Calendar"
              />
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              <EditableText id="other-trips-title" defaultValue={t.sections.otherTripsTitle} />
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {otherTrips.map((trip) => (
            <article
              key={trip.id}
              className="flex flex-col justify-between rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] overflow-hidden shadow-sm"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-[#082920]">
                  <EditableImage
                    id={`img-trip-${trip.id}`}
                    defaultSrc={trip.imageUrl}
                    alt={trip.title}
                    wrapperClassName="h-full w-full"
                    className="h-full w-full object-cover"
                    fallbackTitle={trip.title}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041410]/75 via-transparent to-transparent" />
                  <p className="absolute bottom-3 left-4 text-xs font-medium text-[#DFC082]">
                    <EditableText id={`trip-date-${trip.id}`} defaultValue={trip.dateLabel} />
                  </p>
                </div>
                <div className="p-6 space-y-2.5">
                  <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                    <EditableText id={`trip-title-${trip.id}`} defaultValue={trip.title} />
                  </h3>
                  <p className="text-sm text-[#5C6B66] dark:text-[#A9BDB5]">
                    <EditableText id={`trip-sub-${trip.id}`} defaultValue={trip.subtitle} />
                  </p>
                  <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                    <EditableText
                      id={`trip-hotels-${trip.id}`}
                      defaultValue={`${trip.makkahHotel} · ${trip.madinahHotel}`}
                    />
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#082920]/10 dark:border-[#DFC082]/15 px-6 py-4">
                <div>
                  <span className="block text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                    <EditableText
                      id={`label-starting-from-${trip.id}`}
                      defaultValue={t.sections.startingFrom}
                    />
                  </span>
                  <span className="font-display text-2xl font-bold tabular-nums text-[#B8924A] dark:text-[#DFC082]">
                    <EditableText
                      id={`trip-price-${trip.id}`}
                      defaultValue={`${trip.startingPrice} SAR`}
                    />
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => openBookingModal(trip.id)}
                  className="rounded-xl bg-[#082920] dark:bg-[#DFC082] px-4 py-2.5 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410] hover:opacity-95 whitespace-nowrap"
                >
                  {t.actions.bookNow}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Curated Pilgrim Dining Showcase */}
      <section className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
              <Utensils className="h-3.5 w-3.5" />
              <EditableText
                id="dining-catering-eyebrow"
                defaultValue="Makkah & Madeenah · Fresh Group Catering"
              />
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              <EditableText id="dining-title" defaultValue={t.sections.diningTitle} />
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('dining')}
              className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 px-4 py-2 text-xs font-semibold text-[#082920] dark:text-[#F5F1E6]"
            >
              {t.actions.openDiningHub}
            </button>
            <button
              type="button"
              onClick={() => openBookingModal(heroTrip.id)}
              className="rounded-xl border border-[#B8924A] px-4 py-2 text-xs font-semibold text-[#B8924A] dark:text-[#DFC082] hover:bg-[#B8924A]/10"
            >
              {t.actions.selectMealsBooking}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {meals.map((meal) => (
            <div
              key={meal.id}
              className="rounded-2xl border border-[#082920]/10 dark:border-[#DFC082]/15 bg-[#F6F2E7]/80 dark:bg-[#071D17] p-4 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
                  <EditableText id={`meal-day-${meal.id}`} defaultValue={`${meal.dayLabel} · ${meal.city}`} />
                </p>
                <p className="mt-1 text-sm font-semibold text-[#082920] dark:text-[#F5F1E6]">
                  <EditableText id={`meal-name-${meal.id}`} defaultValue={meal.name} />
                </p>
              </div>
              <p className="mt-3 font-display text-xl font-bold tabular-nums text-[#B8924A] dark:text-[#DFC082]">
                <EditableText id={`meal-price-${meal.id}`} defaultValue={`${meal.price} SAR`} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Verified Pilgrim Family Reviews Wall */}
      <ReviewsSection />

      {/* 6. Official Operator Footer */}
      <footer className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#EDE6D5]/70 dark:bg-[#071D17] p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <EditableImage
              id="brand-logo"
              defaultSrc={BRAND_LOGO_URL}
              alt="ABU ASMA Official Seal"
              wrapperClassName="shrink-0"
              className="h-16 w-16 rounded-2xl object-contain border border-[#B8924A]/30 bg-[#F6F2E7]"
              fallbackTitle="ABU ASMA"
            />
            <div>
              <p className="font-display text-xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                <EditableText id="footer-brand-title" defaultValue="ABU ASMA | أبو أسماء" />
              </p>
              <p className="text-sm font-medium text-[#5C6B66] dark:text-[#A9BDB5]">
                <EditableText id="operator-footer-text" defaultValue={t.sections.operatorFooter} />
              </p>
              <p className="mt-1 text-xs text-[#5C6B66] dark:text-[#A9BDB5] tabular-nums">
                <EditableText
                  id="footer-bank-line"
                  defaultValue={`SNB Bank: ${settings.bankAccountName} · IBAN: ${settings.bankIban}`}
                />
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${settings.organiserWhatsapp.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#FFFFFF] dark:bg-[#0B261E] px-4 py-2.5 text-xs font-semibold text-[#082920] dark:text-[#F5F1E6]"
            >
              <Phone className="h-4 w-4 text-[#B8924A] dark:text-[#DFC082]" />
              <EditableText id="organiser-phone-footer" defaultValue={settings.organiserWhatsapp} />
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-4 py-2.5 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
            >
              <MessageCircle className="h-4 w-4" />
              {t.actions.whatsappOrganiser}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
