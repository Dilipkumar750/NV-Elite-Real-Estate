import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { AGENCY_INFO } from '../data/realEstateData.js';
import { AnimatedLogo } from './AnimatedLogo.jsx';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'properties', label: 'Properties' },
  { id: 'buy-sell', label: 'Buy / Sell' },
  { id: 'gallery', label: 'Gallery & Testimonials' },
  { id: 'contact', label: 'About & Contact' },
];

export function Header({ activePage, onNavigate, onOpenConsultation }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-3 sm:top-4 z-40 px-3 sm:px-6 lg:px-8 pointer-events-none">
      <div className="pointer-events-auto max-w-7xl mx-auto bg-white/92 backdrop-blur-md border border-slate-200/90 rounded-2xl shadow-lg shadow-[#0B2347]/10 px-4 sm:px-6 h-[68px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Interactive Logo + Single-line Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2347] rounded-xl py-0.5"
          aria-label="NV ELITE BUILDER'S & PROPERTY'S Home"
        >
          <AnimatedLogo imgClassName="h-10 w-auto object-contain shrink-0" />
          <div className="flex flex-col">
            <span className="font-logo text-2xl font-bold tracking-wider text-[#0B2347] whitespace-nowrap shrink-0 leading-tight">
              {AGENCY_INFO.brandShort}
            </span>
            <span className="font-logo text-[8.5px] font-bold tracking-[0.22em] text-[#C8922B] uppercase hidden sm:block">
              BUILDER'S &amp; PROPERTIES
            </span>
          </div>
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2347] rounded-sm ${
                  isActive
                    ? 'text-[#0B2347] font-semibold'
                    : 'text-slate-600 hover:text-[#0B2347]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-0.5 bg-[#C8922B] transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary action + wide desktop phone link */}
        <div className="hidden lg:flex items-center gap-5 shrink-0">
          <a
            href={AGENCY_INFO.phoneHref}
            className="hidden xl:inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-[#0B2347] whitespace-nowrap shrink-0 tabular-nums transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#A8761E]" strokeWidth={2} />
            <span>{AGENCY_INFO.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenConsultation('consultation')}
            className="px-4 py-2.5 text-sm font-semibold text-white bg-[#0B2347] hover:bg-[#133362] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B2347]"
          >
            Book a Consultation
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#0B2347] hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2347]"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Floating Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto lg:hidden mt-2 max-w-7xl mx-auto rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-md shadow-xl px-4 pt-3 pb-5 space-y-2">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-3 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-100 text-[#0B2347] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-slate-200 flex flex-col gap-3">
            <a
              href={AGENCY_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-[#0B2347] tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#A8761E]" />
              <span>{AGENCY_INFO.phoneBothDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation('consultation');
              }}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0B2347] hover:bg-[#133362] rounded-xl transition-colors"
            >
              Book a Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
