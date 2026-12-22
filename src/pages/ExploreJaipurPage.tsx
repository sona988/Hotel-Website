import { useState } from 'react';
import { MapPin, Navigation, Info } from 'lucide-react';
import {
  HOTEL_INFO,
  JAIPUR_ATTRACTIONS,
  buildGoogleMapsDirectionsUrl,
} from '../config/hotelConfig';
import { PageHero } from '../components/PageHero';
import { PhotoFrame } from '../components/PhotoFrame';
import { usePageMeta } from '../hooks/usePageMeta';

type FilterValue = 'all' | 'historical' | 'shopping';

export function ExploreJaipurPage() {
  usePageMeta({
    title: 'Explore the Pink City – Jaipur Guide | Hotel Radoli House',
    description:
      'Discover historical attractions and iconic shopping markets in Jaipur from Hotel Radoli House, with approximate distances and direct Google Maps directions.',
  });

  const [filter, setFilter] = useState<FilterValue>('all');

  const visiblePlaces = JAIPUR_ATTRACTIONS.filter((place) =>
    filter === 'all' ? true : place.category === filter
  );

  return (
    <div className="fade-in-view">
      <PageHero
        kicker="Travel Guide · Jaipur, Rajasthan"
        title="Explore the Pink City"
        subtitle="Discover the Culture, Heritage and Beauty of Jaipur."
        imageKey="jaipurHawaMahal"
      />

      {/* Route Distance Information Notice */}
      <section className="bg-[#f4ece0] border-b border-[#ddd0bc] py-4">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#614b3e]">
          <div className="flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#856527] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              Distances shown below are approximate road distances along the best route from
              Hotel Radoli House. Tap <strong className="text-[#3e2418]">Get Directions</strong>{' '}
              for live navigation in Google Maps.
            </p>
          </div>
          <a
            href={HOTEL_INFO.contact.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-[#3e2418] border-b border-[#a7823a] pb-0.5 hover:text-[#856527] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            View Hotel Location
          </a>
        </div>
      </section>

      {/* Filter Bar & Cards */}
      <section className="py-14 sm:py-20 bg-[#fbf7f0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div
              role="tablist"
              aria-label="Filter Jaipur attractions"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#efe7da] border border-[#ddd0bc]"
            >
              {[
                { id: 'all', label: `All Places (${JAIPUR_ATTRACTIONS.length})` },
                { id: 'historical', label: 'Historical Attractions (8)' },
                { id: 'shopping', label: 'Shopping Markets (6)' },
              ].map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id as FilterValue)}
                    className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#3e2418] text-[#fbf7f0]'
                        : 'text-[#614b3e] hover:text-[#3e2418]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visiblePlaces.map((place) => (
              <article
                key={place.id}
                className="bg-white border border-[#ddd0bc] flex flex-col"
              >
                <PhotoFrame
                  imageKey={place.imageKey}
                  aspectClass="aspect-[4/3]"
                  placeholderTitle={place.name}
                />
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-[11px] uppercase tracking-widest text-[#856527]">
                    {place.category === 'historical'
                      ? 'Historical & Tourist Attraction'
                      : 'Shopping Market'}
                  </p>
                  <h2 className="font-display text-2xl sm:text-[26px] font-medium text-[#3e2418] mt-1.5">
                    {place.name}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#614b3e] leading-relaxed flex-1">
                    {place.shortIntro}
                  </p>

                  {/* Approximate Distance Only (Travel Time removed per request) */}
                  <div className="mt-5 pt-4 border-t border-[#e8dece] flex items-center gap-2 text-xs font-medium text-[#3e2418] tabular-nums">
                    <MapPin className="w-3.5 h-3.5 text-[#856527] shrink-0" aria-hidden="true" />
                    <span>{place.approxDistance}</span>
                  </div>

                  <div className="mt-5">
                    <a
                      href={buildGoogleMapsDirectionsUrl(place.mapsQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium border border-[#3e2418] text-[#3e2418] hover:bg-[#3e2418] hover:text-[#fbf7f0] transition-colors"
                    >
                      <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Get Directions</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
