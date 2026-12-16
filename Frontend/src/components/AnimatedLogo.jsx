import { useState } from 'react';
import { motion } from 'motion/react';
import { AGENCY_INFO } from '../data/realEstateData.js';

export function AnimatedLogo({
  className = '',
  imgClassName = 'h-10 w-auto object-contain',
  onClick,
}) {
  const [pulseKey, setPulseKey] = useState(0);

  return (
    <motion.div
      key={pulseKey}
      whileHover={{ scale: 1.07, rotate: -1.5 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
      onClick={() => {
        setPulseKey((k) => k + 1);
        onClick?.();
      }}
      className={`logo-shimmer-track rounded-xl bg-white/95 p-1 border border-slate-200/80 shadow-sm cursor-pointer ${className}`}
    >
      <img
        src={AGENCY_INFO.logoSrc}
        alt={AGENCY_INFO.brandFull}
        className={imgClassName}
      />
    </motion.div>
  );
}
