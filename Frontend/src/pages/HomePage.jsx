import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Compass,
  FileCheck2,
  Handshake,
  HeartHandshake,
  Home,
  Layers,
  Mail,
  Map,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Trees,
  Wallet,
} from 'lucide-react';
import {
  AGENCY_INFO,
  BRAND_SCRIPT,
  BUDGET_OPTIONS,
  DEFAULT_FILTERS,
  HOME_BANNER_SLIDES,
  OUR_SERVICES,
  PROPERTY_LOCATIONS,
  PROPERTY_TYPES,
  WHY_NV_ELITE,
} from '../data/realEstateData.js';
import { BannerSlideshow } from '../components/BannerSlideshow.jsx';
import { PropertyCard } from '../components/PropertyCard.jsx';
import { TestimonialsSlider } from '../components/TestimonialsSlider.jsx';
import { api } from '../services/api.js';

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

export function HomePage({
  onNavigate,
  onSearchProperties,
  onOpenConsultation,
  onViewProperty,
}) {
  const [location, setLocation] = useState('All');
  const [propertyType, setPropertyType] = useState('All');
  const [budget, setBudget] = useState('All');

  // ── Dynamic Featured Properties from MongoDB (Admin-created only) ─────────
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [featuredLoading, setFeaturedLoading] = useState(false);

  useEffect(() => {
    setFeaturedLoading(true);
    api.getFeaturedProperties()
      .then((data) => {
        setFeaturedProperties(Array.isArray(data) ? data.slice(0, 3) : []);
      })
      .catch(() => setFeaturedProperties([]))
      .finally(() => setFeaturedLoading(false));
  }, []);

  const showBudgetFilter = propertyType === 'DTCP Approved Plots';

  const handleTypeChange = (nextType) => {
    setPropertyType(nextType);
    if (nextType !== 'DTCP Approved Plots') {
      setBudget('All');
    }
  };

  const handleQuickSearch = (e) => {
    e.preventDefault();
    onSearchProperties({
      ...DEFAULT_FILTERS,
      location,
      type: propertyType,
      budget: propertyType === 'DTCP Approved Plots' ? budget : 'All',
    });
  };

  return (
    <div>
      {/* 1. Hero Section — Full-width auto-sliding banner behind floating header */}
      <section className="relative -mt-[84px] bg-[#06152B] text-white overflow-hidden">
        <BannerSlideshow
          slides={HOME_BANNER_SLIDES}
          intervalMs={4200}
          overlayClassName="bg-gradient-to-b from-[#06152B]/40 via-[#06152B]/30 to-[#06152B]/60"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-16 lg:pt-44 lg:pb-24">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <p className="small-orange-label-light text-xs uppercase drop-shadow-sm">
              {AGENCY_INFO.brandFull} · {AGENCY_INFO.tagline}
            </p>
            <h1 className="animate__animated animate__zoomOutLeft font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.1] tracking-tight text-white text-balance drop-shadow-md">
              {BRAND_SCRIPT.heroHeadline}
            </h1>
            <p className="text-base sm:text-lg text-white/95 leading-relaxed max-w-2xl mx-auto drop-shadow-sm">
              {BRAND_SCRIPT.welcomeLine} {BRAND_SCRIPT.purposeLine}{' '}
              {BRAND_SCRIPT.introSummary}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('properties')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0B2347] bg-[#DEB152] hover:bg-[#e8bf68] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#DEB152]"
              >
                <span>Browse Properties</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenConsultation('consultation')}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/30 rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white"
              >
                Book a Free Consultation
              </button>
            </div>
          </div>

          {/* Interactive Property Search Bar */}
          <form
            onSubmit={handleQuickSearch}
            aria-label="Quick property search"
            className="animate__animated animate__flipInX mt-12 lg:mt-16 max-w-4xl mx-auto bg-white text-slate-900 rounded-xl p-4 sm:p-5 border border-slate-200 shadow-xl"
          >
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 ${
                showBudgetFilter ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
              } gap-3 sm:gap-4 items-end`}
            >
              <div>
                <label
                  htmlFor="home-location"
                  className="block text-xs font-semibold text-slate-600 mb-1.5"
                >
                  Location
                </label>
                <select
                  id="home-location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#0B2347]"
                >
                  <option value="All">All Locations</option>
                  {PROPERTY_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="home-type"
                  className="block text-xs font-semibold text-slate-600 mb-1.5"
                >
                  Property Type
                </label>
                <select
                  id="home-type"
                  value={propertyType}
                  onChange={(e) => handleTypeChange(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#0B2347]"
                >
                  <option value="All">All Types</option>
                  {PROPERTY_TYPES.map((pt) => (
                    <option key={pt} value={pt}>
                      {pt}
                    </option>
                  ))}
                </select>
              </div>

              {showBudgetFilter && (
                <div>
                  <label
                    htmlFor="home-budget"
                    className="block text-xs font-semibold text-slate-600 mb-1.5"
                  >
                    Budget (DTCP Plots)
                  </label>
                  <select
                    id="home-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#0B2347]"
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2347] hover:bg-[#133362] rounded-lg transition-colors duration-150 h-[42px] whitespace-nowrap"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 2. Colourful Client Testimonials With Images — Highlighted Band Above Featured Properties */}
      <section className="py-12 lg:py-16 bg-gradient-to-b from-slate-50 via-[#FBF4E4]/55 to-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-6">
          <span className="small-orange-label text-xs uppercase">
            Client Stories &amp; Handovers
          </span>
          <h2 className="animate__animated animate__zoomOutLeft font-display text-3xl sm:text-4xl font-extrabold text-[#0B2347] mt-1">
            What Our Clients Say
          </h2>
        </div>
        <TestimonialsSlider />
      </section>

      {/* 3. Featured Properties */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="animate__animated animate__zoomOutLeft font-display text-3xl sm:text-4xl font-extrabold text-[#0B2347] text-balance">
                Featured Properties
              </h2>
              <p className="text-base text-slate-600 mt-2 max-w-2xl">
                Explore DTCP approved plots, residential &amp; farm house
                projects, and curated Tamil Nadu homes.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('properties')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2347] hover:text-[#A8761E] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All Properties &amp; AG Grid</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {featuredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {featuredProperties.map((property) => (
                <PropertyCard
                  key={property._id || property.id}
                  property={property}
                  onViewDetails={onViewProperty}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 px-4 bg-white border border-dashed border-slate-200 rounded-2xl">
              <p className="text-slate-500 font-medium text-sm">
                No featured properties listed yet. Add properties in the Admin Panel to feature them here.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 4. About NV Elite + Our Vision & Our Promise */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
            <span className="small-orange-label text-xs uppercase">
              About NV Elite
            </span>
            <h2 className="animate__animated animate__zoomOutLeft font-display text-3xl sm:text-4xl font-extrabold text-[#0B2347] text-balance">
              {AGENCY_INFO.brandFull}
            </h2>
            <p className="text-base sm:text-lg text-[#0B2347] font-medium leading-relaxed">
              {BRAND_SCRIPT.aboutLine1}
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              {BRAND_SCRIPT.aboutLine2}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <div className="animate__animated animate__flipInX bg-white border border-slate-200 rounded-2xl p-8 lg:p-10 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="small-orange-label text-xs uppercase">
                  Our Vision
                </span>
                <h3 className="animate__animated animate__zoomOutLeft font-display text-3xl font-semibold text-[#0B2347]">
                  Building a Better Future
                </h3>
                <p className="text-base text-slate-600 leading-relaxed">
                  {BRAND_SCRIPT.visionStatement}
                </p>
              </div>
              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('properties')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2347] hover:bg-[#133362] rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Explore Properties</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="animate__animated animate__flipInX bg-[#0B2347] text-white rounded-2xl p-8 lg:p-10 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="small-orange-label-light text-xs uppercase">
                  Our Promise
                </span>
                <h3 className="animate__animated animate__zoomOutLeft font-display text-3xl font-semibold text-white">
                  {BRAND_SCRIPT.promiseStatement}
                </h3>
                <p className="text-base text-slate-200 leading-relaxed">
                  {BRAND_SCRIPT.purposeLine} {BRAND_SCRIPT.introSummary}
                </p>
              </div>
              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => onOpenConsultation('valuation')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B2347] bg-[#DEB152] hover:bg-[#e8bf68] rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Get a Free Valuation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Services — 8 core real estate & construction offerings */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="small-orange-label text-xs uppercase">
              Our Services
            </span>
            <h2 className="animate__animated animate__zoomOutLeft font-display text-3xl sm:text-4xl font-extrabold text-[#0B2347] text-balance mt-2">
              Complete Construction &amp; Property Solutions
            </h2>
            <p className="text-base text-slate-600 mt-3">
              From DTCP approved plots and 2D/3D architectural plans to custom
              house construction and buying or selling consultancy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {OUR_SERVICES.map((service, idx) => {
              const IconComponent = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <div
                  key={service.title}
                  className="animate__animated animate__flipInX bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col items-start text-left"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#FBF4E4] text-[#A8761E] flex items-center justify-center mb-4">
                    <IconComponent className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="animate__animated animate__zoomOutLeft font-display text-xl font-semibold text-[#0B2347] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Why NV Elite? — 6 pillars */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="small-orange-label text-xs uppercase">
              Why NV Elite?
            </span>
            <h2 className="animate__animated animate__zoomOutLeft font-display text-3xl sm:text-4xl font-extrabold text-[#0B2347] text-balance mt-2">
              Built on Quality, Transparency &amp; Long-Term Trust
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_NV_ELITE.map((item, idx) => {
              const IconComponent = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="animate__animated animate__flipInX bg-white border border-slate-200 rounded-xl p-6 flex flex-col items-center text-center"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#FBF4E4] text-[#A8761E] flex items-center justify-center mb-4">
                    <IconComponent className="w-6 h-6" strokeWidth={1.75} />
                  </div>
                  <h3 className="animate__animated animate__zoomOutLeft font-display text-2xl font-semibold text-[#0B2347] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed text-left">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Contact NV Elite CTA */}
      <section className="py-16 lg:py-20 bg-[#0B2347] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <span className="small-orange-label-light text-xs uppercase">
            Contact NV Elite
          </span>
          <h2 className="animate__animated animate__zoomOutLeft font-display text-3xl sm:text-4xl font-extrabold text-white text-balance">
            {BRAND_SCRIPT.contactPrompt}
          </h2>
          <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed">
            {BRAND_SCRIPT.contactSubPrompt}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-200 pt-1">
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Phone className="w-4 h-4 text-[#DEB152]" />
              <a href={AGENCY_INFO.phoneHref} className="hover:text-[#DEB152]">
                {AGENCY_INFO.phoneDisplay}
              </a>
              <span>/</span>
              <a
                href={AGENCY_INFO.phoneSecondaryHref}
                className="hover:text-[#DEB152]"
              >
                {AGENCY_INFO.phoneSecondaryDisplay}
              </a>
            </span>
            <a
              href={AGENCY_INFO.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-[#DEB152]"
            >
              <Mail className="w-4 h-4 text-[#DEB152]" />
              <span>{AGENCY_INFO.email}</span>
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#DEB152]" />
              <span>{AGENCY_INFO.address}</span>
            </span>
          </div>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenConsultation('consultation')}
              className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-[#0B2347] bg-[#DEB152] hover:bg-[#e8bf68] rounded-lg transition-colors whitespace-nowrap"
            >
              Book a Free Consultation
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-lg transition-colors whitespace-nowrap"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
