import { useState, useEffect, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MessageCircle, AlertCircle, Copy, Check, Clock } from 'lucide-react';
import {
  HOTEL_INFO,
  ROOM_CATEGORIES,
  WHATSAPP_BOOKING_URL,
} from '../config/hotelConfig';
import {
  formatBookingWhatsAppMessage,
  buildWhatsAppEnquiryUrl,
  isWhatsAppConfigured,
  type BookingEnquiryPayload,
} from '../utils/whatsapp';
import { PageHero } from '../components/PageHero';
import { usePageMeta } from '../hooks/usePageMeta';

const VALID_ROOM_NAMES = ROOM_CATEGORIES.map((r) => r.name);

export function BookYourStayPage() {
  usePageMeta({
    title: 'Book Your Stay – WhatsApp Enquiry | Hotel Radoli House, Jaipur',
    description:
      'Send a booking enquiry to Hotel Radoli House, Jaipur directly via WhatsApp. Check-in 12:00 PM, Check-out 11:00 AM.',
  });

  const [searchParams] = useSearchParams();
  const requestedRoom = searchParams.get('room') ?? '';
  const initialRoom = VALID_ROOM_NAMES.includes(requestedRoom)
    ? requestedRoom
    : VALID_ROOM_NAMES[0];

  const [form, setForm] = useState<BookingEnquiryPayload>({
    guestName: '',
    mobileNumber: '',
    checkInDate: '',
    checkOutDate: '',
    adults: '2',
    children: '0',
    roomCategory: initialRoom,
  });

  useEffect(() => {
    if (requestedRoom && VALID_ROOM_NAMES.includes(requestedRoom)) {
      setForm((prev) => ({ ...prev, roomCategory: requestedRoom }));
    }
  }, [requestedRoom]);

  const [errors, setErrors] = useState<
    Partial<Record<keyof BookingEnquiryPayload, string>>
  >({});
  const [adminWarningVisible, setAdminWarningVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  const configured = isWhatsAppConfigured();
  const preparedMessage = formatBookingWhatsAppMessage(form);

  const validate = (): boolean => {
    const next: Partial<Record<keyof BookingEnquiryPayload, string>> = {};
    if (!form.guestName.trim()) {
      next.guestName = 'Please enter the guest name.';
    }
    if (!form.mobileNumber.trim() || form.mobileNumber.replace(/\D/g, '').length < 8) {
      next.mobileNumber = 'Please enter a valid mobile number.';
    }
    if (!form.checkInDate) {
      next.checkInDate = 'Please select a check-in date.';
    }
    if (!form.checkOutDate) {
      next.checkOutDate = 'Please select a check-out date.';
    } else if (form.checkInDate && form.checkOutDate <= form.checkInDate) {
      next.checkOutDate = 'Check-out date must be after check-in date.';
    }
    const adultsNum = Number(form.adults);
    if (!Number.isFinite(adultsNum) || adultsNum < 1) {
      next.adults = 'At least 1 adult is required.';
    }
    const childrenNum = Number(form.children);
    if (!Number.isFinite(childrenNum) || childrenNum < 0) {
      next.children = 'Please enter 0 or more children.';
    }
    if (!form.roomCategory) {
      next.roomCategory = 'Please select a preferred room category.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setAdminWarningVisible(false);
    setReadyUrl(null);

    if (!validate()) return;

    const url = buildWhatsAppEnquiryUrl(preparedMessage);
    if (!url) {
      setAdminWarningVisible(true);
      return;
    }

    setReadyUrl(url);
    // Open via user gesture in a safe new tab link without using popup-blocked alerts
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="fade-in-view">
      <PageHero
        kicker="WhatsApp Booking Enquiries Only"
        title="Book Your Stay"
        subtitle="Submit your preferred dates and room category below to send a booking enquiry directly to Hotel Radoli House on WhatsApp. No online payment is collected on this website."
      />

      <section className="py-16 sm:py-24 bg-[#fbf7f0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Booking Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#ddd0bc] p-7 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-7 border-b border-[#e8dece]">
                <div>
                  <h2 className="font-display text-3xl font-medium text-[#3e2418]">
                    Booking Enquiry Form
                  </h2>
                </div>
                <div className="flex items-center gap-4 text-xs text-[#614b3e] tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#856527]" aria-hidden="true" />
                    Check-in: <strong className="text-[#3e2418]">{HOTEL_INFO.checkInTime}</strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Check-out: <strong className="text-[#3e2418]">{HOTEL_INFO.checkOutTime}</strong>
                  </span>
                </div>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="book-name"
                      className="block text-xs font-medium uppercase tracking-wider text-[#3e2418] mb-2"
                    >
                      Guest Name <span className="text-[#856527]">*</span>
                    </label>
                    <input
                      id="book-name"
                      type="text"
                      required
                      value={form.guestName}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, guestName: e.target.value }))
                      }
                      placeholder="Full name"
                      className="w-full px-4 py-3 text-sm bg-[#fbf7f0] border border-[#ddd0bc] text-[#261811] focus:border-[#a7823a] focus:outline-none"
                    />
                    {errors.guestName && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.guestName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="book-mobile"
                      className="block text-xs font-medium uppercase tracking-wider text-[#3e2418] mb-2"
                    >
                      Mobile Number <span className="text-[#856527]">*</span>
                    </label>
                    <input
                      id="book-mobile"
                      type="tel"
                      required
                      value={form.mobileNumber}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, mobileNumber: e.target.value }))
                      }
                      placeholder="e.g., +91 98XXX XXXXX"
                      className="w-full px-4 py-3 text-sm bg-[#fbf7f0] border border-[#ddd0bc] text-[#261811] focus:border-[#a7823a] focus:outline-none"
                    />
                    {errors.mobileNumber && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.mobileNumber}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="book-checkin"
                      className="block text-xs font-medium uppercase tracking-wider text-[#3e2418] mb-2"
                    >
                      Check-in Date <span className="text-[#856527]">*</span>
                    </label>
                    <input
                      id="book-checkin"
                      type="date"
                      required
                      value={form.checkInDate}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, checkInDate: e.target.value }))
                      }
                      className="w-full px-4 py-3 text-sm bg-[#fbf7f0] border border-[#ddd0bc] text-[#261811] focus:border-[#a7823a] focus:outline-none tabular-nums"
                    />
                    {errors.checkInDate && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.checkInDate}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="book-checkout"
                      className="block text-xs font-medium uppercase tracking-wider text-[#3e2418] mb-2"
                    >
                      Check-out Date <span className="text-[#856527]">*</span>
                    </label>
                    <input
                      id="book-checkout"
                      type="date"
                      required
                      min={form.checkInDate || undefined}
                      value={form.checkOutDate}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, checkOutDate: e.target.value }))
                      }
                      className="w-full px-4 py-3 text-sm bg-[#fbf7f0] border border-[#ddd0bc] text-[#261811] focus:border-[#a7823a] focus:outline-none tabular-nums"
                    />
                    {errors.checkOutDate && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.checkOutDate}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="book-adults"
                      className="block text-xs font-medium uppercase tracking-wider text-[#3e2418] mb-2"
                    >
                      Number of Adults <span className="text-[#856527]">*</span>
                    </label>
                    <input
                      id="book-adults"
                      type="number"
                      min={1}
                      step={1}
                      required
                      value={form.adults}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, adults: e.target.value }))
                      }
                      className="w-full px-4 py-3 text-sm bg-[#fbf7f0] border border-[#ddd0bc] text-[#261811] focus:border-[#a7823a] focus:outline-none tabular-nums"
                    />
                    {errors.adults && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.adults}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="book-children"
                      className="block text-xs font-medium uppercase tracking-wider text-[#3e2418] mb-2"
                    >
                      Number of Children <span className="text-[#856527]">*</span>
                    </label>
                    <input
                      id="book-children"
                      type="number"
                      min={0}
                      step={1}
                      required
                      value={form.children}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, children: e.target.value }))
                      }
                      className="w-full px-4 py-3 text-sm bg-[#fbf7f0] border border-[#ddd0bc] text-[#261811] focus:border-[#a7823a] focus:outline-none tabular-nums"
                    />
                    {errors.children && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.children}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="book-room"
                    className="block text-xs font-medium uppercase tracking-wider text-[#3e2418] mb-2"
                  >
                    Preferred Room Category <span className="text-[#856527]">*</span>
                  </label>
                  <select
                    id="book-room"
                    required
                    value={form.roomCategory}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, roomCategory: e.target.value }))
                    }
                    className="w-full px-4 py-3 text-sm bg-[#fbf7f0] border border-[#ddd0bc] text-[#261811] focus:border-[#a7823a] focus:outline-none"
                  >
                    {ROOM_CATEGORIES.map((room) => (
                      <option key={room.id} value={room.name}>
                        {room.name}
                      </option>
                    ))}
                  </select>
                  {errors.roomCategory && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.roomCategory}</p>
                  )}
                </div>

                {/* Required Disclaimer */}
                <div className="bg-[#f4ece0] border border-[#ddd0bc] p-4 text-sm text-[#3e2418] leading-relaxed">
                  {HOTEL_INFO.bookingDisclaimer}
                </div>

                {/* Administrator warning when WHATSAPP_BOOKING_URL is still a placeholder */}
                {adminWarningVisible && (
                  <div
                    role="alert"
                    className="bg-amber-50 border border-amber-300 p-4 flex items-start gap-3 text-sm text-amber-950"
                  >
                    <AlertCircle className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1.5">
                      <p className="font-semibold">
                        Administrator Action Required: Add WhatsApp Booking Link
                      </p>
                      <p className="text-xs leading-relaxed">
                        <code className="font-mono bg-amber-100 px-1 py-0.5">
                          WHATSAPP_BOOKING_URL
                        </code>{' '}
                        is currently set to{' '}
                        <code className="font-mono bg-amber-100 px-1 py-0.5">
                          &quot;{WHATSAPP_BOOKING_URL}&quot;
                        </code>
                        . Please update it in{' '}
                        <code className="font-mono bg-amber-100 px-1 py-0.5">
                          src/config/hotelConfig.ts
                        </code>{' '}
                        so guests can launch WhatsApp directly. Your enquiry message is ready
                        to copy in the preview panel.
                      </p>
                    </div>
                  </div>
                )}

                {readyUrl && (
                  <div className="bg-[#eef6f0] border border-[#2c5e3b]/35 p-4 text-sm text-[#261811]">
                    <p>
                      WhatsApp enquiry prepared. If WhatsApp did not open automatically,{' '}
                      <a
                        href={readyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-medium text-[#2c5e3b]"
                      >
                        click here to open WhatsApp
                      </a>
                      .
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-sm font-medium bg-[#3e2418] text-[#fbf7f0] hover:bg-[#2a170e] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Send Booking Enquiry on WhatsApp</span>
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Live WhatsApp Message Preview & Stay Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#f4ece0] border border-[#ddd0bc] p-7">
              <div className="flex items-center justify-between gap-3 mb-4">
                <h3 className="font-display text-2xl font-medium text-[#3e2418]">
                  Prepared WhatsApp Message
                </h3>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white border border-[#ddd0bc] text-[#3e2418] hover:border-[#a7823a] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#2c5e3b]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#261811] bg-white border border-[#ddd0bc] p-4 leading-relaxed">
                {preparedMessage}
              </pre>
              {!configured && (
                <p className="mt-4 text-xs text-[#614b3e] leading-relaxed">
                  Status: Awaiting WhatsApp link configuration in{' '}
                  <code className="font-mono text-[#3e2418]">src/config/hotelConfig.ts</code>.
                </p>
              )}
            </div>

            <div className="bg-white border border-[#ddd0bc] p-7 space-y-3 text-sm text-[#614b3e]">
              <h3 className="font-display text-2xl font-medium text-[#3e2418]">
                Reservation Notes
              </h3>
              <p>
                <strong className="text-[#3e2418]">Check-in Time:</strong>{' '}
                <span className="tabular-nums">{HOTEL_INFO.checkInTime}</span>
              </p>
              <p>
                <strong className="text-[#3e2418]">Check-out Time:</strong>{' '}
                <span className="tabular-nums">{HOTEL_INFO.checkOutTime}</span>
              </p>
              <p>
                <strong className="text-[#3e2418]">Total Rooms:</strong>{' '}
                <span className="tabular-nums">{HOTEL_INFO.totalRooms}</span> across 5
                categories
              </p>
              <p className="pt-2 border-t border-[#e8dece] leading-relaxed">
                No online payment gateway, card, or UPI payment is used on this website.
                Availability and final booking confirmation are shared directly by Hotel
                Radoli House on WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
