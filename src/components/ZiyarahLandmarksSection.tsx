import React, { useMemo, useState } from 'react';
import {
  Compass,
  Landmark,
  Plus,
  Store,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NEW_IMAGES } from '../data/islamicData';
import { EditableImage, EditableLocation } from './EditableElements';
import { EditableText } from './EditableText';

export const ZiyarahLandmarksSection: React.FC = () => {
  const {
    t,
    devUnlocked,
    landmarks,
    addLandmark,
    deleteLandmark,
    restaurants,
    addRestaurant,
    deleteRestaurant,
    showToast,
  } = useApp();

  const [cityFilter, setCityFilter] = useState<'All' | 'Makkah' | 'Madinah' | 'Riyadh'>('All');
  const [cuisineFilter, setCuisineFilter] = useState<string>('All');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Dev Add Landmark Form
  const [showAddLandmark, setShowAddLandmark] = useState(false);
  const [newLandCity, setNewLandCity] = useState<'Makkah' | 'Madinah'>('Makkah');
  const [newLandName, setNewLandName] = useState('');
  const [newLandArabic, setNewLandArabic] = useState('');
  const [newLandStory, setNewLandStory] = useState('');
  const [newLandEtiquette, setNewLandEtiquette] = useState('');
  const [newLandMaps, setNewLandMaps] = useState('https://maps.google.com/?q=Makkah');

  // Dev Add Halal Spot Form
  const [showAddSpot, setShowAddSpot] = useState(false);
  const [newSpotCity, setNewSpotCity] = useState<'Makkah' | 'Madinah' | 'Riyadh'>('Makkah');
  const [newSpotName, setNewSpotName] = useState('');
  const [newSpotArea, setNewSpotArea] = useState('');
  const [newSpotDishes, setNewSpotDishes] = useState('');
  const [newSpotDist, setNewSpotDist] = useState('5 min walk to Haram');
  const [newSpotPrice, setNewSpotPrice] = useState('15–30 SAR');
  const [newSpotMaps, setNewSpotMaps] = useState('https://maps.google.com/?q=Makkah');

  const cuisines = useMemo(() => {
    const set = new Set<string>(['All']);
    restaurants.forEach((r) => r.cuisines.forEach((c) => set.add(c)));
    return Array.from(set);
  }, [restaurants]);

  const filteredLandmarks = useMemo(
    () =>
      landmarks.filter((z) =>
        cityFilter === 'All' || cityFilter === 'Riyadh' ? true : z.city === cityFilter
      ),
    [landmarks, cityFilter]
  );

  const filteredRestaurants = useMemo(
    () =>
      restaurants.filter((r) => {
        const cityOk = cityFilter === 'All' || r.city === cityFilter;
        const cuisineOk = cuisineFilter === 'All' || r.cuisines.includes(cuisineFilter);
        return cityOk && cuisineOk;
      }),
    [restaurants, cityFilter, cuisineFilter]
  );

  const handleAddLandmark = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLandName.trim()) return;
    addLandmark({
      city: newLandCity,
      name: newLandName.trim(),
      arabicName: newLandArabic.trim() || newLandName.trim(),
      story: newLandStory.trim() || 'Sacred Ziyarah site included in guided tour.',
      sunnahEtiquette:
        newLandEtiquette.trim() || 'Visit calmly with Dhikr and sincere Dua.',
      imageUrl: newLandCity === 'Makkah' ? NEW_IMAGES.jabalAlNour : NEW_IMAGES.masjidQuba,
      mapsUrl: newLandMaps.trim() || 'https://maps.google.com/?q=Makkah',
    });
    setNewLandName('');
    setNewLandArabic('');
    setNewLandStory('');
    setNewLandEtiquette('');
    setShowAddLandmark(false);
    showToast('Ziyarah site added');
  };

  const handleAddSpot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSpotName.trim()) return;
    addRestaurant({
      city: newSpotCity,
      area: newSpotArea.trim() || newSpotCity,
      name: newSpotName.trim(),
      cuisines: ['South Indian', 'Sri Lankan'],
      dishes: newSpotDishes.trim() || 'Halal Family Meals, Tea & Snacks',
      distanceToHaram: newSpotDist.trim() || '5 min walk',
      priceRangeSar: newSpotPrice.trim() || '15–30 SAR',
      halalFamilyNote: '100% Zabiha Halal · Family Friendly',
      imageUrl: NEW_IMAGES.southAsianDining,
      mapsUrl: newSpotMaps.trim() || 'https://maps.google.com/?q=Makkah',
    });
    setNewSpotName('');
    setNewSpotArea('');
    setNewSpotDishes('');
    setShowAddSpot(false);
    showToast('Halal spot added');
  };

  return (
    <div className="space-y-10">
      {/* Header + City Filter */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8924A] dark:text-[#DFC082]">
            <Compass className="h-3.5 w-3.5" />
            <span>
              <EditableText id="ziyarah-eyebrow" defaultValue={t.superApp.ziyarahEyebrow} />
            </span>
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#082920] dark:text-[#F5F1E6]">
            <EditableText id="ziyarah-title" defaultValue={t.superApp.ziyarahTitle} />
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['All', 'Makkah', 'Madinah', 'Riyadh'] as const).map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => setCityFilter(city)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold luxury-transition ${
                cityFilter === city
                  ? 'border-[#082920] dark:border-[#DFC082] bg-[#082920] dark:bg-[#DFC082] text-[#F6F2E7] dark:text-[#041410]'
                  : 'border-[#082920]/15 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E]'
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {/* SECTION A: 12 SACRED ZIYARAH LANDMARKS */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="inline-flex items-center gap-2 font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
            <Landmark className="h-5 w-5 text-[#B8924A] dark:text-[#DFC082]" />
            <span>Sacred Makkah &amp; Madinah Ziyarah Sites ({filteredLandmarks.length})</span>
          </h3>
          {devUnlocked && (
            <button
              type="button"
              onClick={() => setShowAddLandmark((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-4 py-2 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Ziyarah Site
            </button>
          )}
        </div>

        {devUnlocked && showAddLandmark && (
          <form
            onSubmit={handleAddLandmark}
            className="rounded-3xl border border-[#B8924A]/45 bg-[#FFFFFF] dark:bg-[#0B261E] p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold">New Ziyarah Landmark</p>
              <button type="button" onClick={() => setShowAddLandmark(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select
                value={newLandCity}
                onChange={(e) => setNewLandCity(e.target.value as 'Makkah' | 'Madinah')}
                className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs font-semibold"
              >
                <option value="Makkah">Makkah</option>
                <option value="Madinah">Madinah</option>
              </select>
              <input
                type="text"
                required
                value={newLandName}
                onChange={(e) => setNewLandName(e.target.value)}
                placeholder="Site name (English)"
                className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={newLandArabic}
                onChange={(e) => setNewLandArabic(e.target.value)}
                placeholder="Arabic title (optional)"
                className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs"
              />
            </div>
            <textarea
              rows={2}
              value={newLandStory}
              onChange={(e) => setNewLandStory(e.target.value)}
              placeholder="Historical story & significance..."
              className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={newLandEtiquette}
                onChange={(e) => setNewLandEtiquette(e.target.value)}
                placeholder="Sunnah etiquette & Dua..."
                className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs"
              />
              <input
                type="url"
                value={newLandMaps}
                onChange={(e) => setNewLandMaps(e.target.value)}
                placeholder="Verified Google Maps link"
                className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[#B8924A] dark:bg-[#DFC082] px-4 py-2 text-xs font-semibold text-white dark:text-[#041410]"
            >
              Save Landmark
            </button>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredLandmarks.map((site) => (
            <article
              key={site.id}
              className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] overflow-hidden shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="relative">
                  <EditableImage
                    id={`ziyarah-img-${site.id}`}
                    defaultSrc={site.imageUrl}
                    alt={site.name}
                    className="h-44 w-full object-cover"
                    fallbackTitle={site.name}
                  />
                  {devUnlocked && (
                    <div className="absolute top-3 start-3 z-20">
                      {confirmDeleteId === site.id ? (
                        <div className="inline-flex items-center gap-1 rounded-lg bg-red-700 px-2.5 py-1 text-[11px] font-semibold text-white shadow">
                          <button
                            type="button"
                            onClick={() => {
                              deleteLandmark(site.id);
                              setConfirmDeleteId(null);
                              showToast('Landmark removed');
                            }}
                          >
                            Confirm Delete
                          </button>
                          <button type="button" onClick={() => setConfirmDeleteId(null)}>
                            · Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(site.id)}
                          aria-label={`Delete ${site.name}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#041410]/80 px-2.5 py-1 text-[11px] font-semibold text-red-300 hover:bg-red-700 hover:text-white"
                        >
                          <Trash2 className="h-3 w-3" />
                          Delete
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#B8924A] dark:text-[#DFC082]">
                        {site.city}
                      </span>
                      <h4 className="font-display text-xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                        <EditableText id={`ziy-name-${site.id}`} defaultValue={site.name} />
                      </h4>
                    </div>
                    <span className="font-arabic text-base text-[#B8924A] dark:text-[#DFC082] text-end">
                      <EditableText id={`ziy-ar-${site.id}`} defaultValue={site.arabicName} />
                    </span>
                  </div>

                  <p className="text-sm text-[#5C6B66] dark:text-[#A9BDB5] leading-relaxed">
                    <EditableText id={`ziy-story-${site.id}`} defaultValue={site.story} multiline />
                  </p>

                  <div className="rounded-2xl bg-[#F6F2E7] dark:bg-[#071D17] p-3.5 text-xs space-y-1">
                    <p className="font-semibold text-[#082920] dark:text-[#DFC082]">
                      Sunnah Etiquette:
                    </p>
                    <p className="text-[#5C6B66] dark:text-[#A9BDB5]">
                      <EditableText
                        id={`ziy-etiq-${site.id}`}
                        defaultValue={site.sunnahEtiquette}
                        multiline
                      />
                    </p>
                    {site.rewardNote && (
                      <p className="pt-1 font-semibold text-emerald-700 dark:text-emerald-400">
                        <EditableText id={`ziy-rew-${site.id}`} defaultValue={site.rewardNote} />
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-5">
                <EditableLocation
                  id={`ziy-loc-${site.id}`}
                  defaultLocation={{
                    name: site.name,
                    note: `${site.city} · Verified Ziyarah Pin`,
                    mapsUrl: site.mapsUrl,
                  }}
                  buttonLabel="Open Google Maps Pin"
                  compact
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION B: CURATED INDIAN & SRI LANKAN HALAL SPOTS */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h3 className="inline-flex items-center gap-2 font-display text-2xl font-bold text-[#082920] dark:text-[#F5F1E6]">
              <Store className="h-5 w-5 text-[#B8924A] dark:text-[#DFC082]" />
              <span>
                <EditableText
                  id="halal-spots-heading"
                  defaultValue="Trusted Indian & Sri Lankan Halal Spots (Haram & Al Furqan)"
                />
              </span>
            </h3>
            <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5]">
              Independent neighborhood restaurant &amp; tea stops for families — zero paid group dining add-ons.
            </p>
          </div>

          {devUnlocked && (
            <button
              type="button"
              onClick={() => setShowAddSpot((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#082920] dark:bg-[#DFC082] px-4 py-2 text-xs font-semibold text-[#F6F2E7] dark:text-[#041410] self-start"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Halal Spot
            </button>
          )}
        </div>

        {/* Cuisine Pills */}
        <div className="flex flex-wrap gap-1.5">
          {cuisines.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCuisineFilter(c)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold luxury-transition ${
                cuisineFilter === c
                  ? 'bg-[#B8924A] text-white dark:bg-[#DFC082] dark:text-[#041410]'
                  : 'bg-[#EDE6D5] dark:bg-[#071D17] text-[#5C6B66] dark:text-[#A9BDB5]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {devUnlocked && showAddSpot && (
          <form
            onSubmit={handleAddSpot}
            className="rounded-3xl border border-[#B8924A]/45 bg-[#FFFFFF] dark:bg-[#0B261E] p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold">New Halal Spot</p>
              <button type="button" onClick={() => setShowAddSpot(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select
                value={newSpotCity}
                onChange={(e) => setNewSpotCity(e.target.value as 'Makkah' | 'Madinah' | 'Riyadh')}
                className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs font-semibold"
              >
                <option value="Makkah">Makkah</option>
                <option value="Madinah">Madinah</option>
                <option value="Riyadh">Riyadh</option>
              </select>
              <input
                type="text"
                required
                value={newSpotName}
                onChange={(e) => setNewSpotName(e.target.value)}
                placeholder="Restaurant / Tea corner name"
                className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={newSpotArea}
                onChange={(e) => setNewSpotArea(e.target.value)}
                placeholder="Area (e.g. Misfalah / Ar Rabwah)"
                className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs"
              />
            </div>
            <input
              type="text"
              value={newSpotDishes}
              onChange={(e) => setNewSpotDishes(e.target.value)}
              placeholder="Popular specialties..."
              className="w-full rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs"
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={newSpotDist}
                onChange={(e) => setNewSpotDist(e.target.value)}
                placeholder="Distance note"
                className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={newSpotPrice}
                onChange={(e) => setNewSpotPrice(e.target.value)}
                placeholder="Price range (e.g. 12–30 SAR)"
                className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs"
              />
              <input
                type="url"
                value={newSpotMaps}
                onChange={(e) => setNewSpotMaps(e.target.value)}
                placeholder="Google Maps link"
                className="rounded-xl border border-[#082920]/20 dark:border-[#DFC082]/25 bg-[#F6F2E7] dark:bg-[#041410] px-3 py-2 text-xs"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[#B8924A] dark:bg-[#DFC082] px-4 py-2 text-xs font-semibold text-white dark:text-[#041410]"
            >
              Save Halal Spot
            </button>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredRestaurants.map((spot) => (
            <article
              key={spot.id}
              className="rounded-3xl border border-[#082920]/12 dark:border-[#DFC082]/20 bg-[#FFFFFF] dark:bg-[#0B261E] overflow-hidden shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="relative">
                  <EditableImage
                    id={`spot-img-${spot.id}`}
                    defaultSrc={spot.imageUrl}
                    alt={spot.name}
                    className="h-36 w-full object-cover"
                    fallbackTitle={spot.name}
                  />
                  {devUnlocked && (
                    <div className="absolute top-2.5 start-2.5 z-20">
                      {confirmDeleteId === spot.id ? (
                        <div className="inline-flex items-center gap-1 rounded-lg bg-red-700 px-2.5 py-1 text-[11px] font-semibold text-white shadow">
                          <button
                            type="button"
                            onClick={() => {
                              deleteRestaurant(spot.id);
                              setConfirmDeleteId(null);
                              showToast('Halal spot removed');
                            }}
                          >
                            Confirm
                          </button>
                          <button type="button" onClick={() => setConfirmDeleteId(null)}>
                            · Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(spot.id)}
                          aria-label={`Delete ${spot.name}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#041410]/80 px-2 py-1 text-[11px] font-semibold text-red-300 hover:bg-red-700 hover:text-white"
                        >
                          <Trash2 className="h-3 w-3" />
                          Delete
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#B8924A] dark:text-[#DFC082]">
                    <span>{spot.city} · {spot.area}</span>
                    <span className="tabular-nums">{spot.priceRangeSar}</span>
                  </div>
                  <h4 className="font-display text-xl font-bold text-[#082920] dark:text-[#F5F1E6]">
                    <EditableText id={`spot-name-${spot.id}`} defaultValue={spot.name} />
                  </h4>
                  <p className="text-xs text-[#5C6B66] dark:text-[#A9BDB5] leading-relaxed">
                    <EditableText id={`spot-dishes-${spot.id}`} defaultValue={spot.dishes} multiline />
                  </p>
                  <p className="text-xs font-medium text-[#082920] dark:text-[#DFC082]">
                    <EditableText id={`spot-dist-${spot.id}`} defaultValue={spot.distanceToHaram} /> ·{' '}
                    <EditableText id={`spot-note-${spot.id}`} defaultValue={spot.halalFamilyNote} />
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5">
                <EditableLocation
                  id={`spot-loc-${spot.id}`}
                  defaultLocation={{
                    name: spot.name,
                    note: `${spot.city} · ${spot.area}`,
                    mapsUrl: spot.mapsUrl,
                  }}
                  buttonLabel="Open Google Maps Pin"
                  compact
                />
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
