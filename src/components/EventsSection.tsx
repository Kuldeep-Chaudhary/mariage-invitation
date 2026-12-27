import React from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Clock, Flame, Heart, Leaf, MapPin, Music, Sparkles, Sun } from 'lucide-react';
import { Language, WeddingEvent, weddingData } from '../data/weddingData';
import { ChapterHeader } from './Ornaments';

function buildCalendarUrl(ev: WeddingEvent, lang: Language): string {
  const title = encodeURIComponent(
    `${weddingData.couple.brideFirst[lang]} ${weddingData.couple.connector[lang]} ${weddingData.couple.groomFirst[lang]} — ${ev.title[lang]}`,
  );
  const details = encodeURIComponent(`${ev.subtitle[lang]} (${ev.dressCode[lang]})`);
  const location = encodeURIComponent(`${ev.venue[lang]}, ${ev.address[lang]}`);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${ev.startIso}/${ev.endIso}&details=${details}&location=${location}`;
}

const EventIcon: React.FC<{ icon: WeddingEvent['icon'] }> = ({ icon }) => {
  const props = { className: 'w-5 h-5 text-amber-50' };
  switch (icon) {
    case 'sun':
      return <Sun {...props} />;
    case 'leaf':
      return <Leaf {...props} />;
    case 'music':
      return <Music {...props} />;
    case 'flame':
      return <Flame {...props} />;
    case 'heart':
      return <Heart {...props} />;
    default:
      return <Sparkles {...props} />;
  }
};

export const EventsSection: React.FC<{ lang: Language }> = ({ lang }) => {
  const isHindi = lang === 'hi';

  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6">
      <ChapterHeader
        badge={weddingData.chapterEvents.badge[lang]}
        titlePrimary={weddingData.chapterEvents.titlePrimary[lang]}
        titleSecondary={weddingData.chapterEvents.titleSecondary[lang]}
        subtitle={weddingData.chapterEvents.subtitle[lang]}
        isHindi={isHindi}
      />

      <div className="relative max-w-4xl mx-auto mt-12">
        {/* Central golden timeline line (left-aligned on mobile, center on md+) */}
        <div
          className="absolute top-2 bottom-2 left-[19px] md:left-1/2 md:-translate-x-1/2 w-[2px] bg-gradient-to-b from-transparent via-[#d4942a]/70 to-transparent"
          aria-hidden="true"
        />

        <div className="flex flex-col gap-8 sm:gap-10">
          {weddingData.chapterEvents.list.map((ev, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.div
                key={ev.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className={`relative flex items-start md:items-center ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Node icon */}
                <div
                  className="relative z-10 shrink-0 flex items-center justify-center w-10 h-10 rounded-full border-2 border-[#fae2a0] shadow-md md:absolute md:left-1/2 md:-translate-x-1/2"
                  style={{ backgroundColor: ev.accentColor }}
                >
                  <EventIcon icon={ev.icon} />
                </div>

                {/* Event Card */}
                <div
                  className={`ml-4 sm:ml-6 md:ml-0 md:w-[calc(50%-2rem)] w-full ${
                    isLeft ? 'md:pr-2' : 'md:pl-2'
                  }`}
                >
                  <div className="rounded-2xl border border-[#d4942a]/50 bg-[#fffaf0]/92 backdrop-blur-sm p-5 sm:p-6 shadow-card transition-shadow duration-300 hover:shadow-[0_20px_44px_-16px_rgba(157,23,77,0.28)]">
                    {/* Date & Time pill */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold text-amber-50 ${
                          isHindi ? 'font-hindiBody' : 'font-englishBody'
                        }`}
                        style={{ backgroundColor: ev.accentColor }}
                      >
                        {ev.day[lang]} · {ev.date[lang]}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-medium text-[#7c3f26] ${
                          isHindi ? 'font-hindiBody' : 'font-englishBody'
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5 text-[#d4942a]" />
                        {ev.time[lang]}
                      </span>
                    </div>

                    <h3
                      className={`text-xl sm:text-2xl text-[#10295c] font-bold leading-snug ${
                        isHindi ? 'font-hindiDisplay' : 'font-englishDisplay text-2xl sm:text-[1.7rem]'
                      }`}
                    >
                      {ev.title[lang]}
                    </h3>

                    <p
                      className={`mt-1.5 text-sm text-[#5b3b2c]/90 leading-relaxed ${
                        isHindi ? 'font-hindiBody' : 'font-englishBody'
                      }`}
                    >
                      {ev.subtitle[lang]}
                    </p>

                    <div className="mt-4 pt-3.5 border-t border-[#d4942a]/25 space-y-1.5 text-xs sm:text-sm text-[#4a2e1d]">
                      <div className={`flex items-start gap-2 ${isHindi ? 'font-hindiBody' : 'font-englishBody'}`}>
                        <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#9d174d]" />
                        <span>
                          <strong className="font-semibold text-[#10295c]">{ev.venue[lang]}</strong>
                          <span className="text-[#6b4b38]"> · {ev.address[lang]}</span>
                        </span>
                      </div>
                      <div className={`flex items-center gap-2 ${isHindi ? 'font-hindiBody' : 'font-englishBody'}`}>
                        <Sparkles className="w-4 h-4 shrink-0 text-[#d4942a]" />
                        <span>
                          <span className="text-[#8a5d24] font-medium">
                            {weddingData.chapterEvents.dressCodeLabel[lang]}:{' '}
                          </span>
                          {ev.dressCode[lang]}
                        </span>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      <a
                        href={ev.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 rounded-full border border-[#9d174d]/35 bg-[#fff2e6] px-3.5 py-1.5 text-xs font-semibold text-[#9d174d] transition hover:bg-[#9d174d] hover:text-amber-50 ${
                          isHindi ? 'font-hindiBody' : 'font-englishBody'
                        }`}
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        {weddingData.chapterEvents.mapBtn[lang]}
                      </a>
                      <a
                        href={buildCalendarUrl(ev, lang)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 rounded-full border border-[#d4942a]/50 bg-[#fef8eb] px-3.5 py-1.5 text-xs font-semibold text-[#8a5111] transition hover:bg-[#d4942a] hover:text-white ${
                          isHindi ? 'font-hindiBody' : 'font-englishBody'
                        }`}
                      >
                        <CalendarPlus className="w-3.5 h-3.5" />
                        {weddingData.chapterEvents.calendarBtn[lang]}
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
