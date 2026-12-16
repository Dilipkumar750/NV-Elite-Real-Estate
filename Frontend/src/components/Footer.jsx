import { Mail, MapPin, Phone, Facebook, Instagram, Youtube } from 'lucide-react';
import { AGENCY_INFO } from '../data/realEstateData.js';
import { AnimatedLogo } from './AnimatedLogo.jsx';
import { WhatsAppIcon } from './WhatsAppIcon.jsx';

export function Footer({ onNavigate, onOpenPrivacy }) {
  return (
    <footer className="bg-[#06152B] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: Agency Name & Short Description */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DEB152] rounded-xl"
            >
              <AnimatedLogo imgClassName="h-12 w-auto object-contain" />
              <div>
                <div className="font-logo text-xl font-bold text-white tracking-wider leading-tight">
                  {AGENCY_INFO.brandShort}
                </div>
                <div className="font-logo text-[10px] font-bold tracking-[0.2em] text-[#DEB152] uppercase mt-0.5">
                  BUILDER'S &amp; PROPERTIES
                </div>
              </div>
            </button>
            <p className="font-tagline italic text-sm text-[#DEB152]/90">
              {AGENCY_INFO.tagline}
            </p>
            <p className="text-sm leading-relaxed text-slate-300/90">
              Your Trust. Our Quality. Your Future. Quality construction, premium
              properties, and trusted real estate services in Coimbatore, Pollachi,
              Tamil Nadu.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#DEB152] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('properties')}
                  className="hover:text-[#DEB152] transition-colors"
                >
                  Properties
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('buy-sell')}
                  className="hover:text-[#DEB152] transition-colors"
                >
                  Buy / Sell Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="hover:text-[#DEB152] transition-colors"
                >
                  Gallery &amp; Testimonials
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#DEB152] transition-colors"
                >
                  About Us &amp; Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Contact Details
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="inline-flex items-start gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#DEB152] mt-0.5 shrink-0" />
                <div className="flex flex-wrap items-center gap-1.5">
                  <a
                    href={AGENCY_INFO.phoneHref}
                    className="hover:text-[#DEB152] transition-colors"
                  >
                    {AGENCY_INFO.phoneDisplay}
                  </a>
                  <span className="text-slate-500">/</span>
                  <a
                    href={AGENCY_INFO.phoneSecondaryHref}
                    className="hover:text-[#DEB152] transition-colors"
                  >
                    {AGENCY_INFO.phoneSecondaryDisplay}
                  </a>
                </div>
              </li>
              <li>
                <a
                  href={AGENCY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 hover:text-[#25D366] transition-colors tabular-nums"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] mt-0.5 shrink-0" />
                  <span>WhatsApp: {AGENCY_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={AGENCY_INFO.emailHref}
                  className="inline-flex items-start gap-2.5 hover:text-[#DEB152] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#DEB152] mt-0.5 shrink-0" />
                  <span>{AGENCY_INFO.email}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5 text-slate-300/90">
                <MapPin className="w-4 h-4 text-[#DEB152] mt-0.5 shrink-0" />
                <span>{AGENCY_INFO.address}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Hours & Social Media */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Office Hours &amp; Connect
            </h3>
            <p className="text-sm text-slate-300/90 mb-5">
              {AGENCY_INFO.workingHours}
            </p>
            <div className="flex items-center gap-3">
              <a
                href={AGENCY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with NV Elite on WhatsApp"
                className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-[#25D366] hover:border-[#25D366] hover:bg-[#25D366]/10 transition-colors"
                title="WhatsApp"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
              <a
                href={AGENCY_INFO.youtubeHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NV Elite on YouTube"
                className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-red-500 hover:border-red-500 hover:bg-red-500/10 transition-colors"
                title="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href={AGENCY_INFO.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NV Elite on Facebook"
                className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-[#1877F2] hover:border-[#1877F2] hover:bg-[#1877F2]/10 transition-colors"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={AGENCY_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NV Elite on Instagram"
                className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-[#E4405F] hover:border-[#E4405F] hover:bg-[#E4405F]/10 transition-colors"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {AGENCY_INFO.brandFull}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-white transition-colors underline underline-offset-4"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-white transition-colors"
            >
              Contact Advisory Desk
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
