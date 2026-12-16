import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  AGENCY_INFO,
  PROPERTY_TYPES,
  buildWhatsAppShareUrl,
} from '../data/realEstateData.js';
import { ResilientImage } from './ResilientImage.jsx';
import { WhatsAppIcon } from './WhatsAppIcon.jsx';

export function ConsultationModal({ isOpen, initialIntent, onClose }) {
  const [intent, setIntent] = useState(initialIntent);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [propertyType, setPropertyType] = useState('DTCP Approved Plots');
  const [preferredDate, setPreferredDate] = useState('');
  const [bookingMode, setBookingMode] = useState('Online Booking');
  const [visitMode, setVisitMode] = useState('Direct Visit');
  const [locationOrAddress, setLocationOrAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setIntent(initialIntent);
    setSubmitted(false);
    setError('');
  }, [initialIntent, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError('Please enter your name, mobile number, and email address.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid mobile number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappMessage = [
    `Hello ${AGENCY_INFO.brandFull},`,
    `Request Type: ${intent === 'valuation' ? 'Free Property Valuation' : 'Free Consultation'}`,
    `Name: ${name.trim()}`,
    `Mobile Number: ${phone.trim()}`,
    `Email: ${email.trim()}`,
    `Property Type: ${propertyType}`,
    preferredDate ? `Preferred Date: ${preferredDate}` : null,
    `Booking Mode: ${bookingMode}`,
    `Site Visit Option: ${visitMode}`,
    locationOrAddress.trim() ? `Location / Budget: ${locationOrAddress.trim()}` : null,
    notes.trim() ? `Notes: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappShareUrl = buildWhatsAppShareUrl(whatsappMessage);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#06152B]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 bg-[#0B2347] text-white">
          <div>
            <h2
              id="consultation-modal-title"
              className="font-display text-2xl font-extrabold text-white"
            >
              {intent === 'valuation'
                ? 'Request a Free Property Valuation'
                : 'Book a Free Consultation'}
            </h2>
            <p className="text-sm text-slate-200 mt-1">
              {intent === 'valuation'
                ? 'Receive a comparative market appraisal from NV Elite specialists.'
                : 'Speak one-on-one with our local real estate advisors.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-slate-200 hover:text-white hover:bg-white/10 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {/* Segmented intent switch */}
          {!submitted && (
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg mb-6">
              <button
                type="button"
                onClick={() => setIntent('consultation')}
                className={`flex-1 py-2 px-3 text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
                  intent === 'consultation'
                    ? 'bg-white text-[#0B2347] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B2347]'
                }`}
              >
                Book Consultation
              </button>
              <button
                type="button"
                onClick={() => setIntent('valuation')}
                className={`flex-1 py-2 px-3 text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
                  intent === 'valuation'
                    ? 'bg-white text-[#0B2347] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B2347]'
                }`}
              >
                Free Property Valuation
              </button>
            </div>
          )}

          {submitted ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 inline-flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#0B2347]">
                {intent === 'valuation'
                  ? 'Valuation Request Ready to Share'
                  : 'Consultation Request Ready to Share'}
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-[#0B2347]">{name}</strong>. Your{' '}
                <strong>{bookingMode}</strong> ({visitMode}) request for{' '}
                <strong>{propertyType}</strong> is ready. Send it directly to our
                WhatsApp desk ({AGENCY_INFO.phoneDisplay}) for instant confirmation.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={whatsappShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#169C46] hover:bg-[#12843b] rounded-lg transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Share Request on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 text-sm font-semibold text-[#0B2347] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div
                  role="alert"
                  className="p-3 text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ananya Sharma"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2347] focus:ring-1 focus:ring-[#0B2347]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="9363197869"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2347] focus:ring-1 focus:ring-[#0B2347]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2347] focus:ring-1 focus:ring-[#0B2347]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Property Type
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2347] focus:ring-1 focus:ring-[#0B2347]"
                  >
                    {PROPERTY_TYPES.map((pt) => (
                      <option key={pt} value={pt}>
                        {pt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2347] focus:ring-1 focus:ring-[#0B2347]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Booking Mode
                  </label>
                  <select
                    value={bookingMode}
                    onChange={(e) => setBookingMode(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2347] focus:ring-1 focus:ring-[#0B2347]"
                  >
                    <option value="Online Booking">Online Booking</option>
                    <option value="Direct Booking">Direct Booking</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Site Visit Option
                  </label>
                  <select
                    value={visitMode}
                    onChange={(e) => setVisitMode(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2347] focus:ring-1 focus:ring-[#0B2347]"
                  >
                    <option value="Direct Visit">Direct Visit</option>
                    <option value="Cab Visit">Cab Visit</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {intent === 'valuation'
                    ? 'Property Location & Approximate Area (sq. ft.)'
                    : 'Preferred Neighborhood / Budget Range'}
                </label>
                <input
                  type="text"
                  value={locationOrAddress}
                  onChange={(e) => setLocationOrAddress(e.target.value)}
                  placeholder={
                    intent === 'valuation'
                      ? 'e.g. Adyar, Chennai · 1,850 sq. ft.'
                      : 'e.g. Chengalpattu / OMR, ₹3.8 Lakhs – ₹10 Lakhs DTCP Plot'
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2347] focus:ring-1 focus:ring-[#0B2347]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Additional Notes
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us your preferred timeline or questions..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2347] focus:ring-1 focus:ring-[#0B2347]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={AGENCY_INFO.phoneHref}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#0B2347]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#A8761E]" />
                    <span>Direct Desk: {AGENCY_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={AGENCY_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#169C46] hover:text-[#12843b]"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 text-sm font-semibold text-white bg-[#0B2347] hover:bg-[#133362] rounded-lg transition-colors whitespace-nowrap"
                >
                  {intent === 'valuation'
                    ? 'Submit & Share to WhatsApp'
                    : 'Confirm & Share to WhatsApp'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function PropertyDetailModal({
  property,
  initialViewingMode = false,
  onClose,
}) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [galleryPaused, setGalleryPaused] = useState(false);
  const [viewingName, setViewingName] = useState('');
  const [viewingPhone, setViewingPhone] = useState('');
  const [viewingDate, setViewingDate] = useState('');
  const [bookingMode, setBookingMode] = useState('Online Booking');
  const [visitMode, setVisitMode] = useState('Direct Visit');
  const [viewingSubmitted, setViewingSubmitted] = useState(false);
  const [viewingError, setViewingError] = useState('');

  const galleryImages = property
    ? property.images && property.images.length > 0
      ? property.images.slice(0, 6)
      : [property.image]
    : [];

  useEffect(() => {
    setActiveImageIndex(0);
    setGalleryPaused(false);
    setViewingSubmitted(false);
    setViewingError('');
    setViewingName('');
    setViewingPhone('');
    setViewingDate('');
    setBookingMode('Online Booking');
    setVisitMode('Direct Visit');
  }, [property, initialViewingMode]);

  useEffect(() => {
    if (!property || galleryImages.length <= 1 || galleryPaused) return;
    const timer = window.setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % galleryImages.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [property, galleryImages.length, galleryPaused]);

  useEffect(() => {
    if (!property) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [property, onClose]);

  if (!property) return null;

  const handleViewingSubmit = (e) => {
    e.preventDefault();
    if (!viewingName.trim() || !viewingPhone.trim() || !viewingDate.trim()) {
      setViewingError(
        'Please enter your name, mobile number, and preferred date to schedule a viewing.'
      );
      return;
    }
    if (viewingPhone.replace(/\D/g, '').length < 8) {
      setViewingError('Please enter a valid mobile number.');
      return;
    }
    setViewingError('');
    setViewingSubmitted(true);
  };

  const viewingWhatsappMessage = [
    `Hello ${AGENCY_INFO.brandFull},`,
    `Request: Property Viewing`,
    `Site Name: ${property.siteName}`,
    `Property: ${property.title} (${property.priceFormatted})`,
    `Property Type: ${property.type}`,
    `Location: ${property.location}`,
    `DTCP Approved Year: ${property.dtcpApprovedYear} | No: ${property.dtcpNumber}`,
    `Survey Number: ${property.surveyNumber} | ${property.availablePlots}`,
    `Name: ${viewingName.trim()}`,
    `Mobile Number: ${viewingPhone.trim()}`,
    `Preferred Date: ${viewingDate}`,
    `Booking Mode: ${bookingMode}`,
    `Site Visit Option: ${visitMode}`,
  ].join('\n');

  const viewingWhatsappUrl = buildWhatsAppShareUrl(viewingWhatsappMessage);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#06152B]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-detail-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close property details"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-lg bg-[#06152B]/80 text-white hover:bg-[#0B2347] inline-flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Main Photo + Auto-Sliding Gallery Track */}
        <div
          onMouseEnter={() => setGalleryPaused(true)}
          onMouseLeave={() => setGalleryPaused(false)}
          className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100"
        >
          <div
            className="flex w-full h-full transition-transform duration-700 ease-in-out will-change-transform"
            style={{ transform: `translateX(-${activeImageIndex * 100}%)` }}
          >
            {galleryImages.map((imgSrc, idx) => (
              <div
                key={`${property.id}-modal-slide-${idx}`}
                className="w-full h-full shrink-0"
              >
                <ResilientImage
                  src={imgSrc}
                  alt={`${property.siteName} — Photo ${idx + 1}`}
                  fallbackTitle={property.siteName}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {galleryImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setActiveImageIndex(
                    (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
                  )
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-[#06152B]/80 text-white hover:bg-[#0B2347] inline-flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveImageIndex((prev) => (prev + 1) % galleryImages.length)
                }
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-[#06152B]/80 text-white hover:bg-[#0B2347] inline-flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-[#06152B]/80 text-white text-xs font-semibold tabular-nums">
                Photo {activeImageIndex + 1} of {galleryImages.length}
              </span>
            </>
          )}
        </div>

        {/* 5–6 Image Thumbnail Strip */}
        {galleryImages.length > 1 && (
          <div className="grid grid-cols-6 gap-2 px-6 py-3 bg-slate-50 border-b border-slate-200">
            {galleryImages.map((imgSrc, idx) => {
              const isSelected = idx === activeImageIndex;
              return (
                <button
                  key={`${property.id}-modal-thumb-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`Select site photo ${idx + 1}`}
                  className={`aspect-[4/3] overflow-hidden rounded-md border-2 transition-all ${
                    isSelected
                      ? 'border-[#0B2347]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <ResilientImage
                    src={imgSrc}
                    alt={`${property.siteName} view ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        )}

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide mb-1.5">
              <span className="text-[#A8761E]">{property.status}</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-slate-500">{property.type}</span>
            </div>

            <p className="small-orange-label text-xs uppercase mb-1">
              Site Name: {property.siteName}
            </p>

            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h2
                id="property-detail-title"
                className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B2347]"
              >
                {property.title}
              </h2>
              <span className="text-2xl font-bold text-[#0B2347] tabular-nums shrink-0">
                {property.priceFormatted}
              </span>
            </div>
            <p className="inline-flex items-center gap-1.5 text-sm text-slate-600 mt-2">
              <MapPin className="w-4 h-4 text-[#A8761E]" />
              <span>{property.location}</span>
            </p>
          </div>

          {/* Core Specs + DTCP & Survey Approval Specs */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4 border-y border-slate-200 text-left">
            <div>
              <div className="text-xs text-slate-500">DTCP Approved Year</div>
              <div className="text-sm font-semibold text-[#0B2347] tabular-nums mt-0.5">
                {property.dtcpApprovedYear}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Approval Number</div>
              <div className="text-sm font-semibold text-[#0B2347] tabular-nums mt-0.5">
                {property.dtcpNumber}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Survey Number</div>
              <div className="text-sm font-semibold text-[#0B2347] tabular-nums mt-0.5">
                {property.surveyNumber}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Available Plots / Units</div>
              <div className="text-sm font-semibold text-emerald-800 tabular-nums mt-0.5">
                {property.availablePlots}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Configuration</div>
              <div className="text-sm font-semibold text-[#0B2347] tabular-nums mt-0.5">
                {property.bedrooms > 0
                  ? `${property.bedrooms} Beds · ${property.bathrooms} Baths`
                  : property.type}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Total Area</div>
              <div className="text-sm font-semibold text-[#0B2347] tabular-nums mt-0.5">
                {property.areaSqFt.toLocaleString('en-IN')} sq. ft.
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-[#0B2347]">
              Property Overview
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {property.fullDescription}
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-[#0B2347]">
              Verified Highlights
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
              {property.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#A8761E] mt-0.5 shrink-0" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Inline Request a Viewing form with Booking Mode, Visit Mode & WhatsApp Sharing */}
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
            <h3 className="text-base font-semibold text-[#0B2347] mb-1">
              {initialViewingMode
                ? 'Schedule Your Private Viewing'
                : 'Request a Viewing'}
            </h3>
            <p className="text-xs text-slate-600 mb-4">
              Choose Online or Direct Booking and Cab Visit or Direct Visit, then
              share directly to our WhatsApp desk.
            </p>

            {viewingSubmitted ? (
              <div className="space-y-4 p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-sm text-emerald-950">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    Viewing request prepared for{' '}
                    <strong>{property.siteName}</strong> ({bookingMode} ·{' '}
                    {visitMode}) on{' '}
                    <span className="tabular-nums font-medium">
                      {viewingDate}
                    </span>{' '}
                    for <span className="tabular-nums">{viewingPhone}</span>.
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={viewingWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#169C46] hover:bg-[#12843b] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Share Viewing Request on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setViewingSubmitted(false)}
                    className="px-4 py-2.5 text-xs font-semibold text-[#0B2347] bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleViewingSubmit} className="space-y-4">
                {viewingError && (
                  <p className="text-xs text-red-700 font-medium">
                    {viewingError}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      value={viewingName}
                      onChange={(e) => setViewingName(e.target.value)}
                      placeholder="Your Full Name"
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2347]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      value={viewingPhone}
                      onChange={(e) => setViewingPhone(e.target.value)}
                      placeholder="9363197869"
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2347]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={viewingDate}
                      onChange={(e) => setViewingDate(e.target.value)}
                      aria-label="Preferred viewing date"
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2347]"
                    />
                  </div>
                </div>

                {/* Booking Mode & Visit Mode */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Booking Mode
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {['Online Booking', 'Direct Booking'].map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setBookingMode(mode)}
                          className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-colors ${
                            bookingMode === mode
                              ? 'bg-[#0B2347] text-white border-[#0B2347]'
                              : 'bg-white text-slate-700 border-slate-300 hover:border-[#0B2347]'
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Site Visit Option
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {['Direct Visit', 'Cab Visit'].map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setVisitMode(mode)}
                          className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-colors ${
                            visitMode === mode
                              ? 'bg-[#0B2347] text-white border-[#0B2347]'
                              : 'bg-white text-slate-700 border-slate-300 hover:border-[#0B2347]'
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="text-xs text-slate-500">
                    Requests are shared directly with WhatsApp {AGENCY_INFO.phoneDisplay}
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#169C46] hover:bg-[#12843b] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Request Viewing &amp; Share to WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PrivacyPolicyModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#06152B]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2
            id="privacy-modal-title"
            className="font-display text-2xl font-extrabold text-[#0B2347]"
          >
            Privacy Policy
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy policy"
            className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-slate-500 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">
          {AGENCY_INFO.brandFull} respects your privacy. Contact details shared
          through viewing requests, property valuation inquiries, or consultation
          forms are used solely to respond to your real estate inquiry and arrange
          requested services.
        </p>
        <p className="text-sm text-slate-600 leading-relaxed">
          We never sell, rent, or distribute client contact information to
          third-party marketers. For data removal or privacy questions, contact us
          at <span className="font-medium text-[#0B2347]">{AGENCY_INFO.email}</span>.
        </p>
        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-sm font-semibold text-white bg-[#0B2347] hover:bg-[#133362] rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
