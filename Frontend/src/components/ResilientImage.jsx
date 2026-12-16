import { useState, useEffect } from 'react';
import { Building2, User } from 'lucide-react';
import { resolveImgUrl, DEFAULT_PROPERTY_IMG, DEFAULT_PORTRAIT_IMG } from '../utils/imageUrl.js';

export function ResilientImage({
  src,
  alt = 'Image',
  className = 'w-full h-full object-cover',
  fallbackTitle,
  type = 'property', // 'property' | 'portrait' | 'avatar'
}) {
  const defaultFallback =
    type === 'portrait' || type === 'avatar' ? DEFAULT_PORTRAIT_IMG : DEFAULT_PROPERTY_IMG;
  const initialResolved = resolveImgUrl(src, defaultFallback);
  const [imgSrc, setImgSrc] = useState(initialResolved);
  const [failedTwice, setFailedTwice] = useState(false);

  useEffect(() => {
    const resolved = resolveImgUrl(src, defaultFallback);
    setImgSrc(resolved);
    setFailedTwice(false);
  }, [src, defaultFallback]);

  const handleError = () => {
    if (imgSrc !== defaultFallback) {
      // Step 1: fallback to verified local static photo
      setImgSrc(defaultFallback);
    } else {
      // Step 2: if even static asset fails, render inline SVG icon
      setFailedTwice(true);
    }
  };

  if (failedTwice) {
    if (type === 'portrait' || type === 'avatar') {
      return (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full flex items-center justify-center bg-slate-200 text-slate-500"
        >
          <User className="w-1/2 h-1/2 text-slate-400" />
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0B2347] via-[#133362] to-[#0B2347] text-white/90 p-4 text-center"
      >
        <Building2 className="w-7 h-7 text-[#DEB152] mb-1" strokeWidth={1.5} />
        <span className="text-xs font-semibold tracking-wide truncate max-w-[90%]">
          {fallbackTitle || alt || 'NV Elite Property'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
    />
  );
}
