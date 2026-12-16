import { motion, AnimatePresence } from 'motion/react';
import { AGENCY_INFO } from '../data/realEstateData.js';

export function LogoIntroOverlay({ visible, onDismiss }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
          }}
          onClick={onDismiss}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
              onDismiss();
            }
          }}
          aria-label="Skip logo intro animation"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#06152B] text-white cursor-pointer select-none px-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.78, y: 18 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
            }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative p-5 rounded-3xl bg-white shadow-2xl shadow-black/40 logo-shimmer-track logo-shimmer-active">
              <img
                src={AGENCY_INFO.logoSrc}
                alt={AGENCY_INFO.brandFull}
                className="h-32 w-auto sm:h-40 object-contain"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { delay: 0.25, duration: 0.45 },
              }}
              className="mt-5 font-tagline italic text-2xl sm:text-3xl font-semibold tracking-wide text-[#DEB152]"
            >
              {AGENCY_INFO.tagline}
            </motion.p>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75, transition: { delay: 0.4 } }}
              className="mt-3 text-xs tracking-wider text-slate-300"
            >
              {AGENCY_INFO.brandFull} · {AGENCY_INFO.address} · Tap anywhere to continue
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
