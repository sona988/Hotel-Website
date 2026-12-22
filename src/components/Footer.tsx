import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import {
  HOTEL_INFO,
  NAV_LINKS,
  BOOK_PAGE_PATH,
  isPlaceholderValue,
} from '../config/hotelConfig';
import { WhatsAppActionButton } from './WhatsAppActionButton';

export function Footer() {
  const year = new Date().getFullYear();
  const hasPhone = !isPlaceholderValue(HOTEL_INFO.contact.phone);
  const hasEmail = !isPlaceholderValue(HOTEL_INFO.contact.email);

  return (
    <footer className="bg-[#2a170e] text-[#efe7da] border-t border-[#a7823a]/35">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Column 1: Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="font-display text-3xl font-semibold text-[#fbf7f0] tracking-tight inline-block"
            >
              {HOTEL_INFO.name}
            </Link>
            <p className="text-sm text-[#d9ccb8] leading-relaxed max-w-sm">
              {HOTEL_INFO.locationShort}. A {HOTEL_INFO.heritageAgeLabel.toLowerCase()} heritage
              residence celebrating comfort, warmth, and traditional Rajasthani hospitality.
            </p>
            <p className="text-xs text-[#c9a760] tracking-wide">
              Check-in: <span className="tabular-nums">{HOTEL_INFO.checkInTime}</span>
              <span className="mx-2 text-[#a7823a]/60">·</span>
              Check-out: <span className="tabular-nums">{HOTEL_INFO.checkOutTime}</span>
            </p>
          </div>

          {/* Column 2: Quick Navigation (all 9 pages) */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-xl font-medium text-[#fbf7f0]">
              Quick Links
            </h2>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#d9ccb8] hover:text-[#c9a760] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to={BOOK_PAGE_PATH}
                  className="text-[#c9a760] hover:text-[#fbf7f0] transition-colors font-medium"
                >
                  Book Your Stay
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Editable Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-xl font-medium text-[#fbf7f0]">
              Contact Details
            </h2>
            <ul className="space-y-3 text-sm text-[#d9ccb8]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#c9a760] shrink-0 mt-0.5" />
                <span>{HOTEL_INFO.contact.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#c9a760] shrink-0 mt-0.5" />
                {hasPhone ? (
                  <a
                    href={`tel:${HOTEL_INFO.contact.phone}`}
                    className="hover:text-[#fbf7f0] transition-colors"
                  >
                    {HOTEL_INFO.contact.phone}
                  </a>
                ) : (
                  <span>{HOTEL_INFO.contact.phone}</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#c9a760] shrink-0 mt-0.5" />
                {hasEmail ? (
                  <a
                    href={`mailto:${HOTEL_INFO.contact.email}`}
                    className="hover:text-[#fbf7f0] transition-colors break-all"
                  >
                    {HOTEL_INFO.contact.email}
                  </a>
                ) : (
                  <span>{HOTEL_INFO.contact.email}</span>
                )}
              </li>
            </ul>
          </div>

          {/* Column 4: Primary WhatsApp Booking */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-xl font-medium text-[#fbf7f0]">
              Reservations
            </h2>
            <p className="text-sm text-[#d9ccb8] leading-relaxed">
              Booking enquiries are accepted directly through WhatsApp.
            </p>
            <WhatsAppActionButton
              label="WhatsApp Booking"
              variant="gold"
              className="w-full"
            />
          </div>
        </div>

        {/* Bottom Copyright Bar — No external social media links per brief */}
        <div className="mt-12 pt-6 border-t border-[#a7823a]/25 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#c7b9a4]">
          <p>
            &copy; {year} {HOTEL_INFO.name}, {HOTEL_INFO.locationShort}. All rights reserved.
          </p>
          <p>
            {HOTEL_INFO.restaurantName} · {HOTEL_INFO.restaurantHighlight}
          </p>
        </div>
      </div>
    </footer>
  );
}
