import React from 'react';
import { motion } from 'framer-motion';
import { Language, PersonDetails } from '../data/weddingData';
import { LotusIcon, ScrollRoller } from './Ornaments';

interface ParchmentScrollCardProps {
  person: PersonDetails;
  lang: Language;
  delay?: number;
}

/**
 * Antique Rajasthani parchment scroll card that smoothly unrolls top-to-bottom
 * as the guest scrolls it into view.
 */
export const ParchmentScrollCard: React.FC<ParchmentScrollCardProps> = ({
  person,
  lang,
  delay = 0,
}) => {
  const isHindi = lang === 'hi';

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col items-center w-full max-w-[340px] mx-auto"
    >
      {/* Top wooden scroll rod */}
      <ScrollRoller slim className="z-10" />

      {/* Unrolling parchment sheet */}
      <motion.div
        initial={{ scaleY: 0.12, opacity: 0.6 }}
        whileInView={{ scaleY: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.95, delay: delay + 0.12, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'top center' }}
        className="w-[91%] parchment-surface relative px-6 py-8 sm:py-10 text-center shadow-scroll border-x border-[#9c7840]/45 overflow-hidden will-change-transform"
      >
        {/* Subtle inner double border */}
        <div className="pointer-events-none absolute inset-2.5 border border-[#8b622c]/25" />

        {/* Content fades in smoothly as scroll opens */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: delay + 0.45 }}
          className="relative z-10 flex flex-col items-center"
        >
          <LotusIcon className="w-10 h-7 mb-3 opacity-90" color="#8f1445" />

          <span
            className={`text-xs sm:text-sm text-[#704b24] tracking-wide mb-1 ${
              isHindi ? 'font-hindiBody' : 'font-englishBody uppercase text-[11px] tracking-[0.2em]'
            }`}
          >
            {person.prefix[lang]}
          </span>

          <h3
            className={`text-3xl sm:text-4xl text-[#8f1445] leading-snug mb-5 ${
              isHindi ? 'font-hindiDisplay' : 'font-englishDisplay font-bold'
            }`}
          >
            {person.fullName[lang]}
          </h3>

          {/* Grandparents */}
          <div className="mb-4">
            <p
              className={`text-xs text-[#b45309] font-semibold mb-1 ${
                isHindi ? 'font-hindiBody' : 'font-englishBody uppercase text-[10px] tracking-[0.18em]'
              }`}
            >
              {person.grandparentLabel[lang]}
            </p>
            {person.grandparents.map((gp, i) => (
              <p
                key={i}
                className={`text-sm sm:text-[15px] text-[#3a2614] leading-relaxed font-medium ${
                  isHindi ? 'font-hindiBody' : 'font-englishDisplay text-lg'
                }`}
              >
                {gp[lang]}
              </p>
            ))}
          </div>

          {/* Parents */}
          <div className="mb-4">
            <p
              className={`text-xs text-[#b45309] font-semibold mb-1 ${
                isHindi ? 'font-hindiBody' : 'font-englishBody uppercase text-[10px] tracking-[0.18em]'
              }`}
            >
              {person.parentLabel[lang]}
            </p>
            {person.parents.map((parent, i) => (
              <p
                key={i}
                className={`text-sm sm:text-[15px] text-[#3a2614] leading-relaxed font-medium ${
                  isHindi ? 'font-hindiBody' : 'font-englishDisplay text-lg'
                }`}
              >
                {parent[lang]}
              </p>
            ))}
          </div>

          {/* City */}
          <div className="mt-1">
            <p
              className={`text-xs text-[#b45309] font-semibold mb-0.5 ${
                isHindi ? 'font-hindiBody' : 'font-englishBody uppercase text-[10px] tracking-[0.18em]'
              }`}
            >
              {person.cityLabel[lang]}
            </p>
            <p
              className={`text-sm sm:text-base text-[#2d1c0d] font-semibold ${
                isHindi ? 'font-hindiBody' : 'font-englishDisplay text-lg'
              }`}
            >
              {person.city[lang]}
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom wooden scroll rod */}
      <ScrollRoller slim className="z-10" />
    </motion.div>
  );
};
