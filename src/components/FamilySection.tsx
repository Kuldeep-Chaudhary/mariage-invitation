import React from 'react';
import { motion } from 'framer-motion';
import { Language, weddingData } from '../data/weddingData';
import { ChapterHeader, LotusIcon } from './Ornaments';

export const FamilySection: React.FC<{ lang: Language }> = ({ lang }) => {
  const isHindi = lang === 'hi';

  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6">
      <ChapterHeader
        badge={weddingData.chapterFamily.badge[lang]}
        titlePrimary={weddingData.chapterFamily.titlePrimary[lang]}
        titleSecondary={weddingData.chapterFamily.titleSecondary[lang]}
        isHindi={isHindi}
      />

      <div className="max-w-4xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        {weddingData.chapterFamily.groups.map((group, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center text-center rounded-2xl border border-[#d4942a]/55 parchment-surface px-6 py-8 shadow-card"
          >
            <div className="pointer-events-none absolute inset-2 rounded-xl border border-[#8b622c]/20" />
            <LotusIcon className="w-8 h-6 mb-3" color="#9d174d" />
            <h3
              className={`text-xl text-[#9d174d] font-bold mb-3 ${
                isHindi ? 'font-hindiDisplay' : 'font-englishDisplay text-2xl'
              }`}
            >
              {group.heading[lang]}
            </h3>
            <div className="space-y-2">
              {group.names.map((name, i) => (
                <p
                  key={i}
                  className={`text-sm sm:text-[15px] text-[#3a2614] leading-relaxed ${
                    isHindi ? 'font-hindiBody' : 'font-englishBody'
                  }`}
                >
                  {name[lang]}
                </p>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
