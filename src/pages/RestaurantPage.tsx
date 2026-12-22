import { Link } from 'react-router-dom';
import { Leaf, ArrowRight } from 'lucide-react';
import {
  HOTEL_INFO,
  RESTAURANT_CONTENT,
  BOOK_PAGE_PATH,
} from '../config/hotelConfig';
import { PageHero } from '../components/PageHero';
import { PhotoFrame } from '../components/PhotoFrame';
import { usePageMeta } from '../hooks/usePageMeta';

export function RestaurantPage() {
  usePageMeta({
    title: 'Flame Onn Restaurant – 100% Pure Vegetarian | Hotel Radoli House',
    description:
      'Flame Onn is the in-house 100% pure vegetarian restaurant at Hotel Radoli House, Jaipur, featuring indoor seating and adjacent open-air rooftop dining with city views.',
  });

  return (
    <div className="fade-in-view">
      {/* A. Restaurant Hero */}
      <PageHero
        kicker="In-House Dining · Hotel Radoli House"
        title={RESTAURANT_CONTENT.name}
        subtitle={RESTAURANT_CONTENT.subtitle}
        imageKey="rooftop"
      >
        <div className="inline-flex items-center gap-2.5 bg-[#2c5e3b] text-[#fbf7f0] px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase">
          <Leaf className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{RESTAURANT_CONTENT.highlight}</span>
        </div>
      </PageHero>

      {/* Prominent Pure Vegetarian Statement Band */}
      <section className="bg-[#f4ece0] border-b border-[#ddd0bc] py-8">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3 text-[#2c5e3b]">
            <Leaf className="w-6 h-6 shrink-0" aria-hidden="true" />
            <p className="font-display text-2xl sm:text-3xl font-semibold tracking-wide">
              {RESTAURANT_CONTENT.highlight}
            </p>
          </div>
          <p className="text-sm text-[#614b3e]">
            In-House Pure Vegetarian Kitchen · Indoor &amp; Open-Air Rooftop Dining
          </p>
        </div>
      </section>

      {/* B. Restaurant Introduction & Food Varieties (No menu list or prices!) */}
      <section className="py-16 sm:py-24 bg-[#fbf7f0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#856527] mb-3">
              Culinary Hospitality
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#3e2418] leading-[1.12]">
              A Calm Pure Vegetarian Dining Experience
            </h2>
            <p className="mt-5 text-base text-[#614b3e] leading-relaxed">
              {RESTAURANT_CONTENT.intro}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RESTAURANT_CONTENT.cuisineVarieties.map((item, idx) => (
              <div
                key={item.title}
                className="bg-white border border-[#ddd0bc] p-6"
              >
                <p className="text-xs text-[#856527] tabular-nums mb-2">
                  {String(idx + 1).padStart(2, '0')}
                </p>
                <h3 className="font-display text-2xl font-medium text-[#3e2418]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#614b3e] leading-relaxed">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* C. Rooftop Dining */}
      <section className="py-16 sm:py-24 bg-[#2a170e] text-[#fbf7f0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6">
              <PhotoFrame
                imageKey="rooftopTerrace"
                aspectClass="aspect-[4/3] lg:h-full lg:min-h-[380px]"
                className="border border-[#a7823a]/30"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs uppercase tracking-[0.2em] text-[#c9a760] mb-3">
                Adjacent Terrace
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.12]">
                {RESTAURANT_CONTENT.rooftopHeading}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#d9ccb8] leading-relaxed">
                {RESTAURANT_CONTENT.rooftopDescription}
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {RESTAURANT_CONTENT.rooftopHighlights.map((highlight) => (
                  <div
                    key={highlight.title}
                    className="border-t border-[#a7823a]/35 pt-4"
                  >
                    <h3 className="font-display text-xl font-medium text-[#fbf7f0]">
                      {highlight.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#d9ccb8] leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. Restaurant Gallery */}
      <section className="py-16 sm:py-24 bg-[#f4ece0] border-t border-[#ddd0bc]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs uppercase tracking-[0.2em] text-[#856527] mb-2">
              Dining Spaces
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#3e2418]">
              Restaurant &amp; Rooftop Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <PhotoFrame
                imageKey="restaurant"
                aspectClass="aspect-[4/3]"
                placeholderTitle="Flame Onn Interior"
              />
              <p className="mt-2.5 text-xs text-[#614b3e]">
                In-House Pure Vegetarian Dining Room
              </p>
            </div>
            <div>
              <PhotoFrame
                imageKey="restaurantSeating"
                aspectClass="aspect-[4/3]"
                placeholderTitle="Dining Seating Area"
              />
              <p className="mt-2.5 text-xs text-[#614b3e]">
                Comfortable Indoor Seating Area
              </p>
            </div>
            <div>
              <PhotoFrame
                imageKey="rooftopTerrace"
                aspectClass="aspect-[4/3]"
              />
              <p className="mt-2.5 text-xs text-[#614b3e]">
                Adjacent Open-Air Rooftop Terrace
              </p>
            </div>
          </div>

          {/* E. Action Buttons */}
          <div className="mt-14 pt-10 border-t border-[#ddd0bc] flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#3e2418]">
                Plan Your Stay &amp; Dining at {HOTEL_INFO.name}
              </h3>
              <p className="mt-1 text-sm text-[#614b3e]">
                Have questions about dining or room availability? Get in touch with our team.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium border border-[#3e2418] text-[#3e2418] hover:bg-[#3e2418] hover:text-[#fbf7f0] transition-colors"
              >
                Contact Us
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
        </div>
      </section>
    </div>
  );
}
