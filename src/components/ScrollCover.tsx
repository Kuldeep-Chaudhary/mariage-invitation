import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Language, weddingData } from '../data/weddingData';
import { PalaceSilhouette, ScrollRoller } from './Ornaments';
import { PetalCanvas } from './PetalCanvas';

interface ScrollCoverProps {
  lang: Language;
  isOpen: boolean;
  onStartOpen: () => void;
  onOpenComplete: () => void;
}

/**
 * Default landing screen featuring the royal indigo watercolor night sky,
 * palace silhouette, golden dust particles, and the rolled wooden parchment
 * scroll sealed with a crimson wax seal.
 *
 * On click, the seal breaks and the top & bottom wooden rollers glide apart,
 * smoothly unveiling the invitation canvas underneath.
 */
export const ScrollCover: React.FC<ScrollCoverProps> = ({
  lang,
  isOpen,
  onStartOpen,
  onOpenComplete,
}) => {
  const [unrolling, setUnrolling] = useState(false);
  const isHindi = lang === 'hi';

  const handleOpen = () => {
    if (unrolling || isOpen) return;
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(30);
      } catch {
        // Ignore if unsupported
      }
    }
    setUnrolling(true);
    onStartOpen();
    window.setTimeout(() => {
      onOpenComplete();
    }, 1150);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="scroll-cover"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
          className="fixed inset-0 z-40 overflow-hidden select-none"
          aria-label="Wedding invitation scroll cover"
        >
          {/* Top split curtain panel — rolls upward revealing the invite */}
          <motion.div
            animate={unrolling ? { y: '-105%' } : { y: '0%' }}
            transition={{ duration: 1.05, delay: 0.22, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-x-0 top-0 h-[50.5%] royal-indigo-bg overflow-hidden will-change-transform"
          >
            {/* Subtle warm top glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(245,190,91,0.14),transparent_65%)]" />
            {/* Moving wooden roller attached to the bottom lip of top half */}
            <motion.div
              animate={unrolling ? { opacity: 1, scaleX: 1.04 } : { opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[94%] max-w-[520px] pointer-events-none"
            >
              <ScrollRoller />
            </motion.div>
          </motion.div>

          {/* Bottom split curtain panel — rolls downward revealing the invite */}
          <motion.div
            animate={unrolling ? { y: '105%' } : { y: '0%' }}
            transition={{ duration: 1.05, delay: 0.22, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-x-0 bottom-0 h-[50.5%] royal-indigo-bg overflow-hidden will-change-transform"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(245,190,91,0.12),transparent_65%)]" />
            {/* Dark palace skyline at bottom edge */}
            <div className="absolute inset-x-0 bottom-0">
              <PalaceSilhouette color="#040d21" opacity={0.62} className="h-32 sm:h-44 md:h-56" />
            </div>
            {/* Moving wooden roller attached to the top lip of bottom half */}
            <motion.div
              animate={unrolling ? { opacity: 1, scaleX: 1.04 } : { opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute -top-3 left-1/2 -translate-x-1/2 w-[94%] max-w-[520px] pointer-events-none"
            >
              <ScrollRoller />
            </motion.div>
          </motion.div>

          {/* Golden dust particles across closed cover */}
          {!unrolling && <PetalCanvas mode="cover" />}

          {/* Center Interactive Scroll Bundle & Typography */}
          <div className="relative z-10 flex flex-col items-center justify-center w-full h-full px-6 text-center">
            {/* Heading & subtitle */}
            <motion.div
              animate={unrolling ? { opacity: 0, y: -38 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
              className="mb-8 sm:mb-10"
            >
              <h1
                className={`text-3xl sm:text-4xl md:text-5xl text-[#f5ca6b] tracking-wide drop-shadow-[0_2px_18px_rgba(245,190,91,0.35)] ${
                  isHindi ? 'font-hindiDisplay' : 'font-englishDisplay font-bold italic'
                }`}
              >
                {weddingData.cover.welcomeHeading[lang]}
              </h1>
              <p
                className={`mt-2.5 text-sm sm:text-base md:text-lg text-amber-100/85 italic tracking-wide ${
                  isHindi ? 'font-hindiBody' : 'font-englishDisplay text-lg sm:text-xl'
                }`}
              >
                {weddingData.cover.subtitle[lang]}
              </p>
            </motion.div>

            {/* Interactive Scroll Bundle with Wax Seal */}
            <motion.button
              type="button"
              onClick={handleOpen}
              whileHover={unrolling ? {} : { scale: 1.03 }}
              whileTap={unrolling ? {} : { scale: 0.97 }}
              aria-label={weddingData.cover.tapPrompt[lang]}
              className="group relative flex flex-col items-center justify-center w-full max-w-[330px] sm:max-w-[400px] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-2xl py-4"
            >
              {/* Soft golden aura behind the bundle */}
              <motion.div
                animate={
                  unrolling
                    ? { scale: 1.8, opacity: 0 }
                    : { scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }
                }
                transition={
                  unrolling
                    ? { duration: 0.45 }
                    : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
                }
                className="pointer-events-none absolute w-48 h-24 rounded-full bg-amber-300/20 blur-2xl"
              />

              {/* Top & Bottom tightly rolled wooden cylinders */}
              <motion.div
                animate={unrolling ? { y: -220, opacity: 0, scaleX: 1.15 } : { y: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.18, ease: [0.65, 0, 0.35, 1] }}
                className="w-full"
              >
                <ScrollRoller />
              </motion.div>
              <motion.div
                animate={unrolling ? { y: 220, opacity: 0, scaleX: 1.15 } : { y: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.18, ease: [0.65, 0, 0.35, 1] }}
                className="w-full -mt-1"
              >
                <ScrollRoller />
              </motion.div>

              {/* Crimson silk ribbon vertical band + forked tails */}
              <motion.div
                animate={unrolling ? { scaleY: 0.2, opacity: 0 } : { scaleY: 1, opacity: 1 }}
                transition={{ duration: 0.32, ease: 'easeIn' }}
                className="pointer-events-none absolute top-1/2 -translate-y-1/2 flex flex-col items-center"
              >
                {/* Top ribbon loop */}
                <div className="w-9 sm:w-10 h-16 sm:h-[76px] -mt-1 rounded-t-sm bg-gradient-to-r from-[#680b1f] via-[#a61735] to-[#5e091b] shadow-[0_6px_16px_rgba(0,0,0,0.45)] border-x border-[#d4942a]/35" />
                {/* Bottom notched ribbon tails */}
                <div
                  className="w-9 sm:w-10 h-12 -mt-2 bg-gradient-to-r from-[#680b1f] via-[#a61735] to-[#5e091b] shadow-lg"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%)',
                  }}
                />
              </motion.div>

              {/* Center Wax Seal */}
              <motion.div
                animate={
                  unrolling
                    ? { scale: [1, 1.28, 0.6], rotate: [0, -8, 12], opacity: [1, 0.9, 0] }
                    : { scale: [1, 1.045, 1] }
                }
                transition={
                  unrolling
                    ? { duration: 0.38, ease: 'easeOut' }
                    : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
                }
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
              >
                {/* Outer pulsing ring hint */}
                {!unrolling && (
                  <span className="pointer-events-none absolute -inset-2 rounded-full border border-amber-300/40 animate-ping-slow" />
                )}
                <div
                  className="relative flex items-center justify-center w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full shadow-[0_8px_22px_rgba(20,2,8,0.72),inset_0_2px_6px_rgba(255,180,190,0.35),inset_0_-4px_8px_rgba(65,5,18,0.75)] transition-transform duration-300 group-hover:scale-105"
                  style={{
                    background:
                      'radial-gradient(circle at 35% 30%, #d42a4a 0%, #9b132f 48%, #5e081a 100%)',
                    borderRadius: '48% 52% 49% 51% / 51% 48% 52% 49%',
                  }}
                >
                  {/* Embossed inner wax ring */}
                  <div className="flex items-center justify-center w-12 h-12 sm:w-[56px] sm:h-[56px] rounded-full border border-[#f5c878]/50 shadow-[inset_0_2px_5px_rgba(0,0,0,0.45)]">
                    <span className="font-englishDisplay font-bold text-sm sm:text-base tracking-widest text-[#fae1a5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
                      {weddingData.monogram}
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.button>

            {/* Tap prompt text */}
            <motion.div
              animate={unrolling ? { opacity: 0, y: 24 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-8 sm:mt-10 flex flex-col items-center"
            >
              <span
                className={`text-sm sm:text-base tracking-wider text-amber-100/90 ${
                  isHindi ? 'font-hindiBody' : 'font-englishBody uppercase text-xs tracking-[0.24em]'
                }`}
              >
                {unrolling ? weddingData.cover.openingText[lang] : weddingData.cover.tapPrompt[lang]}
              </span>
              <span className="mt-2 h-[1px] w-12 bg-gradient-to-r from-transparent via-amber-300/70 to-transparent" />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
