import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  COMMON_ROOM_AMENITIES,
  RESTAURANT_CONTENT,
  BOOK_PAGE_PATH,
} from '../config/hotelConfig';
import { PageHero } from '../components/PageHero';
import { PhotoFrame } from '../components/PhotoFrame';
import { AmenityIcon } from '../components/AmenityIcon';
import { usePageMeta } from '../hooks/usePageMeta';

export function FacilitiesPage() {
  usePageMeta({
    title: 'Facilities – Hotel Radoli House, Jaipur',
    description:
      'Discover confirmed facilities at Hotel Radoli House, Jaipur: common swimming pool for hotel guests, open-air rooftop dining, and essential in-room comforts.',
  });

  return (
    <div className="fade-in-view">
      <PageHero
        kicker="Guest Experience"
        title="Hotel Facilities"
        subtitle="Thoughtful, confirmed comforts supporting a calm heritage stay in Jaipur — highlighted by our common swimming pool, open-air rooftop dining, and well-appointed rooms."
        imageKey="swimmingPool"
      />

      {/* 1. Common Swimming Pool — Prominently Highlighted */}
      <section className="py-16 sm:py-24 bg-[#fbf7f0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-7">
              <PhotoFrame
                imageKey="swimmingPool"
                aspectClass="aspect-[16/10] lg:h-full lg:min-h-[400px]"
                showPreviewLabel
              />
            </div>
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-xs uppercase tracking-[0.2em] text-[#856527] mb-3">
                01. Leisure Facility
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#3e2418] leading-[1.12]">
                Common Swimming Pool
              </h2>
              <div className="w-16 h-px bg-[#a7823a] my-5" aria-hidden="true" />
              <p className="text-base text-[#3e2418] leading-relaxed font-medium">
                Hotel Radoli House offers a common, shared swimming pool available for
                all resident hotel guests.
              </p>
              <p className="mt-3 text-sm text-[#614b3e] leading-relaxed">
                This is a shared courtyard leisure space rather than a private or
                room-specific pool, giving guests a serene place to relax after exploring
                the forts and bazaars of Jaipur.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Rooftop Dining */}
      <section className="py-16 sm:py-24 bg-[#f4ece0] border-y border-[#ddd0bc]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col justify-center">
              <p className="text-xs uppercase tracking-[0.2em] text-[#856527] mb-3">
                02. Dining &amp; Terrace
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#3e2418] leading-[1.12]">
                Rooftop Dining
              </h2>
              <div className="w-16 h-px bg-[#a7823a] my-5" aria-hidden="true" />
              <p className="text-base text-[#614b3e] leading-relaxed">
                {RESTAURANT_CONTENT.rooftopDescription}
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-[#3e2418]">
                <li className="flex items-center gap-2.5">
                  <AmenityIcon id="open-air" className="w-4 h-4 text-[#856527]" />
                  <span>Open-air dining terrace</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <AmenityIcon id="rooftop" className="w-4 h-4 text-[#856527]" />
                  <span>Comfortable seating adjacent to Flame Onn Restaurant</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <AmenityIcon id="city-view" className="w-4 h-4 text-[#856527]" />
                  <span>City view across Jaipur</span>
                </li>
              </ul>
              <div className="mt-7">
                <Link
                  to="/restaurant"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#3e2418] border-b border-[#a7823a] pb-1 hover:text-[#856527] transition-colors"
                >
                  <span>Visit Flame Onn Restaurant</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2">
              <PhotoFrame
                imageKey="rooftopArches"
                aspectClass="aspect-[16/10] lg:h-full lg:min-h-[380px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Room Facilities */}
      <section className="py-16 sm:py-24 bg-[#fbf7f0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-[#856527] mb-3">
              03. In-Room Comforts
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#3e2418]">
              Room Facilities
            </h2>
            <p className="mt-3 text-base text-[#614b3e] leading-relaxed">
              Every room category at Hotel Radoli House includes the following confirmed
              amenities for a comfortable stay.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMMON_ROOM_AMENITIES.map((amenity) => (
              <div
                key={amenity.id}
                className="bg-white border border-[#ddd0bc] p-6 flex items-start gap-4"
              >
                <div className="w-11 h-11 bg-[#f4ece0] border border-[#e3d7c5] flex items-center justify-center shrink-0">
                  <AmenityIcon id={amenity.id} className="w-5 h-5 text-[#856527]" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-medium text-[#3e2418]">
                    {amenity.label}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#614b3e] leading-relaxed">
                    {amenity.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/rooms"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium border border-[#3e2418] text-[#3e2418] hover:bg-[#3e2418] hover:text-[#fbf7f0] transition-colors"
            >
              Explore Our Rooms
            </Link>
            <Link
              to={BOOK_PAGE_PATH}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#3e2418] text-[#fbf7f0] hover:bg-[#2a170e] transition-colors"
            >
              <span>Book Your Stay</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
