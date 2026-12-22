import { useState, type FormEvent } from 'react';
import { MapPin, Phone, Mail, ExternalLink, CheckCircle2 } from 'lucide-react';
import { HOTEL_INFO, isPlaceholderValue } from '../config/hotelConfig';
import { PageHero } from '../components/PageHero';
import { WhatsAppActionButton } from '../components/WhatsAppActionButton';
import { usePageMeta } from '../hooks/usePageMeta';

interface ContactFormState {
  guestName: string;
  mobileNumber: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: ContactFormState = {
  guestName: '',
  mobileNumber: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactPage() {
  usePageMeta({
    title: 'Contact Us – Hotel Radoli House, Jaipur',
    description:
      'Get in touch with Hotel Radoli House in Jaipur, Rajasthan for stay enquiries, restaurant queries, and directions.',
  });

  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const hasPhone = !isPlaceholderValue(HOTEL_INFO.contact.phone);
  const hasEmail = !isPlaceholderValue(HOTEL_INFO.contact.email);
  const hasMapsUrl = !isPlaceholderValue(HOTEL_INFO.contact.googleMapsUrl);

  const validate = (): boolean => {
    const next: Partial<Record<keyof ContactFormState, string>> = {};
    if (!form.guestName.trim()) {
      next.guestName = 'Please enter your name.';
    }
    if (!form.mobileNumber.trim() || form.mobileNumber.replace(/\D/g, '').length < 8) {
      next.mobileNumber = 'Please enter a valid mobile number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) {
      next.subject = 'Please add a subject for your enquiry.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <div className="fade-in-view">
      <PageHero
        kicker="Get In Touch"
        title="Contact Us"
        subtitle="Reach Hotel Radoli House, Jaipur for stay enquiries, Flame Onn Restaurant questions, or directions."
      />

      <section className="py-16 sm:py-24 bg-[#fbf7f0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Editable Contact Details & Quick Actions */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-[#ddd0bc] p-7">
              <p className="text-xs uppercase tracking-[0.2em] text-[#856527] mb-2">
                Hotel Details
              </p>
              <h2 className="font-display text-3xl font-medium text-[#3e2418]">
                {HOTEL_INFO.name}, {HOTEL_INFO.city}
              </h2>

              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#856527] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#856527]">Address</dt>
                    <dd className="text-[#3e2418] mt-1 leading-relaxed">
                      {HOTEL_INFO.contact.address}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#856527] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#856527]">Phone</dt>
                    <dd className="text-[#3e2418] mt-1">{HOTEL_INFO.contact.phone}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#856527] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#856527]">Email</dt>
                    <dd className="text-[#3e2418] mt-1 break-all">
                      {HOTEL_INFO.contact.email}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-8 pt-6 border-t border-[#e8dece] flex flex-col gap-3">
                {hasPhone ? (
                  <a
                    href={`tel:${HOTEL_INFO.contact.phone}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium border border-[#3e2418] text-[#3e2418] hover:bg-[#3e2418] hover:text-[#fbf7f0] transition-colors"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call Hotel</span>
                  </a>
                ) : (
                  <p className="text-xs text-[#614b3e] bg-[#f4ece0] border border-[#ddd0bc] px-4 py-2.5">
                    Phone call button activates once a confirmed phone number is entered in{' '}
                    <code className="font-mono text-[#3e2418]">src/config/hotelConfig.ts</code>.
                  </p>
                )}

                {hasEmail ? (
                  <a
                    href={`mailto:${HOTEL_INFO.contact.email}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium border border-[#3e2418] text-[#3e2418] hover:bg-[#3e2418] hover:text-[#fbf7f0] transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Email Hotel</span>
                  </a>
                ) : (
                  <p className="text-xs text-[#614b3e] bg-[#f4ece0] border border-[#ddd0bc] px-4 py-2.5">
                    Email button activates once a confirmed email address is entered in{' '}
                    <code className="font-mono text-[#3e2418]">src/config/hotelConfig.ts</code>.
                  </p>
                )}

                <WhatsAppActionButton
                  label="Contact on WhatsApp"
                  variant="primary"
                  className="w-full py-3"
                />
              </div>
            </div>

            {/* Google Maps Location Card */}
            <div className="bg-[#f4ece0] border border-[#ddd0bc] p-7">
              <p className="text-xs uppercase tracking-[0.2em] text-[#856527] mb-2">
                Location
              </p>
              <h3 className="font-display text-2xl font-medium text-[#3e2418]">
                Google Maps Location
              </h3>
              <p className="mt-2 text-sm text-[#614b3e] leading-relaxed">
                {hasMapsUrl
                  ? 'Open the verified Hotel Radoli House pin in Google Maps for turn-by-turn directions.'
                  : HOTEL_INFO.contact.googleMapsUrl}
              </p>
              {hasMapsUrl ? (
                <a
                  href={HOTEL_INFO.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#3e2418] text-[#fbf7f0] hover:bg-[#2a170e] transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : (
                <p className="mt-4 text-xs text-[#614b3e]">
                  Replace <code className="font-mono text-[#3e2418]">googleMapsUrl</code> in{' '}
                  <code className="font-mono text-[#3e2418]">src/config/hotelConfig.ts</code>{' '}
                  with your verified Google Maps link.
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Contact Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#ddd0bc] p-7 sm:p-10">
              <p className="text-xs uppercase tracking-[0.2em] text-[#856527] mb-2">
                Send a Message
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#3e2418]">
                Contact Enquiry Form
              </h2>
              <p className="mt-2 text-sm text-[#614b3e] leading-relaxed">
                For fastest room availability checks, you may also send your details directly
                through our WhatsApp booking enquiry page.
              </p>

              {submitted ? (
                <div className="mt-8 bg-[#f4ece0] border border-[#2c5e3b]/35 p-6 sm:p-8">
                  <div className="flex items-start gap-3 text-[#2c5e3b]">
                    <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-2xl font-medium text-[#3e2418]">
                        Thank You for Your Enquiry
                      </h3>
                      <p className="mt-2 text-sm text-[#614b3e] leading-relaxed">
                        Your message has been validated and prepared for{' '}
                        <strong className="text-[#3e2418]">{form.guestName}</strong>. Note:
                        Because no email backend is connected yet, please send your enquiry
                        via WhatsApp as well so the hotel receives it right away.
                      </p>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <WhatsAppActionButton
                          label="Forward on WhatsApp"
                          message={`Hello Hotel Radoli House, Jaipur,\nContact Enquiry from ${form.guestName} (${form.mobileNumber}, ${form.email})\nSubject: ${form.subject}\nMessage: ${form.message}`}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setForm(INITIAL_FORM);
                            setErrors({});
                            setSubmitted(false);
                          }}
                          className="px-5 py-2.5 text-sm font-medium border border-[#3e2418] text-[#3e2418] hover:bg-[#3e2418] hover:text-[#fbf7f0] transition-colors"
                        >
                          Send Another Message
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium uppercase tracking-wider text-[#3e2418] mb-2"
                      >
                        Guest Name <span className="text-[#856527]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.guestName}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, guestName: e.target.value }))
                        }
                        placeholder="Enter your full name"
                        className="w-full px-4 py-3 text-sm bg-[#fbf7f0] border border-[#ddd0bc] text-[#261811] focus:border-[#a7823a] focus:outline-none"
                      />
                      {errors.guestName && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.guestName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-mobile"
                        className="block text-xs font-medium uppercase tracking-wider text-[#3e2418] mb-2"
                      >
                        Mobile Number <span className="text-[#856527]">*</span>
                      </label>
                      <input
                        id="contact-mobile"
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
                        htmlFor="contact-email"
                        className="block text-xs font-medium uppercase tracking-wider text-[#3e2418] mb-2"
                      >
                        Email Address <span className="text-[#856527]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 text-sm bg-[#fbf7f0] border border-[#ddd0bc] text-[#261811] focus:border-[#a7823a] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-medium uppercase tracking-wider text-[#3e2418] mb-2"
                      >
                        Subject <span className="text-[#856527]">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        required
                        value={form.subject}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, subject: e.target.value }))
                        }
                        placeholder="Room enquiry, restaurant, etc."
                        className="w-full px-4 py-3 text-sm bg-[#fbf7f0] border border-[#ddd0bc] text-[#261811] focus:border-[#a7823a] focus:outline-none"
                      />
                      {errors.subject && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.subject}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium uppercase tracking-wider text-[#3e2418] mb-2"
                    >
                      Message <span className="text-[#856527]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="Write your question or enquiry here..."
                      className="w-full px-4 py-3 text-sm bg-[#fbf7f0] border border-[#ddd0bc] text-[#261811] focus:border-[#a7823a] focus:outline-none resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-medium bg-[#3e2418] text-[#fbf7f0] hover:bg-[#2a170e] transition-colors"
                  >
                    Submit Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
