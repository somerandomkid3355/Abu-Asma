import React, { useMemo, useState } from 'react';
import { Compass, MapPinned, Search, Sparkles, UtensilsCrossed } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RESTAURANTS_DATA, ZIYARAH_LANDMARKS } from '../data/islamicData';
import { CustomTilesSection, EditableImage, EditableLocation } from './EditableElements';
import { EditableText } from './EditableText';

export const DiningLandmarksView: React.FC = () => {
  const { t } = useApp();

  const [cityFilter, setCityFilter] = useState<'All' | 'Makkah' | 'Madinah' | 'Riyadh'>('All');
  const [diningSearch, setDiningSearch] = useState('');

  const [atlasCity, setAtlasCity] = useState<'All' | 'Makkah' | 'Madinah'>('All');
  const [atlasSearch, setAtlasSearch] = useState('');

  const filteredRestaurants = useMemo(() => {
    const q = diningSearch.trim().toLowerCase();
    return RESTAURANTS_DATA.filter((r) => {
      if (cityFilter !== 'All' && r.city !== cityFilter) return false;
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.area.toLowerCase().includes(q) ||
        r.dishes.toLowerCase().includes(q) ||
        r.cuisines.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [cityFilter, diningSearch]);

  const filteredLandmarks = useMemo(() => {
    const q = atlasSearch.trim().toLowerCase();
    return ZIYARAH_LANDMARKS.filter((z) => {
      if (atlasCity !== 'All' && z.city !== atlasCity) return false;
      if (!q) return true;
      return (
        z.name.toLowerCase().includes(q) ||
        z.arabicName.includes(atlasSearch.trim()) ||
        z.story.toLowerCase().includes(q) ||
        z.sunnahEtiquette.toLowerCase().includes(q)
      );
    });
  }, [atlasCity, atlasSearch]);

  return (
    <div className="space-y-12 pb-12">
      {/* 1. Curated Indian, Sri Lankan & Pakistani Dining & Groceries Hub */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              <EditableText id="dining-hub-eyebrow" defaultValue={t.superApp.diningEyebrow} />
            </p>
            <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              <EditableText id="dining-hub-title" defaultValue={t.superApp.diningTitle} />
            </h1>
            <p className="mt-2 text-sm text-[#5C6B66] dark:text-[#A9BDB5] max-w-2xl">
              <EditableText
                id="dining-hub-desc"
                defaultValue="Trusted Kerala, Tamil, Sri Lankan, Hyderabadi & Pakistani family restaurants, 24-hour Karak tea corners, and Ajwa dates markets near Makkah, Madinah & Ar Rabwah Riyadh."
                multiline
              />
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative min-w-[230px]">
              <Search className="h-4 w-4 text-[#5C6B66] absolute start-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={diningSearch}
                onChange={(e) => setDiningSearch(e.target.value)}
                placeholder="Search biryani, dosa, string hoppers, dates..."
                aria-label="Search curated restaurants"
                className="w-full rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25 bg-[#FFFFFF] dark:bg-[#0B261E] ps-10 pe-3.5 py-2.5 text-xs sm:text-sm focus:border-[#B8924A] focus:outline-none"
              />
            </div>

            <div className="flex rounded-xl bg-[#EDE6D5] dark:bg-[#071D17] p-1 shrink-0">
              {(['All', 'Makkah', 'Madinah', 'Riyadh'] as const).map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setCityFilter(city)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold luxury-transition ${
                    cityFilter === city
                      ? 'bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                      : 'text-[#5C6B66] dark:text-[#A9BDB5]'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.map((spot) => (
            <article
              key={spot.id}
              className="flex flex-col justify-between rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] overflow-hidden shadow-sm"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-[#082920]">
                  <EditableImage
                    id={`img-rest-${spot.id}`}
                    defaultSrc={spot.imageUrl}
                    alt={spot.name}
                    wrapperClassName="h-full w-full"
                    className="h-full w-full object-cover"
                    fallbackTitle={spot.name}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041410]/85 via-[#041410]/15 to-transparent" />
                  <p className="absolute bottom-3 inset-x-4 text-xs font-semibold text-[#DFC082]">
                    <EditableText id={`rest-city-${spot.id}`} defaultValue={`${spot.city} · ${spot.area}`} />
                  </p>
                </div>

                <div className="p-6 space-y-3">
                  <p className="text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
                    <EditableText
                      id={`rest-meta-${spot.id}`}
                      defaultValue={`${spot.cuisines.join(' · ')} · ${spot.priceRangeSar}`}
                    />
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                    <EditableText id={`rest-name-${spot.id}`} defaultValue={spot.name} />
                  </h2>
                  <p className="text-sm text-[#5C6B66] dark:text-[#A9BDB5] leading-relaxed">
                    <EditableText id={`rest-dishes-${spot.id}`} defaultValue={spot.dishes} multiline />
                  </p>
                  <p className="text-xs font-medium text-[#082920] dark:text-[#F5F1E6]">
                    <EditableText
                      id={`rest-note-${spot.id}`}
                      defaultValue={`${spot.distanceToHaram} · ${spot.halalFamilyNote}`}
                    />
                  </p>
                </div>
              </div>

              <div className="border-t border-[#082920]/10 dark:border-[#DFC082]/15 px-6 py-4 bg-[#F6F2E7]/45 dark:bg-[#071D17]/50">
                <EditableLocation
                  id={`loc-rest-${spot.id}`}
                  defaultLocation={{
                    name: spot.name,
                    note: spot.area,
                    mapsUrl: spot.mapsUrl,
                  }}
                  buttonLabel="Open Google Maps Pin"
                  compact
                />
              </div>
            </article>
          ))}
        </div>

        <CustomTilesSection sectionId="dining" />
      </section>

      {/* 2. Interactive Ziyarah Landmarks Atlas (12 Makkah & Madinah Sites) */}
      <section className="space-y-6 border-t border-[#082920]/12 dark:border-[#DFC082]/18 pt-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
              <Compass className="h-3.5 w-3.5" />
              <EditableText
                id="atlas-eyebrow"
                defaultValue="12 Sacred Sites · Historical Seerah · Sunnah Visiting Etiquette"
              />
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              <EditableText id="atlas-title" defaultValue="Interactive Makkah & Madinah Ziyarah Atlas" />
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative min-w-[230px]">
              <Search className="h-4 w-4 text-[#5C6B66] absolute start-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={atlasSearch}
                onChange={(e) => setAtlasSearch(e.target.value)}
                placeholder="Search Quba, Uhud, Hira, Baqi..."
                aria-label="Search Ziyarah landmarks"
                className="w-full rounded-xl border border-[#082920]/15 dark:border-[#DFC082]/25 bg-[#FFFFFF] dark:bg-[#0B261E] ps-10 pe-3.5 py-2.5 text-xs sm:text-sm focus:border-[#B8924A] focus:outline-none"
              />
            </div>

            <div className="flex rounded-xl bg-[#EDE6D5] dark:bg-[#071D17] p-1 shrink-0">
              {(['All', 'Makkah', 'Madinah'] as const).map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setAtlasCity(city)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold luxury-transition ${
                    atlasCity === city
                      ? 'bg-[#082920] text-[#F6F2E7] dark:bg-[#DFC082] dark:text-[#041410]'
                      : 'text-[#5C6B66] dark:text-[#A9BDB5]'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredLandmarks.map((site) => (
            <article
              key={site.id}
              className="flex flex-col justify-between rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] overflow-hidden shadow-sm"
            >
              <div>
                <div className="relative h-52 overflow-hidden bg-[#082920]">
                  <EditableImage
                    id={`img-ziy-${site.id}`}
                    defaultSrc={site.imageUrl}
                    alt={site.name}
                    wrapperClassName="h-full w-full"
                    className="h-full w-full object-cover"
                    fallbackTitle={site.name}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041410]/85 via-[#041410]/20 to-transparent" />
                  <div className="absolute bottom-3 inset-x-5 flex items-end justify-between gap-2 text-[#F5F1E6]">
                    <span className="text-xs font-semibold text-[#DFC082]">
                      <EditableText id={`ziy-city-${site.id}`} defaultValue={`${site.city} Ziyarah`} />
                    </span>
                    <span className="font-arabic text-lg text-[#F5F1E6]">
                      {site.arabicName}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-3.5">
                  <h3 className="font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                    <EditableText id={`ziy-name-${site.id}`} defaultValue={site.name} />
                  </h3>

                  <p className="text-sm text-[#5C6B66] dark:text-[#A9BDB5] leading-relaxed">
                    <EditableText id={`ziy-story-${site.id}`} defaultValue={site.story} multiline />
                  </p>

                  <div className="rounded-2xl bg-[#F6F2E7] dark:bg-[#071D17] p-4 space-y-1.5">
                    <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B8924A] dark:text-[#DFC082]">
                      <MapPinned className="h-3.5 w-3.5" />
                      <span>Sunnah Etiquette &amp; Reflection</span>
                    </p>
                    <p className="text-xs sm:text-sm text-[#082920] dark:text-[#F5F1E6] leading-relaxed">
                      <EditableText id={`ziy-etq-${site.id}`} defaultValue={site.sunnahEtiquette} multiline />
                    </p>
                  </div>

                  {site.rewardNote && (
                    <div className="rounded-2xl border border-[#B8924A]/40 bg-[#EDE6D5]/75 dark:bg-[#071D17] p-4 flex items-start gap-2.5">
                      <Sparkles className="h-4 w-4 text-[#B8924A] dark:text-[#DFC082] shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm font-semibold text-[#082920] dark:text-[#DFC082]">
                        <EditableText id={`ziy-reward-${site.id}`} defaultValue={site.rewardNote} multiline />
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="border-t border-[#082920]/10 dark:border-[#DFC082]/15 px-6 py-4 bg-[#F6F2E7]/45 dark:bg-[#071D17]/50">
                <EditableLocation
                  id={`loc-ziy-${site.id}`}
                  defaultLocation={{
                    name: site.name,
                    note: `${site.city} · Guided Group Ziyarah Site`,
                    mapsUrl: site.mapsUrl,
                  }}
                  buttonLabel="Directions in Google Maps"
                  compact
                />
              </div>
            </article>
          ))}
        </div>

        <CustomTilesSection sectionId="atlas" />
      </section>
    </div>
  );
};
