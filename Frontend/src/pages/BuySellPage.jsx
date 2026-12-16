import { ArrowRight, Check } from 'lucide-react';
import { AGENCY_INFO, BUYSELL_BANNER_SLIDES } from '../data/realEstateData.js';
import { BannerSlideshow } from '../components/BannerSlideshow.jsx';
import { ResilientImage } from '../components/ResilientImage.jsx';

const BUYER_STEPS = [
  'Understand your budget, preferences, and preferred locations',
  'Recommend suitable properties from our verified listings',
  'Arrange property viewings at your convenience',
  'Assist with price negotiation and documentation',
  'Guide you through loan, legal, and registration steps',
];

const SELLER_STEPS = [
  'Conduct a free property valuation and market analysis',
  'Recommend a competitive and realistic listing price',
  'Create professional listings with high-quality photos',
  'Promote your property to relevant buyers',
  'Manage enquiries, viewings, and negotiations',
  'Support you through paperwork and closing',
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Consultation',
    description: 'Share your property goals, timeline, and key requirements.',
  },
  {
    number: '02',
    title: 'Property Match or Valuation',
    description:
      'We curate suitable listings for buyers or assess your property’s market value.',
  },
  {
    number: '03',
    title: 'Viewings and Negotiation',
    description:
      'We coordinate private visits, screen inquiries, and negotiate terms fairly.',
  },
  {
    number: '04',
    title: 'Documentation and Closing',
    description:
      'We guide you through legal checks, registration, and final handover with clarity.',
  },
];

export function BuySellPage({ onNavigate, onOpenConsultation }) {
  return (
    <div>
      {/* Page Hero — Centered with auto-sliding banner */}
      <section className="relative -mt-[84px] bg-[#06152B] text-white overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24">
        <BannerSlideshow
          slides={BUYSELL_BANNER_SLIDES}
          intervalMs={4200}
          overlayClassName="bg-[#06152B]/65"
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <p className="small-orange-label-light text-xs uppercase drop-shadow-sm">
            Dedicated Buyer &amp; Seller Advisory
          </p>
          <h1 className="animate__animated animate__zoomOutLeft font-display text-4xl sm:text-5xl font-extrabold leading-tight text-white text-balance drop-shadow-md">
            Buy or Sell With Expert Guidance
          </h1>
          <p className="text-base sm:text-lg text-white/95 leading-relaxed max-w-2xl mx-auto drop-shadow-sm">
            Whether you are purchasing your first home or selling a valuable
            property in Tamil Nadu, we provide clear advice and end-to-end
            support.
          </p>
        </div>
      </section>

      {/* Buy Section — Left text, right image */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-stretch">
            <div className="flex flex-col justify-center space-y-6">
              <div>
                <h2 className="animate__animated animate__zoomOutLeft font-display text-3xl sm:text-4xl font-extrabold text-[#0B2347] text-balance">
                  Buy Your Dream Home
                </h2>
                <p className="text-base text-slate-600 leading-relaxed mt-3">
                  From property search to final documentation, we make the buying
                  process simple, transparent, and stress-free.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="animate__animated animate__zoomOutLeft text-base font-semibold text-[#0B2347]">
                  How we help buyers
                </h3>
                <ul className="space-y-3">
                  {BUYER_STEPS.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-700"
                    >
                      <span className="w-5 h-5 rounded-md bg-[#FBF4E4] text-[#A8761E] inline-flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('properties')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B2347] hover:bg-[#133362] rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Browse Properties</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="animate__animated animate__flipInX rounded-2xl overflow-hidden border border-slate-200 min-h-[300px] lg:min-h-[420px]">
              <ResilientImage
                src={AGENCY_INFO.chettinadImage}
                alt="Chettinad-inspired Tamil Nadu courtyard home"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sell Section — Right text, left image (alternating) */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-stretch">
            <div className="animate__animated animate__flipInX order-2 lg:order-1 rounded-2xl overflow-hidden border border-slate-200 min-h-[300px] lg:min-h-[440px]">
              <ResilientImage
                src={AGENCY_INFO.villaImage}
                alt="Boat Club Road Chennai luxury residence"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="order-1 lg:order-2 flex flex-col justify-center space-y-6">
              <div>
                <h2 className="animate__animated animate__zoomOutLeft font-display text-3xl sm:text-4xl font-extrabold text-[#0B2347] text-balance">
                  Sell Your Property at the Right Price
                </h2>
                <p className="text-base text-slate-600 leading-relaxed mt-3">
                  Get a professional valuation, strategic marketing, and dedicated
                  support to attract qualified buyers.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="animate__animated animate__zoomOutLeft text-base font-semibold text-[#0B2347]">
                  How we help sellers
                </h3>
                <ul className="space-y-3">
                  {SELLER_STEPS.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-700"
                    >
                      <span className="w-5 h-5 rounded-md bg-[#FBF4E4] text-[#A8761E] inline-flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenConsultation('valuation')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B2347] bg-[#DEB152] hover:bg-[#e8bf68] rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Get a Free Property Valuation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section — Four numbered steps in a row */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="animate__animated animate__zoomOutLeft font-display text-3xl sm:text-4xl font-extrabold text-[#0B2347] text-balance">
              Our Simple 4-Step Process
            </h2>
            <p className="text-base text-slate-600 mt-3">
              A predictable, documented workflow designed to save time and protect
              your interests.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="animate__animated animate__flipInX bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col"
              >
                <span className="font-display text-3xl font-bold text-[#C8922B] tabular-nums mb-3">
                  {step.number}.
                </span>
                <h3 className="animate__animated animate__zoomOutLeft font-display text-2xl font-semibold text-[#0B2347] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
