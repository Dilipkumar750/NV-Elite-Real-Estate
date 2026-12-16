import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { ResilientImage } from './ResilientImage.jsx';

export function PropertyCard({
  property,
  onViewDetails,
  showViewingAction = false,
}) {
  const rawList =
    Array.isArray(property.images) && property.images.length > 0
      ? property.images
      : [property.image];
  const validImages = rawList.filter((img) => img && typeof img === 'string' && img.trim());
  const galleryImages =
    validImages.length > 0
      ? validImages.slice(0, 6)
      : ['/images/tn_gated_community_plots_1794897580657.jpg'];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (galleryImages.length <= 1 || isHovered) return;
    const timer = window.setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % galleryImages.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [galleryImages.length, isHovered]);

  const statusColorClass =
    property.status === 'New Listing'
      ? 'text-[#A8761E]'
      : property.status === 'Under Offer'
      ? 'text-amber-800'
      : 'text-emerald-800';

  const areaVal =
    typeof property.areaSqFt === 'number'
      ? property.areaSqFt
      : parseInt(property.areaSqFt, 10) || 0;
  const specsLine =
    property.bedrooms > 0
      ? `${property.bedrooms} Beds · ${property.bathrooms || 0} Baths · ${areaVal.toLocaleString('en-IN')} sq. ft.`
      : `${areaVal.toLocaleString('en-IN')} sq. ft.`;

  const handlePrevImage = (e) => {
    e.stopPropagation();
    setActiveImageIndex(
      (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
    );
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  return (
    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="animate__animated animate__flipInX group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col h-full transition-colors duration-200 hover:border-slate-300"
    >
      {/* Main Property Photo + Auto-Sliding Multi-Image Track */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 shrink-0">
        <div
          className="flex w-full h-full transition-transform duration-700 ease-in-out will-change-transform"
          style={{ transform: `translateX(-${activeImageIndex * 100}%)` }}
        >
          {galleryImages.map((imgSrc, idx) => (
            <div
              key={`${property._id || property.id || 'prop'}-slide-${idx}`}
              className="w-full h-full shrink-0"
            >
              <ResilientImage
                src={imgSrc}
                alt={`${property.siteName || property.title || 'Property'} — Photo ${idx + 1}`}
                fallbackTitle={property.siteName || property.title}
                type="property"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
          ))}
        </div>

        {galleryImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrevImage}
              aria-label={`Previous photo of ${property.siteName}`}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-[#06152B]/75 text-white hover:bg-[#0B2347] inline-flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNextImage}
              aria-label={`Next photo of ${property.siteName}`}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-[#06152B]/75 text-white hover:bg-[#0B2347] inline-flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-[#06152B]/80 text-white text-[11px] font-semibold tabular-nums">
              {activeImageIndex + 1} / {galleryImages.length}
            </span>
          </>
        )}
      </div>

      {/* 5–6 Image Thumbnail Strip */}
      {galleryImages.length > 1 && (
        <div
          className="grid grid-cols-6 gap-1 p-1.5 bg-slate-50 border-b border-slate-200 shrink-0"
          aria-label={`${property.siteName} site photos`}
        >
          {galleryImages.map((imgSrc, idx) => {
            const isSelected = idx === activeImageIndex;
            return (
              <button
                key={`${property.id}-thumb-${idx}`}
                type="button"
                onClick={() => setActiveImageIndex(idx)}
                aria-label={`View photo ${idx + 1} of ${property.siteName}`}
                className={`relative aspect-[4/3] overflow-hidden rounded border transition-all ${
                  isSelected
                    ? 'border-[#0B2347] ring-1 ring-[#0B2347]'
                    : 'border-transparent opacity-75 hover:opacity-100'
                }`}
              >
                <ResilientImage
                  src={imgSrc}
                  alt={`${property.siteName} thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Strictly Aligned Card Details */}
      <div className="p-6 flex flex-col flex-1 text-left">
        {/* Status & Category Row */}
        <div className="flex items-center justify-between gap-2 text-xs font-semibold tracking-wide pb-2.5 border-b border-slate-100">
          <div className="flex items-center gap-2 min-w-0">
            <span className={`${statusColorClass} shrink-0`}>
              {property.status}
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="text-slate-600 truncate">{property.type}</span>
          </div>
        </div>

        {/* Title (Fixed 2-line box height for cross-card horizontal alignment) */}
        <h3 className="animate__animated animate__zoomOutLeft font-display text-2xl font-semibold text-[#0B2347] leading-snug mt-3 min-h-[3.3rem] line-clamp-2">
          {property.title}
        </h3>

        {/* Price + Size Aligned Row */}
        <div className="flex items-center justify-between gap-3 mt-2.5">
          <span className="text-xl font-bold text-[#0B2347] tabular-nums shrink-0">
            {property.priceFormatted}
          </span>
          <span className="text-xs font-medium text-slate-600 tabular-nums text-right truncate">
            {specsLine}
          </span>
        </div>

        {/* Location Row */}
        <div className="flex items-center gap-1.5 text-sm text-slate-600 mt-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#A8761E] shrink-0" />
          <span className="truncate">{property.location}</span>
        </div>

        {/* Edge-to-Edge Aligned Specification Rows */}
        <dl className="mt-4 border-y border-slate-200 divide-y divide-slate-100 text-xs">
          <div className="flex items-center justify-between gap-3 py-2">
            <dt className="text-slate-500 shrink-0">Site Name</dt>
            <dd
              className="font-semibold text-[#0B2347] text-right truncate"
              title={property.siteName}
            >
              {property.siteName}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 py-2">
            <dt className="text-slate-500 shrink-0">DTCP Approved Year</dt>
            <dd className="font-semibold text-[#0B2347] tabular-nums text-right">
              {property.dtcpApprovedYear}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 py-2">
            <dt className="text-slate-500 shrink-0">Approval Number</dt>
            <dd
              className="font-semibold text-[#0B2347] tabular-nums text-right truncate"
              title={property.dtcpNumber}
            >
              {property.dtcpNumber}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 py-2">
            <dt className="text-slate-500 shrink-0">Survey Number</dt>
            <dd
              className="font-semibold text-[#0B2347] tabular-nums text-right truncate"
              title={property.surveyNumber}
            >
              {property.surveyNumber}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 py-2">
            <dt className="text-slate-500 shrink-0">Available Plots</dt>
            <dd className="font-semibold text-emerald-800 tabular-nums text-right truncate">
              {property.availablePlots}
            </dd>
          </div>
        </dl>

        {/* Description (Fixed 2-line rhythm + flex-1 to keep footer buttons aligned across row) */}
        <p className="text-sm text-slate-600 leading-relaxed mt-4 mb-5 line-clamp-2 flex-1">
          {property.shortDescription}
        </p>

        {/* Aligned Footer Actions */}
        <div
          className={`mt-auto pt-1 ${
            showViewingAction ? 'grid grid-cols-2 gap-2.5' : 'flex items-center'
          }`}
        >
          <button
            type="button"
            onClick={() => onViewDetails(property, false)}
            className={`inline-flex items-center justify-center gap-1.5 ${
              showViewingAction ? 'w-full px-3' : 'px-5'
            } py-2.5 text-sm font-semibold text-white bg-[#0B2347] hover:bg-[#133362] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B2347]`}
          >
            <span>View Details</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>

          {showViewingAction && (
            <button
              type="button"
              onClick={() => onViewDetails(property, true)}
              className="w-full inline-flex items-center justify-center px-3 py-2.5 text-sm font-semibold text-[#0B2347] bg-white border border-slate-300 hover:border-[#0B2347] hover:bg-slate-50 rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B2347]"
            >
              Request Viewing
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
