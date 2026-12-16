import { useState } from 'react';
import {
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  FileCheck2,
  Handshake,
  HeartHandshake,
  Home,
  Layers,
  Mail,
  Map,
  MapPin,
  Minus,
  Navigation,
  Phone,
  Plus,
  ShieldCheck,
  TrainFront,
  Trees,
  Wallet,
} from 'lucide-react';
import {
  AGENCY_INFO,
  BRAND_SCRIPT,
  OUR_SERVICES,
  PROPERTY_TYPES,
  WHY_NV_ELITE,
  buildWhatsAppShareUrl,
} from '../data/realEstateData.js';
import { AnimatedLogo } from '../components/AnimatedLogo.jsx';
import { ResilientImage } from '../components/ResilientImage.jsx';
import { WhatsAppIcon } from '../components/WhatsAppIcon.jsx';

const SERVICE_ICONS = [
  Map,
  FileCheck2,
  Home,
  Building2,
  Briefcase,
  Trees,
  Layers,
  Handshake,
];

const WHY_ICONS = [
  Award,
  Compass,
  FileCheck2,
  HeartHandshake,
  Wallet,
  ShieldCheck,
];

export function AboutContactPage() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('Buying');
  const [propertyType, setPropertyType] = useState('DTCP Approved Plots');
  const [preferredDate, setPreferredDate] = useState('');
  const [bookingMode, setBookingMode] = useState('Online Booking');
  const [visitMode, setVisitMode] = useState('Direct Visit');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const [mapZoom, setMapZoom] = useState(1);
  const [showTransit, setShowTransit] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.trim() || !message.trim()) {
      setFormError('Please fill in all required fields before sending your message.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setFormError('Please enter a valid mobile number.');
      return;
    }
    setFormError('');
    setFormSubmitted(true);
  };

  const contactWhatsappMessage = [
    `Hello ${AGENCY_INFO.brandFull},`,
    `Inquiry Type: ${interest}`,
    `Property Type: ${propertyType}`,
    `Name: ${fullName.trim()}`,
    `Mobile Number: ${phone.trim()}`,
    `Email: ${email.trim()}`,
    preferredDate ? `Preferred Date: ${preferredDate}` : null,
    `Booking Mode: ${bookingMode}`,
    `Site Visit Option: ${visitMode}`,
    `Message: ${message.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');

  const contactWhatsappUrl = buildWhatsAppShareUrl(contactWhatsappMessage);

  return (
    <div>
      {/* 1. About NV Elite Section — Left text, right team/office image */}
      <section className="py-14 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-stretch">
            <div className="flex flex-col justify-center space-y-5">
              <div className="flex items-center gap-3">
                <AnimatedLogo imgClassName="h-12 w-auto object-contain shrink-0" />
                <div className="small-orange-label text-xs uppercase">
                  {AGENCY_INFO.brandFull} · {AGENCY_INFO.tagline}
                </div>
              </div>

              <h1 className="animate__animated animate__zoomOutLeft font-display text-4xl sm:text-5xl font-extrabold text-[#0B2347] leading-tight text-balance">
                About NV Elite
              </h1>

              <p className="text-lg font-medium text-[#0B2347] leading-snug">
                {BRAND_SCRIPT.aboutLine1}
              </p>

              <p className="text-base text-slate-600 leading-relaxed">
                {BRAND_SCRIPT.aboutLine2} {BRAND_SCRIPT.purposeLine}{' '}
                {BRAND_SCRIPT.introSummary}
              </p>

              {/* Quantitative proof points */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-[#0B2347] tabular-nums">
                    12+ yrs
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    Local Advisory Practice
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-[#0B2347] tabular-nums">
                    450+
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    Verified Property Closings
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-[#0B2347] tabular-nums">
                    100%
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    DTCP &amp; RERA Screening
                  </div>
                </div>
              </div>
            </div>

            <div className="animate__animated animate__flipInX rounded-2xl overflow-hidden border border-slate-200 min-h-[300px] lg:min-h-[440px]">
              <ResilientImage
                src={AGENCY_INFO.advisoryStudioImage}
                alt="NV Elite Builder's & Property's advisory consultation"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Vision & Our Promise */}
      <section className="py-14 lg:py-20 bg-[#0B2347] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 text-center md:text-left">
          <div className="space-y-3">
            <span className="small-orange-label-light text-xs uppercase">
              Our Vision
            </span>
            <h2 className="animate__animated animate__zoomOutLeft font-display text-3xl sm:text-4xl font-extrabold text-white">
              Building Better Futures
            </h2>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              {BRAND_SCRIPT.visionStatement}
            </p>
          </div>

          <div className="space-y-3 md:border-l md:border-white/15 md:pl-10">
            <span className="small-orange-label-light text-xs uppercase">
              Our Promise
            </span>
            <h2 className="animate__animated animate__zoomOutLeft font-display text-3xl sm:text-4xl font-extrabold text-white">
              {BRAND_SCRIPT.promiseStatement}
            </h2>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              {BRAND_SCRIPT.heroHeadline}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Why NV Elite? & Our Services */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="small-orange-label text-xs uppercase">
              Why NV Elite?
            </span>
            <h2 className="animate__animated animate__zoomOutLeft font-display text-3xl sm:text-4xl font-extrabold text-[#0B2347] mt-2">
              Quality, Transparency &amp; Lasting Trust
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {WHY_NV_ELITE.map((val, idx) => {
              const IconComponent = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <div
                  key={val.title}
                  className="animate__animated animate__flipInX bg-white border border-slate-200 rounded-xl p-7 text-center flex flex-col items-center"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#FBF4E4] text-[#A8761E] flex items-center justify-center mb-4">
                    <IconComponent className="w-6 h-6" strokeWidth={1.75} />
                  </div>
                  <h3 className="animate__animated animate__zoomOutLeft font-display text-2xl font-semibold text-[#0B2347] mb-2">
                    {val.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-left">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Our Services Summary Card */}
          <div className="animate__animated animate__flipInX mt-14 bg-white border border-slate-200 rounded-2xl p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4">
                <span className="small-orange-label text-xs uppercase">
                  Our Services
                </span>
                <h2 className="animate__animated animate__zoomOutLeft font-display text-3xl font-extrabold text-[#0B2347] mt-1">
                  What We Offer
                </h2>
                <p className="text-base text-slate-600 mt-3 leading-relaxed">
                  {BRAND_SCRIPT.introSummary}
                </p>
              </div>
              <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {OUR_SERVICES.map((service, index) => {
                  const SvcIcon = SERVICE_ICONS[index % SERVICE_ICONS.length];
                  return (
                    <li
                      key={service.title}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-700"
                    >
                      <span className="w-8 h-8 rounded-lg bg-[#FBF4E4] text-[#A8761E] inline-flex items-center justify-center shrink-0 mt-0.5">
                        <SvcIcon className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="font-semibold text-[#0B2347]">
                          {service.title}
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed mt-0.5">
                          {service.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Contact NV Elite Section — Two columns: details left, form right */}
      <section className="py-16 lg:py-24 bg-white" id="contact-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left Column: Contact Details */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="small-orange-label text-xs uppercase">
                  Contact NV Elite
                </span>
                <h2 className="animate__animated animate__zoomOutLeft font-display text-3xl sm:text-4xl font-extrabold text-[#0B2347] mt-1">
                  {BRAND_SCRIPT.contactPrompt}
                </h2>
                <p className="text-base text-slate-600 mt-3 leading-relaxed">
                  {BRAND_SCRIPT.contactSubPrompt}
                </p>
              </div>

              <div className="space-y-5 pt-2">
                <div className="animate__animated animate__flipInX flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="w-10 h-10 rounded-lg bg-[#0B2347] text-[#DEB152] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">
                      Phone (Tap to Call)
                    </div>
                    <div className="text-base font-semibold text-[#0B2347] tabular-nums mt-0.5 flex flex-wrap items-center gap-2">
                      <a
                        href={AGENCY_INFO.phoneHref}
                        className="hover:text-[#A8761E] transition-colors"
                      >
                        {AGENCY_INFO.phoneDisplay}
                      </a>
                      <span className="text-slate-400">/</span>
                      <a
                        href={AGENCY_INFO.phoneSecondaryHref}
                        className="hover:text-[#A8761E] transition-colors"
                      >
                        {AGENCY_INFO.phoneSecondaryDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <a
                  href={AGENCY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="animate__animated animate__flipInX flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#25D366] transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#169C46] text-white flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">
                      WhatsApp Direct
                    </div>
                    <div className="text-base font-semibold text-[#0B2347] tabular-nums mt-0.5">
                      {AGENCY_INFO.phoneDisplay}
                    </div>
                  </div>
                </a>

                <a
                  href={AGENCY_INFO.emailHref}
                  className="animate__animated animate__flipInX flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#0B2347] transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#0B2347] text-[#DEB152] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">
                      Email
                    </div>
                    <div className="text-base font-semibold text-[#0B2347] break-all mt-0.5">
                      {AGENCY_INFO.email}
                    </div>
                  </div>
                </a>

                <div className="animate__animated animate__flipInX flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="w-10 h-10 rounded-lg bg-[#0B2347] text-[#DEB152] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">
                      Location
                    </div>
                    <div className="text-base font-medium text-[#0B2347] mt-0.5">
                      {AGENCY_INFO.address}
                    </div>
                  </div>
                </div>

                <div className="animate__animated animate__flipInX flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="w-10 h-10 rounded-lg bg-[#0B2347] text-[#DEB152] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">
                      Office Hours
                    </div>
                    <div className="text-base font-medium text-[#0B2347] mt-0.5">
                      {AGENCY_INFO.workingHours}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <div className="animate__animated animate__flipInX bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10">
                <h2 className="animate__animated animate__zoomOutLeft font-display text-2xl sm:text-3xl font-extrabold text-[#0B2347] mb-2">
                  Send Us a Message
                </h2>
                <p className="text-sm text-slate-600 mb-6">
                  Share your requirements, booking mode, and site/cab visit
                  preference—all inquiries can be shared directly to WhatsApp.
                </p>

                {formSubmitted ? (
                  <div className="bg-white border border-emerald-200 rounded-xl p-8 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 inline-flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="animate__animated animate__zoomOutLeft font-display text-2xl font-semibold text-[#0B2347]">
                      Inquiry Ready to Share on WhatsApp
                    </h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                      Thank you, <strong>{fullName}</strong>. Your{' '}
                      {interest.toLowerCase()} request for{' '}
                      <strong>{propertyType}</strong> ({bookingMode} ·{' '}
                      {visitMode}) is ready. Tap below to send directly to our
                      WhatsApp desk ({AGENCY_INFO.phoneDisplay}).
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <a
                        href={contactWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#169C46] hover:bg-[#12843b] rounded-lg transition-colors whitespace-nowrap"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Share Message on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setFormSubmitted(false);
                          setFullName('');
                          setPhone('');
                          setEmail('');
                          setPreferredDate('');
                          setMessage('');
                        }}
                        className="px-5 py-2.5 text-sm font-semibold text-[#0B2347] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {formError && (
                      <div
                        role="alert"
                        className="p-3 text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg"
                      >
                        {formError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Rahul Sharma"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2347] focus:ring-1 focus:ring-[#0B2347]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Mobile Number
                        </label>
                        <input
                          id="contact-phone"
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
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2347] focus:ring-1 focus:ring-[#0B2347]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-date"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Preferred Visit Date
                        </label>
                        <input
                          id="contact-date"
                          type="date"
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2347] focus:ring-1 focus:ring-[#0B2347]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-interest"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          I am interested in
                        </label>
                        <select
                          id="contact-interest"
                          value={interest}
                          onChange={(e) => setInterest(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2347]"
                        >
                          <option value="Buying">Buying</option>
                          <option value="Selling">Selling</option>
                          <option value="Investing">Investing</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-property-type"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Property Type
                        </label>
                        <select
                          id="contact-property-type"
                          value={propertyType}
                          onChange={(e) => setPropertyType(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2347]"
                        >
                          {PROPERTY_TYPES.map((pt) => (
                            <option key={pt} value={pt}>
                              {pt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-booking-mode"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Booking Mode
                        </label>
                        <select
                          id="contact-booking-mode"
                          value={bookingMode}
                          onChange={(e) => setBookingMode(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2347]"
                        >
                          <option value="Online Booking">Online Booking</option>
                          <option value="Direct Booking">Direct Booking</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-visit-mode"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Site Visit Option
                        </label>
                        <select
                          id="contact-visit-mode"
                          value={visitMode}
                          onChange={(e) => setVisitMode(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2347]"
                        >
                          <option value="Direct Visit">Direct Visit</option>
                          <option value="Cab Visit">Cab Visit</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your preferred location, budget (₹1-5L / ₹5-10L DTCP plots or ₹10L+), or house construction requirements..."
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B2347] focus:ring-1 focus:ring-[#0B2347]"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-[#169C46] hover:bg-[#12843b] rounded-lg transition-colors whitespace-nowrap"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Send Message &amp; Share to WhatsApp</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Interactive Office Location Map beneath the form */}
              <div className="animate__animated animate__flipInX mt-8 bg-white border border-slate-200 rounded-2xl overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="animate__animated animate__zoomOutLeft text-base font-semibold text-[#0B2347]">
                      Visit Our Advisory Office
                    </h3>
                    <p className="text-xs text-slate-600">{AGENCY_INFO.address}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowTransit((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                        showTransit
                          ? 'bg-[#0B2347] text-white border-[#0B2347]'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <TrainFront className="w-3.5 h-3.5" />
                      <span>Transit Stops</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapZoom((z) => (z === 1 ? 2 : 1))}
                      aria-label={mapZoom === 1 ? 'Zoom in map' : 'Zoom out map'}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      {mapZoom === 1 ? (
                        <Plus className="w-4 h-4" />
                      ) : (
                        <Minus className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Crisp Interactive Architectural Street Map — Coimbatore */}
                <div className="relative h-64 sm:h-72 bg-[#EEF3F8] overflow-hidden select-none">
                  <svg
                    viewBox="0 0 800 340"
                    className={`w-full h-full transition-transform duration-300 ${
                      mapZoom === 2 ? 'scale-125' : 'scale-100'
                    }`}
                    role="img"
                    aria-label="Map showing NV Elite office in Coimbatore, Tamil Nadu, India"
                  >
                    {/* City blocks */}
                    <rect width="800" height="340" fill="#EEF3F8" />
                    <rect x="40" y="30" width="180" height="100" rx="6" fill="#E2E8F0" />
                    <rect x="250" y="30" width="220" height="100" rx="6" fill="#E2E8F0" />
                    <rect x="500" y="30" width="260" height="100" rx="6" fill="#DCE8DF" />
                    <rect x="40" y="180" width="210" height="125" rx="6" fill="#E2E8F0" />
                    <rect x="285" y="180" width="225" height="125" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                    <rect x="545" y="180" width="215" height="125" rx="6" fill="#E2E8F0" />

                    {/* Major Roads */}
                    <rect x="0" y="142" width="800" height="24" fill="#FFFFFF" />
                    <line x1="0" y1="154" x2="800" y2="154" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="8 6" />
                    <rect x="228" y="0" width="18" height="340" fill="#FFFFFF" />
                    <rect x="480" y="0" width="18" height="340" fill="#FFFFFF" />

                    {/* Street Labels */}
                    <text x="80" y="158" fill="#475569" fontSize="11" fontWeight="600">
                      AVINASHI ROAD, COIMBATORE
                    </text>
                    <text x="545" y="158" fill="#64748B" fontSize="10" fontWeight="500">
                      RACE COURSE / RS PURAM →
                    </text>

                    {/* Transit markers */}
                    {showTransit && (
                      <g>
                        <circle cx="145" cy="154" r="9" fill="#133362" />
                        <text x="145" y="158" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">
                          T
                        </text>
                        <text x="145" y="132" textAnchor="middle" fill="#0B2347" fontSize="10" fontWeight="600">
                          Gandhipuram Hub (5 min)
                        </text>

                        <circle cx="635" cy="154" r="9" fill="#133362" />
                        <text x="635" y="158" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">
                          R
                        </text>
                        <text x="635" y="132" textAnchor="middle" fill="#0B2347" fontSize="10" fontWeight="600">
                          Coimbatore Junction
                        </text>
                      </g>
                    )}

                    {/* NV Elite Office Pin */}
                    <g transform="translate(395, 222)">
                      <circle cx="0" cy="0" r="22" fill="#C8922B" fillOpacity="0.2" />
                      <circle cx="0" cy="0" r="10" fill="#0B2347" stroke="#FFFFFF" strokeWidth="3" />
                      <rect x="-92" y="-44" width="184" height="26" rx="6" fill="#0B2347" />
                      <text x="0" y="-27" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">
                        NV Elite Builder's &amp; Property's
                      </text>
                    </g>
                  </svg>

                  {/* Map corner info card */}
                  <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 flex items-center gap-2">
                    <Navigation className="w-3.5 h-3.5 text-[#A8761E] shrink-0" />
                    <span>Coimbatore, Pollachi, Tamil Nadu · Dedicated Site &amp; Cab Visits</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
