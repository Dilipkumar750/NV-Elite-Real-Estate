import { useEffect, useMemo, useState } from 'react';
import { LayoutGrid, RotateCcw, Table2 } from 'lucide-react';
import {
  AREA_OPTIONS,
  BUDGET_OPTIONS,
  DEFAULT_FILTERS,
  PROPERTIES_BANNER_SLIDES,
  PROPERTY_LOCATIONS,
  PROPERTY_TYPES,
} from '../data/realEstateData.js';
import { BannerSlideshow } from '../components/BannerSlideshow.jsx';
import { PropertyAgGrid } from '../components/PropertyAgGrid.jsx';
import { PropertyCard } from '../components/PropertyCard.jsx';
import { api } from '../services/api.js';

export function PropertiesPage({
  filters,
  onUpdateFilters,
  onNavigate,
  onViewProperty,
}) {
  const [viewMode, setViewMode] = useState('both'); // 'both' | 'grid' | 'cards'
  const showBudgetFilter = filters.type === 'DTCP Approved Plots';

  // ── Dynamic live properties from MongoDB (Admin-created only) ──────────────
  const [allProperties, setAllProperties] = useState([]);
  const [propertiesLoading, setPropertiesLoading] = useState(false);

  useEffect(() => {
    setPropertiesLoading(true);
    api.getProperties()
      .then((data) => {
        setAllProperties(Array.isArray(data) ? data : []);
      })
      .catch(() => setAllProperties([]))
      .finally(() => setPropertiesLoading(false));
  }, []);

  const filteredProperties = useMemo(() => {
    const result = allProperties.filter((item) => {
      if (filters.location !== 'All' && item.location !== filters.location) {
        return false;
      }
      if (filters.type !== 'All' && item.type !== filters.type) {
        return false;
      }

      if (filters.type === 'DTCP Approved Plots' && filters.budget !== 'All') {
        if (filters.budget === 'low-1-5') {
          if (item.priceInLakhs < 1 || item.priceInLakhs > 5) return false;
        }
        if (filters.budget === 'medium-5-10') {
          if (item.priceInLakhs <= 5 || item.priceInLakhs > 10) return false;
        }
        if (filters.budget === 'high-10-above' && item.priceInLakhs <= 10) {
          return false;
        }
      }

      if (filters.areaRange !== 'All') {
        if (filters.areaRange === 'under-700' && item.areaSqFt >= 700) {
          return false;
        }
        if (
          filters.areaRange === '700-1500' &&
          (item.areaSqFt < 700 || item.areaSqFt > 1500)
        ) {
          return false;
        }
        if (
          filters.areaRange === '1500-2500' &&
          (item.areaSqFt < 1500 || item.areaSqFt > 2500)
        ) {
          return false;
        }
        if (filters.areaRange === 'over-2500' && item.areaSqFt <= 2500) {
          return false;
        }
      }

      return true;
    });

    if (filters.sortBy === 'price-asc') {
      return [...result].sort((a, b) => a.priceInLakhs - b.priceInLakhs);
    }
    if (filters.sortBy === 'price-desc') {
      return [...result].sort((a, b) => b.priceInLakhs - a.priceInLakhs);
    }
    return [...result].sort((a, b) => a.listedOrder - b.listedOrder);
  }, [filters, allProperties]);

  const hasActiveFilters =
    filters.location !== 'All' ||
    filters.type !== 'All' ||
    (showBudgetFilter && filters.budget !== 'All') ||
    filters.areaRange !== 'All';

  const setField = (key, value) => {
    const nextFilters = { ...filters, [key]: value };

    if (key === 'type' && value !== 'DTCP Approved Plots') {
      nextFilters.budget = 'All';
    }

    onUpdateFilters(nextFilters);
  };

  return (
    <div>
      {/* Page Hero — Auto-sliding banner behind floating header */}
      <section className="relative -mt-[84px] bg-[#06152B] text-white overflow-hidden">
        <BannerSlideshow
          slides={PROPERTIES_BANNER_SLIDES}
          intervalMs={4200}
          overlayClassName="bg-gradient-to-r from-[#06152B]/70 via-[#06152B]/45 to-[#06152B]/25"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 lg:pt-40 lg:pb-24">
          <div className="max-w-2xl text-left space-y-4">
            <p className="small-orange-label-light text-xs uppercase drop-shadow-sm">
              Verified Tamil Nadu Plots, Homes &amp; Estates
            </p>
            <h1 className="animate__animated animate__zoomOutLeft font-display text-4xl sm:text-5xl font-extrabold leading-tight text-white text-balance drop-shadow-md">
              Explore Properties for Sale
            </h1>
            <p className="text-base sm:text-lg text-white/95 leading-relaxed drop-shadow-sm">
              Browse DTCP approved plots, agriculture lands, farm houses,
              resorts, ready-to-move houses, and apartments across Tamil Nadu.
            </p>
          </div>
        </div>
      </section>

      {/* Horizontal Filter Bar */}
      <section className="bg-white border-b border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <h2 className="animate__animated animate__zoomOutLeft font-display text-2xl sm:text-3xl font-extrabold text-[#0B2347]">
              Find Your Ideal Property
            </h2>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => onUpdateFilters(DEFAULT_FILTERS)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2347] hover:text-[#A8761E] transition-colors self-start sm:self-auto"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              showBudgetFilter ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
            } gap-4`}
          >
            <div>
              <label
                htmlFor="filter-location"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                Location
              </label>
              <select
                id="filter-location"
                value={filters.location}
                onChange={(e) => setField('location', e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B2347]"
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
                htmlFor="filter-type"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                Property Type
              </label>
              <select
                id="filter-type"
                value={filters.type}
                onChange={(e) => setField('type', e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B2347]"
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
                  htmlFor="filter-budget"
                  className="block text-xs font-semibold text-slate-600 mb-1.5"
                >
                  Budget (DTCP Plots)
                </label>
                <select
                  id="filter-budget"
                  value={filters.budget}
                  onChange={(e) => setField('budget', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B2347]"
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label
                htmlFor="filter-area"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                Area / Square Footage
              </label>
              <select
                id="filter-area"
                value={filters.areaRange}
                onChange={(e) => setField('areaRange', e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B2347]"
              >
                {AREA_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-sort"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                Sort By
              </label>
              <select
                id="filter-sort"
                value={filters.sortBy}
                onChange={(e) => setField('sortBy', e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B2347]"
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price Low to High</option>
                <option value="price-desc">Price High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* AG Grid Directory & Property Cards */}
      <section className="py-12 lg:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="animate__animated animate__zoomOutLeft font-display text-2xl sm:text-3xl font-extrabold text-[#0B2347]">
                Available Properties
              </h2>
              <p className="text-sm font-medium text-slate-600 tabular-nums mt-1">
                Showing {filteredProperties.length} of {allProperties.length}{' '}
                {filteredProperties.length === 1 ? 'listing' : 'listings'}
              </p>
            </div>

            {/* Segmented Layout Switch: AG Grid + Cards | AG Grid Only | Cards Only */}
            <div
              className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg shadow-xs self-start md:self-auto"
              role="group"
              aria-label="Property display layout"
            >
              <button
                type="button"
                onClick={() => setViewMode('both')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  viewMode === 'both'
                    ? 'bg-[#0B2347] text-white'
                    : 'text-slate-600 hover:text-[#0B2347]'
                }`}
              >
                <Table2 className="w-3.5 h-3.5" />
                <span>AG Grid + Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  viewMode === 'grid'
                    ? 'bg-[#0B2347] text-white'
                    : 'text-slate-600 hover:text-[#0B2347]'
                }`}
              >
                <Table2 className="w-3.5 h-3.5" />
                <span>AG Grid Only</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  viewMode === 'cards'
                    ? 'bg-[#0B2347] text-white'
                    : 'text-slate-600 hover:text-[#0B2347]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Cards Only</span>
              </button>
            </div>
          </div>

          {filteredProperties.length === 0 ? (
            <div className="animate__animated animate__flipInX bg-white border border-slate-200 rounded-2xl p-10 sm:p-14 text-center max-w-2xl mx-auto space-y-4">
              <h2 className="animate__animated animate__zoomOutLeft font-display text-2xl sm:text-3xl font-extrabold text-[#0B2347]">
                No Properties Match Your Search
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Try adjusting your filters or contact our team for personalized
                property recommendations.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onUpdateFilters(DEFAULT_FILTERS)}
                  className="px-5 py-2.5 text-sm font-semibold text-[#0B2347] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  Reset Filters
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2347] hover:bg-[#133362] rounded-lg transition-colors"
                >
                  Contact Us
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-10">
              {(viewMode === 'both' || viewMode === 'grid') && (
                <PropertyAgGrid
                  properties={filteredProperties}
                  onViewProperty={onViewProperty}
                />
              )}

              {(viewMode === 'both' || viewMode === 'cards') && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {filteredProperties.map((property) => (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      onViewDetails={onViewProperty}
                      showViewingAction
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
