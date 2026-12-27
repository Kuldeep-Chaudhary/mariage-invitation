import React from 'react';
import { motion } from 'framer-motion';

/**
 * Colorful Rajasthani Toran (bunting) garland along the top of the invite.
 */
export const ToranGarland: React.FC = () => {
  const colors = ['#e67e17', '#b51754', '#166534', '#152e64', '#eab308'];
  const count = 24;
  const w = 1440;
  const flagW = w / count;

  return (
    <div className="pointer-events-none select-none w-full overflow-hidden leading-none" aria-hidden="true">
      {/* Top royal maroon ribbon border */}
      <div className="h-2.5 w-full bg-gradient-to-r from-[#881337] via-[#b51754] to-[#881337] shadow-sm" />
      <svg
        viewBox={`0 0 ${w} 94`}
        preserveAspectRatio="xMidYMin slice"
        className="block w-full h-14 sm:h-16 md:h-20 drop-shadow-[0_4px_6px_rgba(92,22,42,0.16)]"
      >
        {/* Subtle gold string line */}
        <line x1="0" y1="2" x2={w} y2="2" stroke="#d4942a" strokeWidth="2.5" />
        {Array.from({ length: count }).map((_, i) => {
          const x = i * flagW;
          const midX = x + flagW / 2;
          const color = colors[i % colors.length];
          const tasselColor = colors[(i + 2) % colors.length];
          const isAlt = i % 2 === 0;
          return (
            <g key={i}>
              <polygon
                points={`${x + 3},2 ${x + flagW - 3},2 ${midX},66`}
                fill={color}
                stroke="#f5be5b"
                strokeWidth="0.9"
              />
              {/* Mirror-work dot inside triangle */}
              <circle cx={midX} cy="26" r={isAlt ? '5.5' : '4.5'} fill="#fef3c7" opacity="0.92" />
              <circle cx={midX} cy="26" r="2.2" fill={isAlt ? color : '#d4942a'} opacity="0.65" />
              {/* Tiny hanging bead & tassel */}
              <line x1={midX} y1="66" x2={midX} y2="75" stroke="#d4942a" strokeWidth="1.2" />
              <circle cx={midX} cy="75" r="2.4" fill="#f5be5b" />
              <polygon
                points={`${midX},77 ${midX - 4.5},90 ${midX + 4.5},90`}
                fill={tasselColor}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * Rajasthani Fort / Palace skyline silhouette used on cover (dark) and hero (soft pastel).
 */
export const PalaceSilhouette: React.FC<{
  className?: string;
  color?: string;
  opacity?: number;
}> = ({ className = '', color = '#061229', opacity = 0.55 }) => (
  <svg
    viewBox="0 0 1200 210"
    preserveAspectRatio="xMidYMax slice"
    className={`w-full pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <g fill={color} opacity={opacity}>
      {/* Left fort rampart */}
      <rect x="0" y="135" width="120" height="75" />
      <rect x="10" y="122" width="14" height="13" />
      <rect x="34" y="122" width="14" height="13" />
      <rect x="58" y="122" width="14" height="13" />
      <rect x="82" y="122" width="14" height="13" />

      {/* Left slender minaret */}
      <rect x="115" y="78" width="28" height="132" />
      <path d="M111 78 Q129 36 147 78 Z" />
      <rect x="128" y="34" width="2" height="16" />

      {/* Secondary dome tower */}
      <rect x="155" y="112" width="90" height="98" />
      <path d="M168 112 Q200 68 232 112 Z" />
      <circle cx="200" cy="65" r="4" />

      {/* Connecting scalloped wall */}
      <rect x="245" y="128" width="115" height="82" />
      <path d="M260 128 L260 116 L274 116 L274 128 L290 128 L290 116 L304 116 L304 128 L320 128 L320 116 L334 116 L334 128 Z" />

      {/* Tall left-center chhatri pavilion */}
      <rect x="360" y="96" width="54" height="114" />
      <rect x="368" y="72" width="38" height="24" fill="none" stroke={color} strokeWidth="5" />
      <path d="M358 72 Q387 28 416 72 Z" />
      <rect x="386" y="24" width="2.5" height="18" />

      {/* Center grand palace complex */}
      <rect x="430" y="108" width="230" height="102" />
      {/* Center twin domes */}
      <path d="M448 108 Q478 62 508 108 Z" />
      <rect x="477" y="59" width="2" height="12" />
      <path d="M518 108 Q545 50 572 108 Z" />
      <rect x="544" y="45" width="2.5" height="16" />
      <path d="M582 108 Q612 62 642 108 Z" />
      <rect x="611" y="59" width="2" height="12" />

      {/* Center arched windows cut softly via slight lighter tone? Keep pure silhouette */}
      <rect x="660" y="132" width="100" height="78" />
      <path d="M674 132 L674 120 L686 120 L686 132 L700 132 L700 120 L712 120 L712 132 L726 132 L726 120 L738 120 L738 132 Z" />

      {/* Tall right-center chhatri */}
      <rect x="760" y="88" width="60" height="122" />
      <rect x="769" y="64" width="42" height="24" fill="none" stroke={color} strokeWidth="5" />
      <path d="M757 64 Q790 16 823 64 Z" />
      <rect x="789" y="12" width="2.5" height="18" />

      {/* Right domed hall */}
      <rect x="836" y="114" width="128" height="96" />
      <path d="M852 114 Q900 58 948 114 Z" />
      <circle cx="900" cy="54" r="4.5" />

      {/* Right minaret */}
      <rect x="975" y="72" width="32" height="138" />
      <path d="M971 72 Q991 28 1011 72 Z" />
      <rect x="990" y="24" width="2" height="16" />

      {/* Far right rampart */}
      <rect x="1007" y="128" width="193" height="82" />
      <rect x="1020" y="115" width="14" height="13" />
      <rect x="1044" y="115" width="14" height="13" />
      <rect x="1068" y="115" width="14" height="13" />
      <rect x="1092" y="115" width="14" height="13" />
      <path d="M1120 128 Q1152 84 1184 128 Z" />
    </g>
  </svg>
);

/**
 * Delicate gold ornamental flourish for section corners.
 */
export const CornerFlourish: React.FC<{ className?: string; flipX?: boolean }> = ({
  className = '',
  flipX = false,
}) => (
  <svg
    viewBox="0 0 110 110"
    className={`pointer-events-none select-none ${flipX ? '-scale-x-100' : ''} ${className}`}
    fill="none"
    aria-hidden="true"
  >
    <path d="M6 12 H96 M96 12 V96" stroke="#d97706" strokeWidth="1.2" opacity="0.55" />
    <path
      d="M96 20 C72 22 52 38 44 64 C40 46 32 34 18 28"
      stroke="#d97706"
      strokeWidth="1.1"
      opacity="0.6"
    />
    <path
      d="M88 12 C76 28 66 36 52 40 C64 46 72 56 76 70"
      stroke="#e07a16"
      strokeWidth="1"
      opacity="0.5"
    />
    <circle cx="96" cy="12" r="3" fill="#e07a16" opacity="0.7" />
    <circle cx="44" cy="64" r="2" fill="#e07a16" opacity="0.65" />
    <circle cx="18" cy="28" r="1.8" fill="#d4942a" opacity="0.6" />
  </svg>
);

/**
 * Minimalist Rajasthani Lotus emblem for cards & dividers.
 */
export const LotusIcon: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-9 h-7',
  color = '#9d174d',
}) => (
  <svg viewBox="0 0 64 42" fill="none" className={className} aria-hidden="true">
    <path
      d="M32 36 C32 22 24 12 32 4 C40 12 32 22 32 36 Z"
      stroke={color}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M32 36 C21 30 14 21 15 11 C23 14 29 22 32 36 Z"
      stroke={color}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M32 36 C43 30 50 21 49 11 C41 14 35 22 32 36 Z"
      stroke={color}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M32 36 C16 36 8 29 5 21 C13 21 22 26 32 36 Z"
      stroke={color}
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M32 36 C48 36 56 29 59 21 C51 21 42 26 32 36 Z"
      stroke={color}
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Ornate chapter heading matching the screenshot:
 * [Magenta hexagonal pill badge]
 * [Two-tone Royal Indigo + Magenta Heading]
 * [Gold horizontal diamond divider]
 */
export const ChapterHeader: React.FC<{
  badge: string;
  titlePrimary: string;
  titleSecondary: string;
  subtitle?: string;
  isHindi: boolean;
}> = ({ badge, titlePrimary, titleSecondary, subtitle, isHindi }) => (
  <motion.div
    initial={{ opacity: 0, y: 26 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.35 }}
    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    className="flex flex-col items-center text-center px-4"
  >
    {/* Hexagonal magenta pill */}
    <div
      className={`inline-flex items-center justify-center px-5 py-1.5 mb-5 text-xs sm:text-sm font-semibold tracking-wider text-amber-50 bg-gradient-to-r from-[#8f1445] via-[#be185d] to-[#8f1445] shadow-md ${
        isHindi ? 'font-hindiBody' : 'font-englishBody uppercase text-[11px] tracking-[0.2em]'
      }`}
      style={{
        clipPath: 'polygon(10px 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 10px 100%, 0 50%)',
      }}
    >
      {badge}
    </div>

    <h2
      className={`text-4xl sm:text-5xl md:text-[3.4rem] leading-tight tracking-tight ${
        isHindi ? 'font-hindiDisplay' : 'font-englishDisplay font-bold'
      }`}
    >
      <span className="text-[#10295c]">{titlePrimary} </span>
      <span className="text-[#9d174d]">{titleSecondary}</span>
    </h2>

    {/* Diamond ornamental divider */}
    <div className="flex items-center justify-center gap-3 mt-4 mb-3 w-full max-w-[260px]">
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#d97706]" />
      <svg viewBox="0 0 36 16" className="w-9 h-4 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M2 8 Q18 -2 34 8 Q18 18 2 8 Z"
          stroke="#d97706"
          strokeWidth="1.2"
        />
        <circle cx="18" cy="8" r="2.2" fill="#d97706" />
      </svg>
      <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#d97706]" />
    </div>

    {subtitle && (
      <p
        className={`max-w-xl text-sm sm:text-base md:text-lg text-[#5b3b2c]/90 italic leading-relaxed ${
          isHindi ? 'font-hindiBody' : 'font-englishDisplay text-lg sm:text-xl'
        }`}
      >
        {subtitle}
      </p>
    )}
  </motion.div>
);

/**
 * Rotating delicate lotus mandala ring surrounding the Ganesha medallion.
 */
export const MandalaRing: React.FC<{ size?: number }> = ({ size = 280 }) => {
  const petals = 28;
  const rInner = 98;
  const rOuter = 136;

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 300 300"
      className="pointer-events-none select-none"
      animate={{ rotate: 360 }}
      transition={{ duration: 68, repeat: Infinity, ease: 'linear' }}
      aria-hidden="true"
    >
      <g transform="translate(150, 150)">
        <circle r={rInner - 4} fill="none" stroke="#d97706" strokeWidth="1.2" opacity="0.65" />
        <circle r={rInner + 2} fill="none" stroke="#b51754" strokeWidth="0.6" opacity="0.45" />
        {Array.from({ length: petals }).map((_, i) => {
          const angle = (i * 360) / petals;
          return (
            <g key={i} transform={`rotate(${angle})`}>
              <path
                d={`M0,${-rInner} Q6,${-(rInner + rOuter) / 2} 0,${-rOuter} Q-6,${-(rInner + rOuter) / 2} 0,${-rInner}`}
                fill="none"
                stroke="#d97706"
                strokeWidth="1"
                opacity="0.72"
              />
              <circle cx="0" cy={-(rOuter + 7)} r="1.9" fill="#c2410c" opacity="0.65" />
            </g>
          );
        })}
      </g>
    </motion.svg>
  );
};

/**
 * Wooden cylindrical roller with ornate brass end-caps (used on Cover & Parchment Scrolls).
 */
export const ScrollRoller: React.FC<{ className?: string; slim?: boolean }> = ({
  className = '',
  slim = false,
}) => (
  <div className={`relative flex items-center w-full select-none ${className}`} aria-hidden="true">
    {/* Left brass finial */}
    <div className="flex items-center shrink-0">
      <div
        className={`${slim ? 'w-1.5 h-2.5' : 'w-2 h-4'} rounded-l-full bg-gradient-to-b from-[#fce09b] via-[#c78a24] to-[#6b4209] shadow-sm`}
      />
      <div
        className={`${slim ? 'w-2 h-4' : 'w-3 h-7 sm:h-8'} rounded-[3px] bg-gradient-to-b from-[#ffe4a3] via-[#d4942a] to-[#5e3907] shadow-md border-r border-[#4a2b07]/40`}
      />
    </div>

    {/* Main carved dark wood cylinder */}
    <div
      className={`flex-1 ${
        slim ? 'h-3.5 sm:h-4' : 'h-6 sm:h-8'
      } relative rounded-[1px] shadow-[0_6px_14px_rgba(24,12,4,0.45)]`}
      style={{
        background:
          'linear-gradient(180deg, #6e4f35 0%, #3d2616 28%, #8f6b47 52%, #2c1a0e 86%, #1a0f07 100%)',
      }}
    >
      {/* Subtle sheen highlight */}
      <div className="absolute inset-x-0 top-[20%] h-[18%] bg-white/15 blur-[1px]" />
    </div>

    {/* Right brass finial */}
    <div className="flex items-center shrink-0">
      <div
        className={`${slim ? 'w-2 h-4' : 'w-3 h-7 sm:h-8'} rounded-[3px] bg-gradient-to-b from-[#ffe4a3] via-[#d4942a] to-[#5e3907] shadow-md border-l border-[#4a2b07]/40`}
      />
      <div
        className={`${slim ? 'w-1.5 h-2.5' : 'w-2 h-4'} rounded-r-full bg-gradient-to-b from-[#fce09b] via-[#c78a24] to-[#6b4209] shadow-sm`}
      />
    </div>
  </div>
);
