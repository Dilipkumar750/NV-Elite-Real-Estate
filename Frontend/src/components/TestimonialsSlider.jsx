import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Quote, Star } from 'lucide-react';
import { ResilientImage } from './ResilientImage.jsx';
import { api } from '../services/api.js';

const CARD_THEMES = [
  { surface: 'bg-gradient-to-br from-[#0B2347] via-[#133A73] to-[#1D4ED8] border-[#1E40AF] text-white', heading: 'text-white', quoteText: 'text-slate-100', quoteIcon: 'text-[#FBBF24]', divider: 'border-white/20', authorName: 'text-white', authorMeta: 'text-sky-100', avatarRing: 'ring-[#FBBF24]', starColor: 'text-[#FBBF24] fill-[#FBBF24]' },
  { surface: 'bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7] to-[#FDE68A] border-[#F59E0B]/40 text-[#451A03]', heading: 'text-[#78350F]', quoteText: 'text-[#451A03]/90', quoteIcon: 'text-[#B45309]', divider: 'border-[#B45309]/20', authorName: 'text-[#451A03]', authorMeta: 'text-[#92400E]', avatarRing: 'ring-[#D97706]', starColor: 'text-[#D97706] fill-[#D97706]' },
  { surface: 'bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#0D9488] border-[#059669] text-white', heading: 'text-white', quoteText: 'text-emerald-50', quoteIcon: 'text-[#FDE68A]', divider: 'border-white/20', authorName: 'text-white', authorMeta: 'text-emerald-100', avatarRing: 'ring-[#A7F3D0]', starColor: 'text-[#FCD34D] fill-[#FCD34D]' },
  { surface: 'bg-gradient-to-br from-[#FFF1F2] via-[#FFE4E6] to-[#FECDD3] border-[#FB7185]/45 text-[#881337]', heading: 'text-[#881337]', quoteText: 'text-[#881337]/90', quoteIcon: 'text-[#E11D48]', divider: 'border-[#BE123C]/15', authorName: 'text-[#881337]', authorMeta: 'text-[#9F1239]', avatarRing: 'ring-[#E11D48]', starColor: 'text-[#E11D48] fill-[#E11D48]' },
  { surface: 'bg-gradient-to-br from-[#312E81] via-[#4338CA] to-[#6D28D9] border-[#5B21B6] text-white', heading: 'text-white', quoteText: 'text-indigo-50', quoteIcon: 'text-[#FCD34D]', divider: 'border-white/20', authorName: 'text-white', authorMeta: 'text-indigo-100', avatarRing: 'ring-[#C4B5FD]', starColor: 'text-[#FCD34D] fill-[#FCD34D]' },
  { surface: 'bg-gradient-to-br from-[#ECFEFF] via-[#CCFBF1] to-[#D1FAE5] border-[#14B8A6]/40 text-[#0F172A]', heading: 'text-[#0F766E]', quoteText: 'text-slate-700', quoteIcon: 'text-[#0D9488]', divider: 'border-[#0F766E]/15', authorName: 'text-[#0F172A]', authorMeta: 'text-[#115E59]', avatarRing: 'ring-[#0D9488]', starColor: 'text-[#D97706] fill-[#D97706]' },
];

export function TestimonialsSlider() {
  const trackRef  = useRef(null);
  const offsetRef = useRef(0);
  const [isPaused, setIsPaused]   = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // ── Dynamic data from MongoDB (Admin-created only) ───────────────────────
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    api.getTestimonials()
      .then((data) => {
        setTestimonials(Array.isArray(data) ? data : []);
      })
      .catch(() => setTestimonials([]));
  }, []);

  const items = testimonials.length > 0 ? [...testimonials, ...testimonials] : [];

  // ── Auto-scroll ───────────────────────────────────────────────────────────
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let frameId = 0;
    const step = () => {
      const el = trackRef.current;
      if (el && !isPaused && !isHovered) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          offsetRef.current += 0.72;
          if (offsetRef.current >= halfWidth) offsetRef.current -= halfWidth;
          el.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
        }
      }
      frameId = window.requestAnimationFrame(step);
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [isPaused, isHovered]);

  const nudgeSlide = (delta) => {
    const el = trackRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    if (halfWidth <= 0) return;
    let next = offsetRef.current + delta;
    if (next < 0) next += halfWidth;
    if (next >= halfWidth) next -= halfWidth;
    offsetRef.current = next;
    el.style.transform = `translate3d(-${next}px, 0, 0)`;
  };

  if (testimonials.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-8 text-center bg-white border border-dashed border-slate-200 rounded-2xl">
        <p className="text-slate-500 font-medium text-sm">
          No client stories added yet. Stories added in the Admin Panel will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Controls Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm font-semibold text-[#0B2347] tabular-nums">
          {testimonials.length} Verified Client Stories · Hover any card to pause
        </p>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => nudgeSlide(-390)} aria-label="Previous testimonial" className="w-9 h-9 rounded-lg border border-slate-300 bg-white hover:border-[#0B2347] text-[#0B2347] inline-flex items-center justify-center transition-colors shadow-xs">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button type="button" onClick={() => setIsPaused((p) => !p)} aria-label={isPaused ? 'Resume sliding' : 'Pause sliding'} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:border-[#0B2347] text-xs font-semibold text-[#0B2347] transition-colors whitespace-nowrap shadow-xs">
            {isPaused ? <><Play className="w-3.5 h-3.5" /><span>Play</span></> : <><Pause className="w-3.5 h-3.5" /><span>Pause</span></>}
          </button>
          <button type="button" onClick={() => nudgeSlide(390)} aria-label="Next testimonial" className="w-9 h-9 rounded-lg border border-slate-300 bg-white hover:border-[#0B2347] text-[#0B2347] inline-flex items-center justify-center transition-colors shadow-xs">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Sliding Track */}
      <div
        className="relative overflow-hidden py-2"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
      >
        <div ref={trackRef} className="flex items-stretch gap-6 pl-4 sm:pl-6 lg:pl-8 will-change-transform">
          {items.map((item, idx) => {
            const theme = CARD_THEMES[idx % CARD_THEMES.length];
            return (
              <article
                key={`${item._id || item.id}-${idx}`}
                className={`animate__animated animate__flipInX w-[315px] sm:w-[375px] shrink-0 rounded-2xl border overflow-hidden shadow-md flex flex-col text-left transition-transform duration-200 hover:-translate-y-0.5 ${theme.surface}`}
              >
                {/* Property Photo */}
                <div className="relative h-44 w-full overflow-hidden bg-slate-900 shrink-0">
                  <ResilientImage
                    src={item.image}
                    alt={`${item.transactionType || 'Property'} · ${item.neighborhood || 'Coimbatore'}`}
                    fallbackTitle={item.neighborhood}
                    type="property"
                    className="w-full h-full object-cover"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-white truncate drop-shadow-sm">{item.transactionType || item.neighborhood}</span>
                    <div className="flex items-center gap-0.5 shrink-0" aria-label="5 out of 5 stars">
                      {[0,1,2,3,4].map((i) => <Star key={i} className="w-3.5 h-3.5 text-[#FBBF24] fill-[#FBBF24]" />)}
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <Quote className={`w-5 h-5 shrink-0 ${theme.quoteIcon}`} strokeWidth={1.75} />
                      <div className="flex items-center gap-0.5" aria-hidden="true">
                        {[0,1,2,3,4].map((i) => <Star key={i} className={`w-3 h-3 ${theme.starColor}`} />)}
                      </div>
                    </div>
                    <h3 className={`font-display text-lg font-bold leading-snug mb-2 ${theme.heading}`}>{item.heading}</h3>
                    <blockquote className={`text-sm leading-relaxed ${theme.quoteText}`}>"{item.quote}"</blockquote>
                  </div>

                  {/* Client Portrait */}
                  <div className={`pt-4 mt-4 border-t flex items-center gap-3 ${theme.divider}`}>
                    <div className={`w-11 h-11 rounded-full overflow-hidden ring-2 shrink-0 bg-slate-200 ${theme.avatarRing}`}>
                      <ResilientImage
                        src={item.clientPhoto}
                        alt={item.clientName}
                        fallbackTitle={item.clientName}
                        type="portrait"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className={`text-sm font-bold truncate ${theme.authorName}`}>{item.clientName}</div>
                      <div className={`text-xs font-medium truncate ${theme.authorMeta}`}>{item.clientRole} · {item.neighborhood}</div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
