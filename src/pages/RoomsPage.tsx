import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import {
  HOTEL_INFO,
  ROOM_CATEGORIES,
  COMMON_ROOM_AMENITIES,
  BOOK_PAGE_PATH,
} from '../config/hotelConfig';
import { PageHero } from '../components/PageHero';
import { PhotoFrame } from '../components/PhotoFrame';
import { AmenityIcon } from '../components/AmenityIcon';
import { usePageMeta } from '../hooks/usePageMeta';

export function RoomsPage() {
  usePageMeta({
    title: 'Rooms & Suites – Hotel Radoli House, Jaipur',
    description:
      'Explore 17 heritage rooms across five categories at Hotel Radoli House, Jaipur: Standard, Deluxe, Super Deluxe, Family, and Suite Rooms. Enquire on WhatsApp.',
  });

  return (
    <div className="fade-in-view">
      <PageHero
        kicker={`Accommodation · ${HOTEL_INFO.totalRooms} Rooms Total`}
        title="Rooms & Suites"
        subtitle="Five room categories designed for restful heritage stays in Jaipur, complete with essential modern comforts. Reservations are handled directly through WhatsApp."
        imageKey="suiteRoom"
      />

      {/* Common Room Amenities Strip */}
      <section className="bg-[#f4ece0] border-b border-[#ddd0bc] py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-7">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#3e2418]">
              Common Room Amenities
            </h2>
            <p className="text-xs text-[#614b3e] tabular-nums">
              Check-in: {HOTEL_INFO.checkInTime} · Check-out: {HOTEL_INFO.checkOutTime} · Total Rooms: {HOTEL_INFO.totalRooms}
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
            {COMMON_ROOM_AMENITIES.map((amenity) => (
              <div
                key={amenity.id}
                className="bg-[#fbf7f0] border border-[#ddd0bc] p-4 flex flex-col items-start gap-2.5"
              >
                <AmenityIcon id={amenity.id} className="w-5 h-5 text-[#856527]" />
                <span className="text-xs font-medium text-[#3e2418] leading-snug">
                  {amenity.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Room Category Showcase */}
      <section className="py-16 sm:py-24 bg-[#fbf7f0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-20">
          {ROOM_CATEGORIES.map((room, index) => {
            const reverse = index % 2 === 1;
            return (
              <article
                id={room.id}
                key={room.id}
                className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-white border border-[#ddd0bc] p-5 sm:p-7"
              >
                <div
                  className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <PhotoFrame
                    imageKey={room.imageKey}
                    aspectClass="aspect-[4/3] lg:h-full lg:min-h-[320px]"
                    placeholderTitle={room.name}
                    showPreviewLabel
                  />
                </div>

                <div
                  className={`lg:col-span-6 flex flex-col justify-center ${
                    reverse ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <p className="text-xs uppercase tracking-[0.18em] text-[#856527]">
                    Category {String(index + 1).padStart(2, '0')} · Hotel Radoli House
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#3e2418] mt-2">
                    {room.name}
                  </h2>
                  <p className="mt-4 text-base text-[#3e2418] leading-relaxed">
                    {room.shortDescription}
                  </p>
                  <p className="mt-3 text-sm text-[#614b3e] leading-relaxed">
                    {room.fullDescription}
                  </p>

                  {/* Amenities List */}
                  <div className="mt-6 pt-5 border-t border-[#e8dece]">
                    <p className="text-xs uppercase tracking-widest text-[#856527] mb-3">
                      Included Amenities
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#3e2418]">
                      {COMMON_ROOM_AMENITIES.map((amenity) => (
                        <li key={amenity.id} className="flex items-center gap-2.5">
                          <AmenityIcon
                            id={amenity.id}
                            className="w-4 h-4 text-[#856527] shrink-0"
                          />
                          <span>{amenity.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Book This Room Action */}
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      to={`${BOOK_PAGE_PATH}?room=${encodeURIComponent(room.name)}`}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#3e2418] text-[#fbf7f0] hover:bg-[#2a170e] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Book This Room</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mt-14">
          <div className="bg-[#f4ece0] border border-[#ddd0bc] p-6 sm:p-8 text-center">
            <p className="text-sm text-[#614b3e] max-w-2xl mx-auto leading-relaxed">
              {HOTEL_INFO.bookingDisclaimer} To update individual room photographs or
              descriptions, edit <code className="font-mono text-xs text-[#3e2418] bg-[#fbf7f0] px-1.5 py-0.5">src/config/images.ts</code>{' '}
              and <code className="font-mono text-xs text-[#3e2418] bg-[#fbf7f0] px-1.5 py-0.5">src/config/hotelConfig.ts</code>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
