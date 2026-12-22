import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HOTEL_INFO, ABOUT_CONTENT, BOOK_PAGE_PATH } from '../config/hotelConfig';
import { PageHero } from '../components/PageHero';
import { PhotoFrame } from '../components/PhotoFrame';
import { usePageMeta } from '../hooks/usePageMeta';

export function AboutPage() {
  usePageMeta({
    title: 'About Us – Hotel Radoli House, Jaipur',
    description:
      'Discover the 52-year heritage of Hotel Radoli House in Jaipur, historically known as the Royal Residence of Late Dr. Sardar Singh Ji of Thikana Radoli.',
  });

  return (
    <div className="fade-in-view">
      <PageHero
        kicker={`${HOTEL_INFO.heritageAgeLabel} · ${HOTEL_INFO.locationShort}`}
        title="About Hotel Radoli House"
        subtitle={ABOUT_CONTENT.identityLine}
        imageKey="hotelExterior"
      />

      {/* Heritage Identity Feature */}
      <section className="py-16 sm:py-24 bg-[#fbf7f0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs uppercase tracking-[0.2em] text-[#856527] mb-3">
                Historical Identity
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#3e2418] leading-[1.12]">
                {ABOUT_CONTENT.leadHeading}
              </h2>
              <div className="w-16 h-px bg-[#a7823a] my-6" aria-hidden="true" />
              <blockquote className="font-display text-2xl sm:text-[26px] italic text-[#3e2418] leading-snug py-4 border-y border-[#ddd0bc]">
                &ldquo;{ABOUT_CONTENT.identityLine}&rdquo;
              </blockquote>
              <p className="mt-6 text-base text-[#614b3e] leading-relaxed">
                {ABOUT_CONTENT.introPlaceholder}
              </p>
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

      {/* Heritage & History — Editable Section */}
      <section className="py-16 sm:py-24 bg-[#f4ece0] border-y border-[#ddd0bc]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs uppercase tracking-[0.2em] text-[#856527] mb-3">
              Chapter 01
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#3e2418]">
              {ABOUT_CONTENT.heritageHeading}
            </h2>
            <div className="mt-6 space-y-5 text-base text-[#614b3e] leading-relaxed">
              {ABOUT_CONTENT.heritageParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          {/* Hotel Photography Grid */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <PhotoFrame
                imageKey="hotelExterior"
                aspectClass="aspect-[4/3]"
                showPreviewLabel
              />
              <p className="mt-2.5 text-xs text-[#614b3e]">Hotel Exterior</p>
            </div>
            <div>
              <PhotoFrame
                imageKey="corridorHeritage"
                aspectClass="aspect-[4/3]"
                placeholderTitle="Heritage Verandah"
              />
              <p className="mt-2.5 text-xs text-[#614b3e]">Heritage Corridor &amp; Verandah</p>
            </div>
            <div>
              <PhotoFrame
                imageKey="courtyardEntrance"
                aspectClass="aspect-[4/3]"
                placeholderTitle="Courtyard & Reception"
              />
              <p className="mt-2.5 text-xs text-[#614b3e]">Courtyard &amp; Reception Area</p>
            </div>
          </div>
        </div>
      </section>

      {/* Hospitality & Guest Experience — Editable Section */}
      <section className="py-16 sm:py-24 bg-[#fbf7f0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5">
              <PhotoFrame
                imageKey="swimmingPool"
                aspectClass="aspect-[4/3] lg:h-full lg:min-h-[340px]"
                showPreviewLabel
              />
            </div>
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs uppercase tracking-[0.2em] text-[#856527] mb-3">
                Chapter 02
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#3e2418]">
                {ABOUT_CONTENT.hospitalityHeading}
              </h2>
              <div className="mt-5 space-y-4 text-base text-[#614b3e] leading-relaxed">
                {ABOUT_CONTENT.hospitalityParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-[#e3d7c5] flex flex-wrap items-center gap-4">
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
          </div>
        </div>
      </section>
    </div>
  );
}
