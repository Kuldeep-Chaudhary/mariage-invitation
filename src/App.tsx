import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, RotateCcw, Sparkles } from 'lucide-react';
import ganeshaImg from './assets/ganesha.jpg';
import palaceImg from './assets/palace.jpg';
import { Language, weddingData } from './data/weddingData';
import { useAmbientAudio } from './hooks/useAmbientAudio';
import { LanguageToggle } from './components/LanguageToggle';
import { AudioToggle } from './components/AudioToggle';
import { PetalCanvas } from './components/PetalCanvas';
import { ScrollCover } from './components/ScrollCover';
import {
  ChapterHeader,
  CornerFlourish,
  MandalaRing,
  PalaceSilhouette,
  ToranGarland,
} from './components/Ornaments';
import { ParchmentScrollCard } from './components/ParchmentScrollCard';
import { BandhejScratchCard } from './components/BandhejScratchCard';
import { CountdownSection } from './components/CountdownSection';
import { EventsSection } from './components/EventsSection';
import { FamilySection } from './components/FamilySection';
import { RsvpSection } from './components/RsvpSection';

export default function App() {
  const [lang, setLang] = useState<Language>(weddingData.defaultLanguage);
  const [scrollOpen, setScrollOpen] = useState(false);
  const [showInvitePetals, setShowInvitePetals] = useState(false);
  const [revealedCards, setRevealedCards] = useState<{ month: boolean; day: boolean; year: boolean }>({
    month: false,
    day: false,
    year: false,
  });
  const [forceRevealAll, setForceRevealAll] = useState(false);
  const [petalBurst, setPetalBurst] = useState(0);

  const audio = useAmbientAudio();
  const lenisRef = useRef<Lenis | null>(null);
  const venueFrameRef = useRef<HTMLDivElement | null>(null);
  const isHindi = lang === 'hi';

  const { scrollYProgress: venueProgress } = useScroll({
    target: venueFrameRef,
    offset: ['start end', 'end start'],
  });
  const venueScale = useTransform(venueProgress, [0, 0.5, 1], [1.08, 1.0, 1.06]);
  const venueY = useTransform(venueProgress, [0, 1], [-14, 14]);

  // Keep <html lang="..."> updated for proper Devanagari shaping & SEO
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Lock page scrolling while sealed cover is closed
  useEffect(() => {
    if (!scrollOpen) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
      return;
    }
    document.body.style.overflow = '';

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [scrollOpen]);

  const handleStartOpen = useCallback(() => {
    setShowInvitePetals(true);
    void audio.play();
  }, [audio]);

  const handleOpenComplete = useCallback(() => {
    setScrollOpen(true);
  }, []);

  const handleReplaySeal = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setScrollOpen(false);
    setShowInvitePetals(false);
  }, []);

  const allRevealed = revealedCards.month && revealedCards.day && revealedCards.year;

  const markRevealed = useCallback((key: 'month' | 'day' | 'year') => {
    setRevealedCards((prev) => {
      if (prev[key]) return prev;
      const next = { ...prev, [key]: true };
      if (next.month && next.day && next.year) {
        setPetalBurst((n) => n + 1);
      }
      return next;
    });
  }, []);

  const handleMonthRevealed = useCallback(() => markRevealed('month'), [markRevealed]);
  const handleDayRevealed = useCallback(() => markRevealed('day'), [markRevealed]);
  const handleYearRevealed = useCallback(() => markRevealed('year'), [markRevealed]);

  const handleRevealAll = useCallback(() => {
    setForceRevealAll(true);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#fdf0d9]">
      {/* Persistent Bilingual Toggle Pill */}
      <LanguageToggle lang={lang} onChange={setLang} />

      {/* Persistent Floating Audio Toggle (visible once opened) */}
      {scrollOpen && (
        <AudioToggle isPlaying={audio.isPlaying} onToggle={audio.toggle} lang={lang} />
      )}

      {/* Closed Royal Scroll Cover (Unrolls top & bottom on tap) */}
      <ScrollCover
        lang={lang}
        isOpen={scrollOpen}
        onStartOpen={handleStartOpen}
        onOpenComplete={handleOpenComplete}
      />

      {/* Drifting Marigold & Rose Petals across the open invite */}
      {showInvitePetals && <PetalCanvas mode="invite" burstTrigger={petalBurst} />}

      {/* ================= MAIN INVITATION CANVAS ================= */}
      <main className="invite-lattice-bg relative w-full min-h-screen">
        {/* Top colorful Rajasthani Toran garland */}
        <ToranGarland />

        {/* ---------- HERO: SACRED INVOCATION ---------- */}
        <section className="relative flex flex-col items-center justify-center min-h-[calc(100vh-76px)] px-5 pt-4 pb-16 text-center overflow-hidden">
          {/* Decorative corner flourishes */}
          <CornerFlourish className="absolute top-6 right-2 sm:right-6 w-20 sm:w-28 md:w-36 opacity-80" />
          <CornerFlourish
            flipX
            className="absolute top-6 left-2 sm:left-6 w-20 sm:w-28 md:w-36 opacity-80"
          />

          {/* Ganesha Medallion inside Rotating Lotus Mandala */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={showInvitePetals ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center w-[238px] h-[238px] sm:w-[290px] sm:h-[290px] mb-5"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <MandalaRing size={290} />
            </div>
            <div className="relative z-10 w-[148px] h-[148px] sm:w-[178px] sm:h-[178px] rounded-full overflow-hidden border-[3px] border-[#d4942a] shadow-[0_12px_36px_rgba(157,23,77,0.28)] bg-[#fdf1da]">
              <img
                src={ganeshaImg}
                alt="Lord Ganesha sacred illustration"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Jain Mantras */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={showInvitePetals ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.75, delay: 0.6 }}
            className={`flex flex-wrap items-center justify-center gap-x-8 gap-y-1 text-xs sm:text-sm text-[#8a4d22] font-semibold tracking-wide mb-2.5 ${
              isHindi ? 'font-hindiBody' : 'font-englishBody uppercase text-[11px] tracking-[0.18em]'
            }`}
          >
            {weddingData.invocation.topMantras.map((m, idx) => (
              <span key={idx}>{m[lang]}</span>
            ))}
          </motion.div>

          {/* Ganesh Heading & Shloka */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={showInvitePetals ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="max-w-lg space-y-1.5"
          >
            <p
              className={`text-base sm:text-lg font-bold text-[#9d174d] ${
                isHindi ? 'font-hindiBody' : 'font-englishDisplay text-2xl'
              }`}
            >
              {weddingData.invocation.ganeshHeading[lang]}
            </p>
            {weddingData.invocation.ganeshVerse[lang].map((line, i) => (
              <p
                key={i}
                className={`text-sm sm:text-base text-[#132f63] font-medium leading-relaxed ${
                  isHindi ? 'font-hindiBody' : 'font-englishDisplay text-lg italic'
                }`}
              >
                {line}
              </p>
            ))}
          </motion.div>

          {/* Jain Heading & Mangalik Verse */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={showInvitePetals ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="max-w-xl mt-6 space-y-1.5"
          >
            <p
              className={`text-base sm:text-lg font-bold text-[#9d174d] ${
                isHindi ? 'font-hindiBody' : 'font-englishDisplay text-2xl'
              }`}
            >
              {weddingData.invocation.jainHeading[lang]}
            </p>
            {weddingData.invocation.jainVerse[lang].map((line, i) => (
              <p
                key={i}
                className={`text-sm sm:text-base text-[#b45309] font-medium leading-relaxed ${
                  isHindi ? 'font-hindiBody' : 'font-englishDisplay text-lg italic'
                }`}
              >
                {line}
              </p>
            ))}
          </motion.div>
        </section>

        {/* ---------- COUPLE TITLE BANNER ---------- */}
        <section className="relative py-16 sm:py-24 px-4 text-center overflow-hidden">
          {/* Soft pastel palace silhouette behind the names */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 sm:bottom-2 opacity-65">
            <PalaceSilhouette color="#e2a898" opacity={0.48} className="h-32 sm:h-48 md:h-60" />
          </div>

          <CornerFlourish
            flipX
            className="hidden sm:block absolute bottom-8 left-4 md:left-10 w-24 md:w-32 opacity-75"
          />
          <CornerFlourish className="hidden sm:block absolute bottom-8 right-4 md:right-10 w-24 md:w-32 opacity-75" />

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center"
          >
            <h2
              className={`flex flex-wrap items-baseline justify-center gap-x-4 sm:gap-x-6 gap-y-1 text-5xl sm:text-7xl md:text-8xl leading-[1.08] tracking-tight ${
                isHindi ? 'font-hindiDisplay' : 'font-englishDisplay font-bold'
              }`}
            >
              <span className="text-[#9d174d] drop-shadow-[0_2px_12px_rgba(157,23,77,0.12)]">
                {weddingData.couple.brideFirst[lang]}
              </span>
              <span
                className={`text-2xl sm:text-4xl md:text-5xl text-[#e07a16] italic font-normal ${
                  isHindi ? 'font-hindiDisplay' : 'font-englishDisplay'
                }`}
              >
                {weddingData.couple.connector[lang]}
              </span>
              <span className="text-[#9d174d] drop-shadow-[0_2px_12px_rgba(157,23,77,0.12)]">
                {weddingData.couple.groomFirst[lang]}
              </span>
            </h2>

            {/* Date & City Hairline Box */}
            <div
              className={`mt-7 border-y border-[#d4942a]/65 px-6 sm:px-10 py-2 text-sm sm:text-base text-[#132f63] font-medium tracking-wide bg-[#fdf0d9]/45 backdrop-blur-[2px] ${
                isHindi ? 'font-hindiBody' : 'font-englishBody uppercase text-xs tracking-[0.22em]'
              }`}
            >
              {weddingData.weddingDate.displayFull[lang]}
            </div>

            {/* Gentle Scroll Down Indicator */}
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-8 flex flex-col items-center text-[#9d174d]/85"
            >
              <span
                className={`text-xs font-medium tracking-wider ${
                  isHindi ? 'font-hindiBody' : 'font-englishBody uppercase text-[10px] tracking-[0.2em]'
                }`}
              >
                {weddingData.invocation.scrollHint[lang]}
              </span>
              <div className="w-[1px] h-8 bg-[#d4942a]/70 mt-1.5" />
              <ChevronDown className="w-4 h-4 -mt-1.5 text-[#d4942a]" />
            </motion.div>
          </motion.div>
        </section>

        {/* ---------- CHAPTER 1: SNEH NIMANTRAN & FAMILY SCROLLS ---------- */}
        <section className="relative py-16 sm:py-24 px-4 sm:px-6">
          <ChapterHeader
            badge={weddingData.chapter1.badge[lang]}
            titlePrimary={weddingData.chapter1.titlePrimary[lang]}
            titleSecondary={weddingData.chapter1.titleSecondary[lang]}
            subtitle={weddingData.chapter1.introLine[lang]}
            isHindi={isHindi}
          />

          {/* Rounded Gold-Bordered Venue Courtyard Card with Scroll Parallax */}
          <motion.div
            ref={venueFrameRef}
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl mx-auto mt-10 mb-16 sm:mb-20"
          >
            <div className="relative rounded-2xl overflow-hidden border-[3px] border-[#c49238] shadow-[0_20px_50px_-18px_rgba(92,45,16,0.38)] bg-[#f4dfba]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <motion.img
                  src={palaceImg}
                  alt="Rajasthani heritage wedding palace courtyard"
                  style={{ scale: venueScale, y: venueY }}
                  className="w-full h-full object-cover will-change-transform"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2a1509]/70 via-[#2a1509]/25 to-transparent px-4 py-3 text-center">
                <span
                  className={`text-xs sm:text-sm text-amber-50/95 tracking-wide ${
                    isHindi ? 'font-hindiBody' : 'font-englishBody'
                  }`}
                >
                  {weddingData.chapter1.venueCaption[lang]}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Unrolling Parchment Scroll Cards: Bride & Groom */}
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-10 md:gap-6 lg:gap-10">
            <ParchmentScrollCard person={weddingData.chapter1.bride} lang={lang} delay={0} />

            {/* Connector "संग" / "weds" */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="flex flex-col items-center justify-center"
            >
              <span
                className={`text-3xl sm:text-4xl text-[#e07a16] font-semibold ${
                  isHindi ? 'font-hindiDisplay' : 'font-englishDisplay italic text-4xl'
                }`}
              >
                {weddingData.couple.connector[lang]}
              </span>
            </motion.div>

            <ParchmentScrollCard person={weddingData.chapter1.groom} lang={lang} delay={0.14} />
          </div>
        </section>

        {/* ---------- CHAPTER 2: BANDHEJ SCRATCH-TO-REVEAL DATE ---------- */}
        {weddingData.sections.scratchCards && (
          <section className="relative py-16 sm:py-24 px-4 sm:px-6 text-center">
            <ChapterHeader
              badge={weddingData.chapter2.badge[lang]}
              titlePrimary={weddingData.chapter2.titlePrimary[lang]}
              titleSecondary={weddingData.chapter2.titleSecondary[lang]}
              subtitle={weddingData.chapter2.subtitle[lang]}
              isHindi={isHindi}
            />

            <div className="max-w-2xl mx-auto mt-10 grid grid-cols-3 gap-3 sm:gap-6 justify-items-center">
              <BandhejScratchCard
                revealedValue={weddingData.weddingDate.month[lang]}
                bottomLabel={weddingData.chapter2.monthLabel[lang]}
                scratchLabel={weddingData.chapter2.scratchLabel[lang]}
                isHindi={isHindi}
                forceReveal={forceRevealAll}
                onRevealed={handleMonthRevealed}
              />
              <BandhejScratchCard
                revealedValue={weddingData.weddingDate.day[lang]}
                bottomLabel={weddingData.chapter2.dayLabel[lang]}
                scratchLabel={weddingData.chapter2.scratchLabel[lang]}
                isHindi={isHindi}
                forceReveal={forceRevealAll}
                onRevealed={handleDayRevealed}
              />
              <BandhejScratchCard
                revealedValue={weddingData.weddingDate.year[lang]}
                bottomLabel={weddingData.chapter2.yearLabel[lang]}
                scratchLabel={weddingData.chapter2.scratchLabel[lang]}
                isHindi={isHindi}
                forceReveal={forceRevealAll}
                onRevealed={handleYearRevealed}
              />
            </div>

            <div className="mt-7 flex flex-col items-center gap-3">
              {allRevealed ? (
                <motion.div
                  initial={{ opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className={`inline-flex items-center gap-2 rounded-full border border-[#d4942a] bg-[#fffaf0]/95 px-6 py-2.5 text-sm sm:text-base font-semibold text-[#9d174d] shadow-gold ${
                    isHindi ? 'font-hindiBody' : 'font-englishBody'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-[#d4942a]" />
                  <span>{weddingData.chapter2.revealedBanner[lang]}</span>
                </motion.div>
              ) : (
                <>
                  <p
                    className={`text-xs sm:text-sm italic text-[#7c3f26]/85 ${
                      isHindi ? 'font-hindiBody' : 'font-englishDisplay text-base'
                    }`}
                  >
                    {weddingData.chapter2.helperText[lang]}
                  </p>
                  <button
                    type="button"
                    onClick={handleRevealAll}
                    className={`text-xs font-semibold underline underline-offset-4 text-[#9d174d]/80 hover:text-[#9d174d] transition ${
                      isHindi ? 'font-hindiBody' : 'font-englishBody'
                    }`}
                  >
                    {weddingData.chapter2.revealAllBtn[lang]}
                  </button>
                </>
              )}
            </div>
          </section>
        )}

        {/* ---------- CHAPTER 3: COUNTDOWN ---------- */}
        {weddingData.sections.countdown && <CountdownSection lang={lang} />}

        {/* ---------- CHAPTER 4: EVENTS ITINERARY ---------- */}
        {weddingData.sections.events && <EventsSection lang={lang} />}

        {/* ---------- CHAPTER 5: FAMILY BLESSINGS ---------- */}
        {weddingData.sections.family && <FamilySection lang={lang} />}

        {/* ---------- CHAPTER 6: RSVP ---------- */}
        {weddingData.sections.rsvp && <RsvpSection lang={lang} />}

        {/* ---------- FOOTER ---------- */}
        <footer className="relative pt-16 pb-14 px-5 text-center overflow-hidden bg-gradient-to-b from-transparent to-[#f3d8b8]/70">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 opacity-45">
            <PalaceSilhouette color="#9d174d" opacity={0.14} className="h-28 sm:h-40" />
          </div>

          <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
            <p
              className={`text-2xl sm:text-3xl text-[#9d174d] font-bold mb-2 ${
                isHindi ? 'font-hindiDisplay' : 'font-englishDisplay text-4xl'
              }`}
            >
              {weddingData.couple.brideFirst[lang]} {weddingData.couple.connector[lang]}{' '}
              {weddingData.couple.groomFirst[lang]}
            </p>
            <p
              className={`text-sm sm:text-base text-[#5b3b2c] mb-6 leading-relaxed ${
                isHindi ? 'font-hindiBody' : 'font-englishDisplay text-xl italic'
              }`}
            >
              {weddingData.footer.closingLine[lang]}
            </p>

            <p className="text-xs font-semibold tracking-widest text-[#b45309] uppercase mb-5">
              {weddingData.couple.hashtag}
            </p>

            <button
              type="button"
              onClick={handleReplaySeal}
              className={`inline-flex items-center gap-2 rounded-full border border-[#d4942a]/65 bg-[#fffaf0]/90 px-5 py-2 text-xs sm:text-sm font-semibold text-[#10295c] shadow-sm transition hover:bg-[#0c214a] hover:text-amber-100 ${
                isHindi ? 'font-hindiBody' : 'font-englishBody'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {weddingData.footer.replaySealBtn[lang]}
            </button>

            <p
              className={`mt-8 text-[11px] sm:text-xs text-[#7c5338]/80 ${
                isHindi ? 'font-hindiBody' : 'font-englishBody'
              }`}
            >
              {weddingData.footer.madeWith[lang]}
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
