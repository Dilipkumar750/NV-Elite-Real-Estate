import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  X,
} from 'lucide-react';
import {
  GALLERY_BANNER_SLIDES,
} from '../data/realEstateData.js';
import { BannerSlideshow } from '../components/BannerSlideshow.jsx';
import { ResilientImage } from '../components/ResilientImage.jsx';
import { TestimonialsSlider } from '../components/TestimonialsSlider.jsx';
import { api } from '../services/api.js';

const DEFAULT_GALLERY_CATEGORIES = [
  'All',
  'DTCP Approved Plots',
  'Agriculture Lands',
  'Farm House Property',
  'Resorts',
  'House - Ready to Move',
  'House - Under Construction',
  'Apartments',
  'Villas',
  'Plots',
  'Commercial Spaces',
  'Sold Properties',
];

export function GalleryTestimonialsPage({ onOpenConsultation }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  // ── Dynamic live gallery from MongoDB (admin panel data) ─────────────────
  const [galleryItems, setGalleryItems] = useState([]);
  const [galleryLoading, setGalleryLoading] = useState(false);

  useEffect(() => {
    setGalleryLoading(true);
    api.getGalleryItems()
      .then((data) => {
        setGalleryItems(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.warn('Could not fetch remote gallery items:', err);
        setGalleryItems([]);
      })
      .finally(() => setGalleryLoading(false));
  }, []);

  // Compute category tabs dynamically so ANY category added by the admin has a tab!
  const availableCategories = useMemo(() => {
    const itemCategories = galleryItems.map((item) => item.category).filter(Boolean);
    const combined = ['All', ...new Set([...DEFAULT_GALLERY_CATEGORIES.slice(1), ...itemCategories])];
    return combined;
  }, [galleryItems]);

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All') return galleryItems;
    return galleryItems.filter(
      (item) => item.category?.trim().toLowerCase() === selectedCategory.trim().toLowerCase()
    );
  }, [galleryItems, selectedCategory]);

  const currentIndex = lightboxItem
    ? visibleItems.findIndex(
        (i) => (i._id || i.id) === (lightboxItem._id || lightboxItem.id)
      )
    : -1;

  const showPrev = () => {
    if (visibleItems.length === 0 || currentIndex === -1) return;
    const prevIdx =
      (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    setLightboxItem(visibleItems[prevIdx]);
  };

  const showNext = () => {
    if (visibleItems.length === 0 || currentIndex === -1) return;
    const nextIdx = (currentIndex + 1) % visibleItems.length;
    setLightboxItem(visibleItems[nextIdx]);
  };

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  return (
    <div>
      {/* Page Hero — Centered auto-sliding Tamil Nadu villa showcase */}
      <section className="relative -mt-[84px] bg-[#06152B] text-white overflow-hidden">
        <BannerSlideshow
          slides={GALLERY_BANNER_SLIDES}
          intervalMs={4200}
          overlayClassName="bg-[#06152B]/45"
        />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 lg:pt-40 lg:pb-24 text-center space-y-4">
          <p className="small-orange-label-light text-xs uppercase drop-shadow-sm">
            Completed Closings &amp; Featured Tamil Nadu Homes
          </p>
          <h1 className="animate__animated animate__zoomOutLeft font-display text-4xl sm:text-5xl font-extrabold leading-tight text-white text-balance drop-shadow-md">
            Property Gallery &amp; Client Stories
          </h1>
          <p className="text-base sm:text-lg text-white/95 leading-relaxed max-w-2xl mx-auto drop-shadow-sm">
            See the homes we’ve helped clients find, sell, and love.
          </p>
        </div>
      </section>

      {/* Property Gallery */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="animate__animated animate__zoomOutLeft font-display text-3xl sm:text-4xl font-extrabold text-[#0B2347] text-balance">
              Explore Our Property Gallery
            </h2>
            <p className="text-base text-slate-600 mt-3">
              A glimpse of premium apartments, family homes, coastal villas,
              commercial spaces, and successfully completed transactions across
              Tamil Nadu.
            </p>
          </div>

          {/* Interactive Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {availableCategories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#0B2347] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* 3-Column Photo Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {visibleItems.length === 0 ? (
              <div className="col-span-full text-center py-12 text-slate-400">
                No showcase cards found for this category.
              </div>
            ) : (
              visibleItems.map((item) => {
                const itemId = item._id || item.id || `gal-${item.title}`;
                const statusColor =
                  item.statusLabel === 'Sold'
                    ? 'text-[#A8761E]'
                    : item.statusLabel === 'Under Contract'
                    ? 'text-amber-800'
                    : 'text-emerald-800';

                return (
                  <button
                    key={itemId}
                    type="button"
                    onClick={() => setLightboxItem(item)}
                  className="animate__animated animate__flipInX group text-left bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-slate-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2347]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <ResilientImage
                      src={item.image}
                      alt={item.title}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 right-3 w-9 h-9 rounded-lg bg-[#06152B]/80 text-white inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="p-5 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      <span className={statusColor}>{item.statusLabel}</span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="text-slate-500">{item.category}</span>
                    </div>
                    <h3 className="animate__animated animate__zoomOutLeft font-display text-2xl font-semibold text-[#0B2347]">
                      {item.title}
                    </h3>
                    <p className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                      <MapPin className="w-3.5 h-3.5 text-[#A8761E] shrink-0" />
                      <span>{item.location}</span>
                    </p>
                  </div>
                </button>
              );
            })
          )}
          </div>
        </div>
      </section>

      {/* Testimonials — 20 Realistic Client Stories Sliding Right to Left */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="animate__animated animate__zoomOutLeft font-display text-3xl sm:text-4xl font-extrabold text-[#0B2347] text-balance">
              What Our Clients Say
            </h2>
            <p className="text-base text-slate-600 mt-3">
              Verified experiences from homeowners, sellers, and investors across
              Chennai, Coimbatore, Madurai, and Trichy.
            </p>
          </div>
        </div>

        <TestimonialsSlider />
      </section>

      {/* Final CTA — Centered */}
      <section className="py-16 lg:py-20 bg-[#0B2347] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="animate__animated animate__zoomOutLeft font-display text-3xl sm:text-4xl font-extrabold text-white text-balance">
            Let Us Help You Write Your Success Story
          </h2>
          <p className="text-base text-slate-200 max-w-xl mx-auto">
            Whether you are ready to tour homes or want an honest property
            appraisal, our team is ready to guide you.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onOpenConsultation('consultation')}
              className="px-7 py-3.5 text-sm font-semibold text-[#0B2347] bg-[#DEB152] hover:bg-[#e8bf68] rounded-lg transition-colors whitespace-nowrap"
            >
              Start Your Property Journey
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#06152B]/90 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-lg bg-[#06152B]/80 text-white hover:bg-[#0B2347] inline-flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/10] bg-slate-900">
              <ResilientImage
                src={lightboxItem.image}
                alt={lightboxItem.title}
                fallbackTitle={lightboxItem.title}
                className="w-full h-full object-cover"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous gallery image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#06152B]/80 text-white hover:bg-[#0B2347] inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next gallery image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#06152B]/80 text-white hover:bg-[#0B2347] inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#A8761E] mb-1">
                  <span>{lightboxItem.statusLabel}</span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-slate-500">{lightboxItem.specs}</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#0B2347]">
                  {lightboxItem.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  {lightboxItem.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLightboxItem(null);
                  onOpenConsultation('consultation');
                }}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2347] hover:bg-[#133362] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Enquire About Similar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
