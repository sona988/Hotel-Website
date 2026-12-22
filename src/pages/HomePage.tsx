import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';
import {
  HOTEL_INFO,
  ROOM_CATEGORIES,
  HOME_FACILITIES_PREVIEW,
  JAIPUR_ATTRACTIONS,
  BOOK_PAGE_PATH,
} from '../config/hotelConfig';
import { SITE_IMAGES } from '../config/images';
import { PhotoFrame } from '../components/PhotoFrame';
import { AmenityIcon } from '../components/AmenityIcon';
import { WhatsAppActionButton } from '../components/WhatsAppActionButton';
import { usePageMeta } from '../hooks/usePageMeta';

export function HomePage() {
  usePageMeta({
    title: 'Hotel Radoli House, Jaipur – Heritage Luxury Hotel',
    description:
      'Experience the royal heritage of Jaipur at Hotel Radoli House. 52-year-old heritage residence with 17 rooms, Flame Onn 100% pure vegetarian restaurant, rooftop dining, and common swimming pool.',
  });

  const featuredAttractions = JAIPUR_ATTRACTIONS.slice(0, 4);

  return (
    <div className="fade-in-view">
      {/* B. Hero Section */}
      <section className="relative w-full min-h-[76vh] max-h-[820px] flex items-center bg-[#2a170e] overflow-hidden">
        <img
          src={SITE_IMAGES.hotelExteriorNight.src}
          alt={SITE_IMAGES.hotelExteriorNight.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[center_48%]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#140b06]/82 via-[#1a0e08]/38 to-[#140b06]/20"
          aria-hidden="true"
        />
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-[13px] uppercase tracking-[0.2em] text-[#e6c88a] mb-4">
              {HOTEL_INFO.locationShort} · {HOTEL_INFO.heritageAgeLabel} Heritage Residence
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[66px] font-medium text-[#fbf7f0] leading-[1.06] tracking-tight">
              {HOTEL_INFO.heroHeading}
            </h1>
            <p className="mt-5 text-base sm:text-xl text-[#efe7da] leading-relaxed max-w-2xl">
              {HOTEL_INFO.tagline}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/rooms"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium bg-[#fbf7f0] text-[#3e2418] hover:bg-[#efe7da] transition-colors whitespace-nowrap"
              >
                <span>Explore Our Rooms</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to={BOOK_PAGE_PATH}
                className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium border border-[#e6c88a] text-[#fbf7f0] bg-[#2a170e]/45 hover:bg-[#a7823a] hover:border-[#a7823a] transition-colors whitespace-nowrap"
              >
                Book Your Stay
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Property Highlights Ribbon */}
      <section className="bg-[#f4ece0] border-b border-[#ddd0bc]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 text-sm">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[#856527]">
                Heritage Legacy
              </p>
              <p className="font-display text-xl text-[#3e2418] font-medium mt-0.5">
                {HOTEL_INFO.heritageAgeLabel} Residence
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[#856527]">
                Accommodation
              </p>
              <p className="font-display text-xl text-[#3e2418] font-medium mt-0.5 tabular-nums">
                {HOTEL_INFO.totalRooms} Heritage Rooms
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[#856527]">
                In-House Dining
              </p>
              <p className="font-display text-xl text-[#3e2418] font-medium mt-0.5">
                {HOTEL_INFO.restaurantName}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[#856527]">
                Stay Timings
              </p>
              <p className="font-display text-xl text-[#3e2418] font-medium mt-0.5 tabular-nums">
                {HOTEL_INFO.checkInTime} / {HOTEL_INFO.checkOutTime}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C. About the Hotel */}
      <section className="py-20 lg:py-24 bg-[#fbf7f0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs uppercase tracking-[0.2em] text-[#856527] mb-3">
                Heritage Identity
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#3e2418] leading-[1.12]">
                Timeless Warmth at Hotel Radoli House
              </h2>
              <div className="w-16 h-px bg-[#a7823a] my-6" aria-hidden="true" />
              <p className="text-base text-[#614b3e] leading-relaxed max-w-xl">
                Hotel Radoli House is a {HOTEL_INFO.heritageAgeLabel.toLowerCase()} heritage
                property in Jaipur, carrying the distinguished identity of the{' '}
                <strong className="font-semibold text-[#3e2418]">
                  {HOTEL_INFO.historicalIdentity}
                </strong>
                . Today, the residence welcomes travellers seeking gracious hospitality,
                quiet comfort, pure vegetarian dining, and effortless access to the Pink City.
              </p>
              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#3e2418] border-b border-[#a7823a] pb-1.5 hover:text-[#856527] transition-colors"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <PhotoFrame
                imageKey="hotelLobby"
                aspectClass="aspect-[4/3] lg:h-full lg:min-h-[380px]"
                showPreviewLabel
              />
            </div>
          </div>
        </div>
      </section>

      {/* D. Rooms Preview */}
      <section className="py-20 lg:py-24 bg-[#f4ece0] border-y border-[#e3d7c5]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#856527] mb-3">
                Accommodation · <span className="tabular-nums">{HOTEL_INFO.totalRooms}</span> Rooms Total
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#3e2418]">
                Rooms &amp; Suites
              </h2>
            </div>
            <Link
              to="/rooms"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#3e2418] border-b border-[#a7823a] pb-1 hover:text-[#856527] transition-colors self-start md:self-auto"
            >
              <span>View All Room Categories</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {ROOM_CATEGORIES.map((room, index) => (
              <article
                key={room.id}
                className={`bg-[#fbf7f0] border border-[#ddd0bc] flex flex-col ${
                  index === 4 ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <PhotoFrame
                  imageKey={room.imageKey}
                  aspectClass={index === 4 ? 'aspect-[16/9] lg:aspect-[21/10]' : 'aspect-[4/3]'}
                  placeholderTitle={room.name}
                  showPreviewLabel
                />
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display text-2xl font-medium text-[#3e2418]">
                    {room.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#614b3e] leading-relaxed flex-1">
                    {room.shortDescription}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#e8dece] flex items-center justify-between">
                    <Link
                      to={`/rooms#${room.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3e2418] hover:text-[#856527] transition-colors"
                    >
                      <span>Explore Room</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* E. Restaurant Highlight */}
      <section className="py-20 lg:py-24 bg-[#fbf7f0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <PhotoFrame
                imageKey="rooftop"
                aspectClass="aspect-[16/10] lg:h-full lg:min-h-[420px]"
                showPreviewLabel
              />
            </div>
            <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#2c5e3b] mb-4">
                <Leaf className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{HOTEL_INFO.restaurantHighlight}</span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#3e2418] leading-[1.12]">
                {HOTEL_INFO.restaurantName}
              </h2>
              <p className="mt-4 text-base text-[#614b3e] leading-relaxed">
                Our in-house pure vegetarian restaurant offers both comfortable indoor
                dining and adjacent open-air rooftop seating with pleasant city views across
                Jaipur. Enjoy freshly prepared North Indian, Chinese, breakfast, snacks,
                sandwiches, soups, beverages, shakes, and desserts.
              </p>
              <p className="mt-4 text-xs text-[#614b3e] border-t border-[#e3d7c5] pt-4">
                In-House Dining · Adjacent Open-Air Rooftop · City View
              </p>
              <div className="mt-7">
                <Link
                  to="/restaurant"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#3e2418] text-[#fbf7f0] hover:bg-[#2a170e] transition-colors"
                >
                  <span>Explore Restaurant</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. Facilities Preview */}
      <section className="py-20 lg:py-24 bg-[#2a170e] text-[#fbf7f0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#c9a760] mb-3">
                  Guest Comforts
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.12]">
                  Relaxed Heritage Facilities
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#d9ccb8] leading-relaxed max-w-lg">
                  Unwind beside the common swimming pool shared by our hotel guests, gather
                  at the open-air rooftop dining terrace, and enjoy attentive everyday service.
                </p>
              </div>
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {HOME_FACILITIES_PREVIEW.map((item) => (
                  <div
                    key={item.id}
                    className="border-t border-[#a7823a]/30 pt-4 flex items-start gap-3"
                  >
                    <AmenityIcon
                      id={item.id}
                      className="w-5 h-5 text-[#c9a760] shrink-0 mt-0.5"
                    />
                    <div>
                      <h3 className="font-display text-xl font-medium text-[#fbf7f0]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#d9ccb8] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-9">
                <Link
                  to="/facilities"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#e6c88a] border-b border-[#a7823a] pb-1 hover:text-[#fbf7f0] transition-colors"
                >
                  <span>View All Facilities</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <PhotoFrame
                imageKey="swimmingPool"
                aspectClass="aspect-[4/3] lg:h-full lg:min-h-[440px]"
                className="border border-[#a7823a]/30"
                showPreviewLabel
              />
            </div>
          </div>
        </div>
      </section>

      {/* G. Explore Jaipur Preview */}
      <section className="py-20 lg:py-24 bg-[#fbf7f0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#856527] mb-3">
                The Pink City
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#3e2418]">
                Explore Jaipur
              </h2>
            </div>
            <Link
              to="/explore-jaipur"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#3e2418] border-b border-[#a7823a] pb-1 hover:text-[#856527] transition-colors self-start md:self-auto"
            >
              <span>Discover All 14 Places &amp; Markets</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5">
              <PhotoFrame
                imageKey="jaipurHawaMahal"
                aspectClass="aspect-[4/3] lg:h-full lg:min-h-[340px]"
              />
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {featuredAttractions.map((place) => (
                <div
                  key={place.id}
                  className="bg-[#f4ece0] border border-[#ddd0bc] p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-[#856527]">
                      Historical Attraction
                    </p>
                    <h3 className="font-display text-2xl font-medium text-[#3e2418] mt-1.5">
                      {place.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#614b3e] leading-relaxed">
                      {place.shortIntro}
                    </p>
                  </div>
                  <Link
                    to="/explore-jaipur"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#3e2418] hover:text-[#856527] transition-colors"
                  >
                    <span>View Guide &amp; Directions</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H. Gallery Preview */}
      <section className="py-20 lg:py-24 bg-[#f4ece0] border-t border-[#e3d7c5]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#856527] mb-3">
                Photography
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#3e2418]">
                A Glimpse of the Residence
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-[#3e2418] text-[#3e2418] hover:bg-[#3e2418] hover:text-[#fbf7f0] transition-colors self-start md:self-auto"
            >
              <span>View Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <PhotoFrame imageKey="hotelExterior" aspectClass="aspect-[4/3]" showPreviewLabel />
            <PhotoFrame imageKey="suiteRoom" aspectClass="aspect-[4/3]" showPreviewLabel />
            <PhotoFrame imageKey="rooftop" aspectClass="aspect-[4/3]" showPreviewLabel />
            <PhotoFrame imageKey="swimmingPool" aspectClass="aspect-[4/3]" showPreviewLabel />
          </div>
        </div>
      </section>

      {/* I. Booking Call to Action */}
      <section className="py-20 lg:py-24 bg-[#fbf7f0] border-t border-[#ddd0bc]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[#856527] mb-3">
            Direct WhatsApp Enquiries
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#3e2418]">
            Plan Your Stay in Jaipur
          </h2>
          <p className="mt-4 text-base text-[#614b3e] leading-relaxed">
            Reach Hotel Radoli House directly on WhatsApp for availability checks and
            reservation enquiries across our {HOTEL_INFO.totalRooms} rooms. Check-in is at{' '}
            <span className="tabular-nums font-medium text-[#3e2418]">{HOTEL_INFO.checkInTime}</span>{' '}
            and check-out is at{' '}
            <span className="tabular-nums font-medium text-[#3e2418]">{HOTEL_INFO.checkOutTime}</span>.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <WhatsAppActionButton
              label="Book Your Stay on WhatsApp"
              variant="primary"
              className="px-7 py-3.5"
            />
            <Link
              to={BOOK_PAGE_PATH}
              className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium border border-[#3e2418] text-[#3e2418] hover:bg-[#3e2418] hover:text-[#fbf7f0] transition-colors"
            >
              Fill Enquiry Form
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
