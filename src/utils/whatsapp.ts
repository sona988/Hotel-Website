import { WHATSAPP_BOOKING_URL, isPlaceholderValue } from '../config/hotelConfig';

export interface BookingEnquiryPayload {
  guestName: string;
  mobileNumber: string;
  checkInDate: string;
  checkOutDate: string;
  adults: string;
  children: string;
  roomCategory: string;
}

export function isWhatsAppConfigured(): boolean {
  return !isPlaceholderValue(WHATSAPP_BOOKING_URL);
}

export function formatBookingWhatsAppMessage(payload: BookingEnquiryPayload): string {
  return [
    'Hello Hotel Radoli House, Jaipur,',
    'I would like to send a booking enquiry:',
    '',
    `Guest Name: ${payload.guestName.trim()}`,
    `Mobile Number: ${payload.mobileNumber.trim()}`,
    `Check-in Date: ${payload.checkInDate} (Check-in time: 12:00 PM)`,
    `Check-out Date: ${payload.checkOutDate} (Check-out time: 11:00 AM)`,
    `Adults: ${payload.adults}`,
    `Children: ${payload.children}`,
    `Preferred Room Category: ${payload.roomCategory}`,
    '',
    'Please share availability and confirmation details. Thank you.',
  ].join('\n');
}

export function formatGeneralWhatsAppMessage(subject?: string): string {
  if (subject) {
    return `Hello Hotel Radoli House, Jaipur, I have an enquiry regarding: ${subject}`;
  }
  return 'Hello Hotel Radoli House, Jaipur, I would like to enquire about a stay.';
}

/**
 * Safely appends a URL-encoded `text` parameter to the centralized WhatsApp URL
 * (supports wa.me, api.whatsapp.com/send, and generic WhatsApp links).
 */
export function buildWhatsAppEnquiryUrl(message: string): string | null {
  if (!isWhatsAppConfigured()) {
    return null;
  }

  const base = WHATSAPP_BOOKING_URL.trim();
  const encoded = encodeURIComponent(message);

  try {
    const parsed = new URL(base);
    // Remove any existing text param so we append a single cleanly encoded %20 parameter
    parsed.searchParams.delete('text');
    const remainingQuery = parsed.searchParams.toString();
    const baseWithoutText = `${parsed.origin}${parsed.pathname}${
      remainingQuery ? `?${remainingQuery}` : ''
    }`;
    const separator = remainingQuery ? '&' : '?';
    return `${baseWithoutText}${separator}text=${encoded}`;
  } catch {
    const separator = base.includes('?') ? '&' : '?';
    return `${base}${separator}text=${encoded}`;
  }
}
