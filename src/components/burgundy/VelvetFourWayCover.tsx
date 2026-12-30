import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import velvetCoverImg from '../../assets/velvet_cover.jpg';
import { weddingData } from '../../data/weddingData';

interface VelvetFourWayCoverProps {
  isOpen: boolean;
  onStartOpen: () => void;
  onOpenComplete: () => void;
}

/**
 * Sequential 4-Layer Gold-Piped Burgundy Velvet Cover (inspired by `2.mov`):
 * - Uses full-resolution sharp crimson velvet artwork + crisp vector antique-gold
 *   scalloped flap piping, baroque crown crest, and botanical filigree accents.
 * - Fixed dead-center `M&S` monogram inside the pearl & gold scalloped wax seal.
 * - Opens ONE LAYER AT A TIME:
 *     1) Seal unlocks (0.0s)
 *     2) Top scalloped flap peels up (0.20s)
 *     3) Left drape sweeps out (0.56s)
 *     4) Right drape sweeps out (0.78s)
 *     5) Bottom fold glides down with golden burst (1.04s)
 */
export const VelvetFourWayCover: React.FC<VelvetFourWayCoverProps> = ({
  isOpen,
  onStartOpen,
  onOpenComplete,
}) => {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening || isOpen) return;
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(32);
      } catch {
        // ignore
      }
    }
    setOpening(true);
    onStartOpen();
    window.setTimeout(() => onOpenComplete(), 1950);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="burgundy-sequential-cover"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.48, ease: 'easeOut' } }}
          style={{ perspective: 1500 }}
          className="fixed inset-0 z-50 overflow-hidden select-none bg-[#23050e]"
          aria-label="Wedding invitation cover"
        >
          {/* Warm golden-ivory light flare blooming from center as layers peel apart */}
          <motion.div
            animate={
              opening
                ? { opacity: [0, 0, 0.85, 1, 0], scale: [0.3, 0.5, 1.35, 2.3, 2.8] }
                : { opacity: 0, scale: 0.3 }
            }
            transition={{ duration: 1.85, times: [0, 0.25, 0.55, 0.8, 1], ease: 'easeOut' }}
            className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center"
          >
            <div className="w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(255,246,220,0.98)_0%,rgba(235,198,125,0.68)_36%,rgba(74,13,31,0)_72%)] blur-xl" />
          </motion.div>

          {/* Shared gold gradient defs for crisp vector filigree */}
          <svg className="absolute w-0 h-0" aria-hidden="true">
            <defs>
              <linearGradient id="coverGoldLine" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8d621e" />
                <stop offset="32%" stopColor="#f5de9c" />
                <stop offset="56%" stopColor="#fff6d6" />
                <stop offset="82%" stopColor="#c99640" />
                <stop offset="100%" stopColor="#7c5215" />
              </linearGradient>
            </defs>
          </svg>

          {/* ===== LAYER 4 (BACKMOST): BOTTOM FOLD — Drops down LAST (delay 1.02s) ===== */}
          <motion.div
            animate={
              opening
                ? { y: '108%', scale: 1.08, rotateX: -20, opacity: 0.2 }
                : { y: '0%', scale: 1, rotateX: 0, opacity: 1 }
            }
            transition={{ duration: 0.86, delay: 1.02, ease: [0.68, 0, 0.28, 1] }}
            style={{ clipPath: 'polygon(-1% 101%, 101% 101%, 50% 49%)' }}
            className="absolute inset-0 z-[21] will-change-transform"
          >
            <img
              src={velvetCoverImg}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-center contrast-[1.06] saturate-[1.08]"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_28%,rgba(18,2,7,0.42)_100%)]" />
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              <line x1="0" y1="100" x2="50" y2="49.5" stroke="url(#coverGoldLine)" strokeWidth="0.45" opacity="0.88" />
              <line x1="100" y1="100" x2="50" y2="49.5" stroke="url(#coverGoldLine)" strokeWidth="0.45" opacity="0.88" />
            </svg>
          </motion.div>

          {/* ===== LAYER 3: RIGHT DRAPE — Sweeps out THIRD (delay 0.74s) ===== */}
          <motion.div
            animate={
              opening
                ? { x: '108%', scale: 1.08, rotateY: -22, opacity: 0.18 }
                : { x: '0%', scale: 1, rotateY: 0, opacity: 1 }
            }
            transition={{ duration: 0.82, delay: 0.74, ease: [0.68, 0, 0.28, 1] }}
            style={{ clipPath: 'polygon(101% -1%, 101% 101%, 49% 50%)' }}
            className="absolute inset-0 z-[22] will-change-transform"
          >
            <img
              src={velvetCoverImg}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-center contrast-[1.06] saturate-[1.08]"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_28%,rgba(18,2,7,0.4)_100%)]" />
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              <line x1="100" y1="0" x2="49.5" y2="50" stroke="url(#coverGoldLine)" strokeWidth="0.45" opacity="0.9" />
              <line x1="100" y1="100" x2="49.5" y2="50" stroke="url(#coverGoldLine)" strokeWidth="0.4" opacity="0.8" />
            </svg>
            {/* Delicate antique-gold botanical sprig along right side */}
            <svg
              viewBox="0 0 120 220"
              className="pointer-events-none absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-24 sm:w-32 h-auto opacity-85 drop-shadow-[0_4px_10px_rgba(0,0,0,0.65)]"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M110 190 C84 146 68 92 42 28"
                stroke="url(#coverGoldLine)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path d="M84 148 C68 144 58 134 62 124 C74 128 84 138 84 148 Z" stroke="url(#coverGoldLine)" strokeWidth="1.2" fill="#e8c882" fillOpacity="0.25" />
              <path d="M72 114 C84 102 96 98 102 108 C94 118 82 120 72 114 Z" stroke="url(#coverGoldLine)" strokeWidth="1.2" fill="#e8c882" fillOpacity="0.25" />
              <path d="M60 80 C44 78 36 68 42 58 C54 62 62 72 60 80 Z" stroke="url(#coverGoldLine)" strokeWidth="1.2" fill="#e8c882" fillOpacity="0.25" />
              <circle cx="42" cy="28" r="3" fill="#f7e3a8" />
            </svg>
          </motion.div>

          {/* ===== LAYER 2: LEFT DRAPE — Sweeps out SECOND (delay 0.50s) ===== */}
          <motion.div
            animate={
              opening
                ? { x: '-108%', scale: 1.08, rotateY: 22, opacity: 0.18 }
                : { x: '0%', scale: 1, rotateY: 0, opacity: 1 }
            }
            transition={{ duration: 0.82, delay: 0.5, ease: [0.68, 0, 0.28, 1] }}
            style={{ clipPath: 'polygon(-1% -1%, -1% 101%, 51% 50%)' }}
            className="absolute inset-0 z-[23] will-change-transform"
          >
            <img
              src={velvetCoverImg}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-center contrast-[1.06] saturate-[1.08]"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_28%,rgba(18,2,7,0.4)_100%)]" />
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              <line x1="0" y1="0" x2="50.5" y2="50" stroke="url(#coverGoldLine)" strokeWidth="0.45" opacity="0.9" />
              <line x1="0" y1="100" x2="50.5" y2="50" stroke="url(#coverGoldLine)" strokeWidth="0.4" opacity="0.8" />
            </svg>
            {/* Mirrored antique-gold botanical sprig along left side */}
            <svg
              viewBox="0 0 120 220"
              className="pointer-events-none absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-24 sm:w-32 h-auto opacity-85 -scale-x-100 drop-shadow-[0_4px_10px_rgba(0,0,0,0.65)]"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M110 190 C84 146 68 92 42 28"
                stroke="url(#coverGoldLine)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path d="M84 148 C68 144 58 134 62 124 C74 128 84 138 84 148 Z" stroke="url(#coverGoldLine)" strokeWidth="1.2" fill="#e8c882" fillOpacity="0.25" />
              <path d="M72 114 C84 102 96 98 102 108 C94 118 82 120 72 114 Z" stroke="url(#coverGoldLine)" strokeWidth="1.2" fill="#e8c882" fillOpacity="0.25" />
              <path d="M60 80 C44 78 36 68 42 58 C54 62 62 72 60 80 Z" stroke="url(#coverGoldLine)" strokeWidth="1.2" fill="#e8c882" fillOpacity="0.25" />
              <circle cx="42" cy="28" r="3" fill="#f7e3a8" />
            </svg>
          </motion.div>

          {/* ===== LAYER 1 (TOPMOST): SCALLOPED GOLD-PIPED TOP FLAP — Opens FIRST (delay 0.18s) ===== */}
          <motion.div
            animate={
              opening
                ? { y: '-110%', rotateX: 38, scale: 1.06, opacity: 0.15 }
                : { y: '0%', rotateX: 0, scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.78, delay: 0.18, ease: [0.64, 0, 0.28, 1] }}
            style={{
              transformOrigin: 'top center',
              clipPath: 'polygon(-1% -1%, 101% -1%, 100% 6%, 80% 21%, 50% 51%, 20% 21%, 0% 6%)',
            }}
            className="absolute inset-0 z-[24] drop-shadow-[0_18px_28px_rgba(0,0,0,0.62)] will-change-transform"
          >
            <img
              src={velvetCoverImg}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-center contrast-[1.08] brightness-[1.04] saturate-[1.08]"
            />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_18%,rgba(255,220,170,0.12)_0%,rgba(20,2,8,0.34)_100%)]" />
            {/* Crisp raised antique-gold metallic piping outlining the scalloped top flap */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              <path
                d="M0 6 L20 21 L50 50.6 L80 21 L100 6"
                fill="none"
                stroke="url(#coverGoldLine)"
                strokeWidth="0.65"
                strokeLinejoin="round"
              />
              <path
                d="M0 4.6 L20.5 19.6 L50 48.6 L79.5 19.6 L100 4.6"
                fill="none"
                stroke="#fff4d1"
                strokeWidth="0.2"
                opacity="0.6"
              />
            </svg>
          </motion.div>

          {/* Top Ornate Baroque Gold Crest & Subtitle */}
          <motion.div
            animate={opening ? { opacity: 0, y: -32 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.36 }}
            className="pointer-events-none absolute top-9 sm:top-12 inset-x-0 z-30 flex flex-col items-center px-6 text-center"
          >
            <svg
              viewBox="0 0 160 44"
              className="w-36 sm:w-44 h-auto drop-shadow-[0_3px_10px_rgba(0,0,0,0.7)]"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M80 4 C86 14 96 18 112 20 C98 22 90 28 84 36 C82 32 80 30 80 30 C80 30 78 32 76 36 C70 28 62 22 48 20 C64 18 74 14 80 4 Z"
                fill="url(#coverGoldLine)"
                stroke="#fff2c8"
                strokeWidth="0.6"
              />
              <path
                d="M14 24 C34 24 44 18 52 12 M146 24 C126 24 116 18 108 12"
                stroke="url(#coverGoldLine)"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <circle cx="80" cy="19" r="3.2" fill="#fff7dc" />
              <circle cx="14" cy="24" r="1.8" fill="#f2d58b" />
              <circle cx="146" cy="24" r="1.8" fill="#f2d58b" />
            </svg>
            <p className="mt-1.5 font-englishBody uppercase text-[9px] sm:text-[10px] tracking-[0.34em] text-[#f5e1b3] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              {weddingData.editorial.heroSubtitle}
            </p>
          </motion.div>

          {/* CENTER ORNATE BAROQUE PEARL & GOLD WAX SEAL (`M & S` PERFECTLY CENTERED!) */}
          <div className="relative z-30 flex flex-col items-center justify-center w-full h-full pointer-events-none">
            <motion.button
              type="button"
              onClick={handleOpen}
              whileHover={opening ? {} : { scale: 1.06 }}
              whileTap={opening ? {} : { scale: 0.94 }}
              aria-label="Tap the seal to open wedding invitation"
              className="pointer-events-auto relative flex items-center justify-center w-36 h-36 sm:w-44 sm:h-44 rounded-full focus:outline-none"
            >
              {!opening && (
                <>
                  <span className="pointer-events-none absolute inset-1 rounded-full border border-[#f5d895]/55 animate-ping-slow" />
                  <span className="pointer-events-none absolute -inset-2 rounded-full bg-[#e8c882]/18 blur-xl" />
                </>
              )}

              <motion.div
                animate={
                  opening
                    ? { scale: [1, 1.18, 0.5], rotate: [0, -6, 10], opacity: [1, 1, 0] }
                    : { scale: [1, 1.03, 1] }
                }
                transition={
                  opening
                    ? { duration: 0.36, ease: 'easeOut' }
                    : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
                }
                className="relative flex items-center justify-center w-32 h-32 sm:w-36 sm:h-36"
              >
                <svg
                  viewBox="0 0 140 140"
                  className="absolute inset-0 w-full h-full drop-shadow-[0_16px_32px_rgba(0,0,0,0.8)]"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="sealGoldV2" cx="35%" cy="28%" r="72%">
                      <stop offset="0%" stopColor="#fff7dc" />
                      <stop offset="48%" stopColor="#d4aa58" />
                      <stop offset="100%" stopColor="#724d14" />
                    </radialGradient>
                    <radialGradient id="sealPearlV2" cx="38%" cy="30%" r="72%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="68%" stopColor="#f5ece0" />
                      <stop offset="100%" stopColor="#d5be9e" />
                    </radialGradient>
                  </defs>
                  {/* Top & bottom baroque finials */}
                  <path d="M70 1 L77 14 L85 13 L78 22 L62 22 L55 13 L63 14 Z" fill="url(#sealGoldV2)" />
                  <path d="M70 139 L77 126 L85 127 L78 118 L62 118 L55 127 L63 126 Z" fill="url(#sealGoldV2)" />
                  {/* Scalloped 16-petal gold rim */}
                  {Array.from({ length: 16 }).map((_, i) => {
                    const angle = (i * 360) / 16;
                    return (
                      <circle
                        key={i}
                        cx={70 + 49 * Math.cos((angle * Math.PI) / 180)}
                        cy={70 + 49 * Math.sin((angle * Math.PI) / 180)}
                        r="9"
                        fill="url(#sealGoldV2)"
                      />
                    );
                  })}
                  <circle cx="70" cy="70" r="50" fill="url(#sealGoldV2)" />
                  <circle cx="70" cy="70" r="43" fill="url(#sealPearlV2)" />
                  <circle
                    cx="70"
                    cy="70"
                    r="38"
                    fill="none"
                    stroke="#c8a15a"
                    strokeWidth="0.9"
                    strokeDasharray="2 2.5"
                    opacity="0.85"
                  />
                  {/* Four tiny cardinal pearl studs */}
                  {[
                    [70, 22],
                    [70, 118],
                    [22, 70],
                    [118, 70],
                  ].map(([cx, cy], idx) => (
                    <circle key={idx} cx={cx} cy={cy} r="3" fill="#ffffff" stroke="#b99044" strokeWidth="0.7" />
                  ))}
                </svg>

                {/* Crisp, perfectly centered monogram (zero edge overflow!) */}
                <span className="relative z-10 flex items-center justify-center w-[72px] h-[72px] font-coutureScript text-[2.05rem] sm:text-[2.35rem] leading-none text-[#5c1428] tracking-[-0.04em] pr-1">
                  {weddingData.couple.brideFirst.en[0]}
                  <span className="text-[1.45rem] sm:text-[1.65rem] text-[#b68d46] mx-0.5">&amp;</span>
                  {weddingData.couple.groomFirst.en[0]}
                </span>
              </motion.div>
            </motion.button>

            <motion.p
              animate={opening ? { opacity: 0, y: 18 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-4 font-englishBody uppercase text-[10px] sm:text-[11px] tracking-[0.38em] text-[#f7e7c2] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]"
            >
              Tap to Open
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
