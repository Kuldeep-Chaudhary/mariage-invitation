import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Language, weddingData } from '../data/weddingData';
import { ChapterHeader } from './Ornaments';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

function getTimeLeft(): TimeLeft {
  const target = new Date(weddingData.weddingDate.iso).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: false,
  };
}

export const CountdownSection: React.FC<{ lang: Language }> = ({ lang }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());
  const isHindi = lang === 'hi';

  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const items = [
    { key: 'days', value: timeLeft.days, label: weddingData.countdown.units.days[lang] },
    { key: 'hours', value: timeLeft.hours, label: weddingData.countdown.units.hours[lang] },
    { key: 'minutes', value: timeLeft.minutes, label: weddingData.countdown.units.minutes[lang] },
    { key: 'seconds', value: timeLeft.seconds, label: weddingData.countdown.units.seconds[lang] },
  ];

  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6">
      <ChapterHeader
        badge={weddingData.countdown.badge[lang]}
        titlePrimary={weddingData.countdown.titlePrimary[lang]}
        titleSecondary={weddingData.countdown.titleSecondary[lang]}
        subtitle={weddingData.countdown.subtitle[lang]}
        isHindi={isHindi}
      />

      <div className="max-w-2xl mx-auto mt-10">
        {timeLeft.done ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className={`rounded-2xl border border-[#d4942a]/60 bg-[#fffaf0]/90 px-6 py-8 text-center text-lg sm:text-xl text-[#9d174d] font-semibold shadow-card ${
              isHindi ? 'font-hindiBody' : 'font-englishDisplay text-2xl'
            }`}
          >
            {weddingData.countdown.celebratingText[lang]}
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-5">
            {items.map((item, idx) => (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-2xl border border-[#d4942a]/60 bg-gradient-to-b from-[#0d224a] to-[#132f63] p-5 sm:p-6 text-center shadow-[0_14px_30px_-12px_rgba(12,33,74,0.45)] overflow-hidden"
              >
                <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#f5be5b]/25" />
                <div className="relative z-10 font-englishDisplay text-4xl sm:text-5xl font-bold text-[#fae2a0] tabular-nums tracking-tight">
                  {String(item.value).padStart(2, '0')}
                </div>
                <div
                  className={`relative z-10 mt-1.5 text-xs sm:text-sm text-amber-100/80 ${
                    isHindi
                      ? 'font-hindiBody'
                      : 'font-englishBody uppercase text-[10px] tracking-[0.22em]'
                  }`}
                >
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
