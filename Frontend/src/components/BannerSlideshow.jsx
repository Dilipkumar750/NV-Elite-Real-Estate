import { useEffect, useState } from 'react';
import { ResilientImage } from './ResilientImage.jsx';

export function BannerSlideshow({
  slides,
  intervalMs = 4200,
  overlayClassName = 'bg-gradient-to-b from-[#06152B]/40 via-[#06152B]/30 to-[#06152B]/60',
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [slides.length, intervalMs]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="flex w-full h-full transition-transform duration-1000 ease-in-out will-change-transform"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {slides.map((slide, idx) => (
          <div key={`${slide.src}-${idx}`} className="w-full h-full shrink-0">
            <ResilientImage
              src={slide.src}
              alt={slide.alt}
              className="w-full h-full object-cover opacity-95"
            />
          </div>
        ))}
      </div>
      <div aria-hidden="true" className={`absolute inset-0 ${overlayClassName}`} />
    </div>
  );
}
