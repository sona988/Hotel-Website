import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, X, AlertCircle } from 'lucide-react';
import {
  buildWhatsAppEnquiryUrl,
  formatGeneralWhatsAppMessage,
} from '../utils/whatsapp';
import { BOOK_PAGE_PATH } from '../config/hotelConfig';

interface WhatsAppActionButtonProps {
  label?: string;
  message?: string;
  variant?: 'primary' | 'gold' | 'outline';
  className?: string;
}

/**
 * Centralized WhatsApp trigger tied to WHATSAPP_BOOKING_URL.
 * Safely displays a configuration notice if the placeholder URL has not been replaced yet.
 */
export function WhatsAppActionButton({
  label = 'Book Your Stay on WhatsApp',
  message,
  variant = 'primary',
  className = '',
}: WhatsAppActionButtonProps) {
  const [showSetupNotice, setShowSetupNotice] = useState(false);

  const finalMessage = message ?? formatGeneralWhatsAppMessage();
  const whatsappUrl = buildWhatsAppEnquiryUrl(finalMessage);

  const styles = {
    primary:
      'bg-[#3e2418] text-[#fbf7f0] border border-[#3e2418] hover:bg-[#2a170e]',
    gold: 'bg-[#a7823a] text-[#fbf7f0] border border-[#a7823a] hover:bg-[#856527]',
    outline:
      'bg-transparent text-[#3e2418] border border-[#3e2418] hover:bg-[#3e2418] hover:text-[#fbf7f0]',
  }[variant];

  const baseClass = `inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium transition-colors duration-200 whitespace-nowrap ${styles} ${className}`;

  if (whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClass}
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowSetupNotice(true)}
        className={baseClass}
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </button>

      {showSetupNotice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1c0f09]/65 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wa-config-notice-title"
          onClick={() => setShowSetupNotice(false)}
        >
          <div
            className="bg-[#fbf7f0] border border-[#ddd0bc] max-w-md w-full p-6 sm:p-7 text-[#261811] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5 text-[#856527]">
                <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h3
                  id="wa-config-notice-title"
                  className="font-display text-2xl font-medium text-[#3e2418]"
                >
                  WhatsApp Link Not Configured
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowSetupNotice(false)}
                aria-label="Close notice"
                className="p-1 text-[#614b3e] hover:text-[#3e2418]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="mt-4 text-sm text-[#614b3e] leading-relaxed">
              The website administrator has not added the official WhatsApp booking
              link yet. To enable direct WhatsApp enquiries across the entire website,
              update <code className="font-mono text-[#3e2418] bg-[#efe7da] px-1.5 py-0.5 text-xs">WHATSAPP_BOOKING_URL</code> inside{' '}
              <code className="font-mono text-[#3e2418] bg-[#efe7da] px-1.5 py-0.5 text-xs">src/config/hotelConfig.ts</code>.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to={BOOK_PAGE_PATH}
                onClick={() => setShowSetupNotice(false)}
                className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium bg-[#3e2418] text-[#fbf7f0] hover:bg-[#2a170e] transition-colors"
              >
                Open Booking Enquiry Form
              </Link>
              <button
                type="button"
                onClick={() => setShowSetupNotice(false)}
                className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium border border-[#ddd0bc] text-[#3e2418] hover:bg-[#efe7da] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
