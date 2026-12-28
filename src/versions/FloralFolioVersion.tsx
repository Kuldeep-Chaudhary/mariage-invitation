import React, { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarPlus, ChevronDown, Clock, Flower2, MapPin, RotateCcw, Send, Sparkles } from 'lucide-react';
import ganeshaImg from '../assets/ganesha.jpg';
import palaceImg from '../assets/palace.jpg';
import { Language, WeddingEvent, weddingData } from '../data/weddingData';
import { SilkPalette } from '../data/palettes';
import { useAmbientAudio } from '../hooks/useAmbientAudio';
import { useLenisScroll } from '../hooks/useLenisScroll';
import { AudioToggle } from '../components/AudioToggle';
import { PetalCanvas } from '../components/PetalCanvas';

/**
 * V4: Luxury Multi-Layer Silk Folio
 * ----------------------------------
 * Completely redesigned with zero V1 overlap:
 * - Rich tinted silk gift-box trifold cover with stitched recessed frame & CLEAN top plaque
 *   (NO text ever colliding behind the vertical ribbon!)
 * - 3-STAGE layered reveal:
 *     1) Satin cross-ribbons untie & glide off
 *     2) Outer 3D silk doors swing open (`rotateY`)
 *     3) Inner translucent embossed vellum sheet softly lifts away
 * - Inside uses subtle golden shimmer bokeh (NO orange/pink falling petals!)
 * - Stacked multi-layer editorial hero card deck, staggered tilted family story cards,
 *   3D flip date card, magazine-numbered 2-column event grid, & stamped postcard RSVP!
 */

function buildCalendarUrl(ev: WeddingEvent, lang: Language): string {
  const title = encodeURIComponent(
    `${weddingData.couple.brideFirst[lang]} ${weddingData.couple.connector[lang]} ${weddingData.couple.groomFirst[lang]} — ${ev.title[lang]}`,
  );
  const details = encodeURIComponent(`${ev.subtitle[lang]} (${ev.dressCode[lang]})`);
  const location = encodeURIComponent(`${ev.venue[lang]}, ${ev.address[lang]}`);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${ev.startIso}/${ev.endIso}&details=${details}&location=${location}`;
}

export default function FloralFolioVersion({
  lang,
  palette,
}: {
  lang: Language;
  palette: SilkPalette;
}) {
  const isHindi = lang === 'hi';
  const audio = useAmbientAudio();

  const [stage, setStage] = useState<0 | 1 | 2 | 3>(0); // 0 closed, 1 ribbons off, 2 vellum lift, 3 open
  const [cardFlipped, setCardFlipped] = useState(false);

  const [rsvpName, setRsvpName] = useState('');
  const [rsvpGuests, setRsvpGuests] = useState('2');
  const [rsvpStatus, setRsvpStatus] = useState<'yes' | 'maybe'>('yes');
  const [rsvpMsg, setRsvpMsg] = useState('');
  const [rsvpSent, setRsvpSent] = useState(false);

  const isOpen = stage === 3;
  useLenisScroll(isOpen);

  const handleOpen = useCallback(() => {
    if (stage > 0) return;
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(25);
      } catch {
        // ignore
      }
    }
    void audio.play();
    setStage(1);
    window.setTimeout(() => setStage(2), 680);
    window.setTimeout(() => setStage(3), 1480);
  }, [audio, stage]);

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setStage(0);
  }, []);

  const handleRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    const body = [
      `💌 ${weddingData.couple.brideFirst[lang]} & ${weddingData.couple.groomFirst[lang]}`,
      `Name: ${rsvpName.trim()}`,
      `Status: ${rsvpStatus === 'yes' ? weddingData.rsvp.fields.yesOption[lang] : weddingData.rsvp.fields.maybeOption[lang]}`,
      rsvpStatus === 'yes' ? `Guests: ${rsvpGuests}` : '',
      rsvpMsg.trim() ? `Wishes: ${rsvpMsg.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    setRsvpSent(true);
    window.open(
      `https://wa.me/${weddingData.rsvp.whatsappNumber}?text=${encodeURIComponent(body)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <div
      className="relative min-h-screen w-full overflow-x-clip transition-colors duration-500"
      style={{ backgroundColor: palette.pageBg, color: palette.ink }}
    >
      {isOpen && <AudioToggle isPlaying={audio.isPlaying} onToggle={audio.toggle} lang={lang} />}

      {/* ================= BESPOKE STACKED LUXURY SUITE COVER ================= */}
      <AnimatePresence>
        {stage < 3 && (
          <motion.div
            key="layered-silk-folio-cover"
            exit={{ opacity: 0, transition: { duration: 0.45 } }}
            style={{
              perspective: 1500,
              background: `radial-gradient(ellipse at 20% 12%, #ffffff 0%, ${palette.silkLight} 48%, ${palette.silkMid} 100%)`,
            }}
            className="fixed inset-0 z-40 overflow-hidden select-none flex flex-col items-center justify-center px-5 silk-linen-overlay"
          >
            {/* Subtle directional sunlight shadow */}
            <div
              className="pointer-events-none absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full blur-3xl opacity-50"
              style={{ background: 'radial-gradient(circle, #ffffff 0%, transparent 72%)' }}
            />

            {/* Symmetrically fanned 3-layer ARCHED invitation suite */}
            <div className="relative w-full max-w-[308px] sm:max-w-[366px] h-[448px] sm:h-[498px]">
              {/* Layer 1 (Back Left Wing): Matching Arched Silk Backing Card */}
              <motion.div
                animate={
                  stage >= 2
                    ? { opacity: 0, scale: 0.92, rotate: -18, x: -90 }
                    : stage >= 1
                      ? { rotate: -10, x: -42, y: 8 }
                      : { rotate: -6.5, x: -30, y: 6 }
                }
                transition={{ duration: 0.85, ease: [0.6, 0, 0.3, 1] }}
                style={{
                  transformOrigin: 'bottom center',
                  background: `linear-gradient(155deg, ${palette.silkLight} 0%, ${palette.silkMid} 48%, ${palette.silkDeep} 100%)`,
                }}
                className="absolute inset-0 rounded-t-[190px] rounded-b-[22px] border border-white/60 shadow-[0_26px_58px_-20px_rgba(32,16,44,0.3)] silk-linen-overlay will-change-transform"
              >
                <div
                  className="absolute inset-3 rounded-t-[178px] rounded-b-[16px] border border-white/40 pointer-events-none"
                />
              </motion.div>

              {/* Layer 2 (Back Right Wing): Matching Arched Champagne-Edged Ivory Card */}
              <motion.div
                animate={
                  stage >= 2
                    ? { opacity: 0, scale: 0.92, rotate: 18, x: 90 }
                    : stage >= 1
                      ? { rotate: 10, x: 42, y: 8 }
                      : { rotate: 6.5, x: 30, y: 6 }
                }
                transition={{ duration: 0.85, ease: [0.6, 0, 0.3, 1] }}
                style={{
                  transformOrigin: 'bottom center',
                  borderColor: palette.accentSoft,
                  background: `linear-gradient(180deg, #fffdf9 0%, ${palette.pageBgAlt} 100%)`,
                }}
                className="absolute inset-0 rounded-t-[190px] rounded-b-[22px] border shadow-[0_24px_54px_-18px_rgba(32,16,44,0.22)] will-change-transform"
              >
                <div
                  className="absolute inset-3 rounded-t-[178px] rounded-b-[16px] border opacity-55 pointer-events-none"
                  style={{ borderColor: palette.accent }}
                />
              </motion.div>

              {/* Layer 3 (Front Center): Arched Top Letterpress Invitation Card */}
              <motion.div
                animate={
                  stage >= 2
                    ? { y: '-115%', opacity: 0, scale: 0.96 }
                    : stage >= 1
                      ? { y: -12, scale: 1.02 }
                      : { y: 0, scale: 1 }
                }
                transition={{ duration: 0.92, ease: [0.65, 0, 0.35, 1] }}
                className="absolute inset-0 rounded-t-[190px] rounded-b-[22px] bg-gradient-to-b from-[#ffffff] via-[#fffdf9] to-[#f8f4ee] border border-white shadow-[0_32px_72px_-20px_rgba(32,16,44,0.28)] flex flex-col items-center justify-between pt-11 sm:pt-12 pb-24 px-6 text-center overflow-hidden will-change-transform"
              >
                {/* Delicate inner arch foil border */}
                <div
                  className="pointer-events-none absolute inset-3 rounded-t-[178px] rounded-b-[16px] border opacity-65"
                  style={{ borderColor: palette.accentSoft }}
                />

                {/* Top monogram emblem + clean subtitle with generous gap */}
                <div className="relative z-10 flex flex-col items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-full border flex items-center justify-center"
                    style={{ borderColor: palette.accentSoft, backgroundColor: palette.pageBg }}
                  >
                    <span
                      className="font-royalSerif text-[11px] tracking-[0.2em] font-semibold"
                      style={{ color: palette.ink }}
                    >
                      {weddingData.monogram}
                    </span>
                  </div>
                  <p
                    className={`text-[10px] tracking-[0.28em] uppercase ${
                      isHindi ? 'font-hindiBody normal-case text-xs tracking-wider' : 'font-englishBody'
                    }`}
                    style={{ color: palette.inkSoft }}
                  >
                    {isHindi ? 'शुभ विवाह निमंत्रण' : 'Together With Their Families'}
                  </p>
                </div>

                {/* Couple names with clean breathing space (zero matra overlap!) */}
                <div className="relative z-10 mt-5 mb-2">
                  <h1
                    className={`text-4xl sm:text-[3.1rem] leading-[1.28] ${
                      isHindi ? 'font-hindiDisplay' : 'font-englishScript text-[3.35rem] sm:text-[3.75rem] leading-[1.1]'
                    }`}
                    style={{ color: palette.ink }}
                  >
                    {weddingData.couple.brideFirst[lang]}
                    <span
                      className="block text-2xl sm:text-3xl font-englishDisplay italic my-0.5 leading-none"
                      style={{ color: palette.accent }}
                    >
                      &amp;
                    </span>
                    {weddingData.couple.groomFirst[lang]}
                  </h1>
                  <div
                    className="h-[1px] w-14 mx-auto my-3.5 opacity-70"
                    style={{ backgroundColor: palette.accent }}
                  />
                  <p
                    className="text-[11px] tracking-[0.2em] uppercase font-medium"
                    style={{ color: palette.inkSoft }}
                  >
                    {weddingData.weddingDate.displayFull[lang]}
                  </p>
                </div>

                {/* Luxury Horizontal Silk Ribbon Belt + Tailored Side Bow */}
                <motion.div
                  animate={stage >= 1 ? { x: '112%', opacity: 0 } : { x: '0%', opacity: 1 }}
                  transition={{ duration: 0.62, ease: [0.55, 0, 0.25, 1] }}
                  className="absolute inset-x-0 bottom-10 h-11 shadow-[0_8px_22px_-6px_rgba(32,16,44,0.26)] border-y border-white/75 flex items-center justify-center"
                  style={{
                    background: `linear-gradient(180deg, ${palette.silkDeep} 0%, ${palette.silkMid} 42%, ${palette.silkLight} 65%, ${palette.silkDeep} 100%)`,
                  }}
                >
                  {/* Gold stitched edge whisper */}
                  <div className="w-full h-[1px] opacity-35 bg-white" />
                </motion.div>

                {/* Clickable Tailored Satin Bow sitting cleanly on the lower-third ribbon */}
                <motion.button
                  type="button"
                  onClick={handleOpen}
                  animate={stage >= 1 ? { scale: 0.6, opacity: 0, x: 40 } : { scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  whileHover={stage > 0 ? {} : { scale: 1.07 }}
                  whileTap={stage > 0 ? {} : { scale: 0.94 }}
                  aria-label="Untie silk ribbon to open invitation suite"
                  className="absolute left-1/2 -translate-x-1/2 bottom-[22px] z-20 flex items-center justify-center w-36 h-20 focus:outline-none"
                >
                  {stage === 0 && (
                    <span className="pointer-events-none absolute w-16 h-16 rounded-full bg-white/50 blur-lg animate-ping-slow" />
                  )}
                  {/* Ribbon tails */}
                  <div
                    className="absolute top-[55%] left-[37%] w-5 h-14 origin-top rotate-[22deg] shadow-md"
                    style={{
                      background: `linear-gradient(90deg, ${palette.ribbonDark}, ${palette.ribbonLight}, ${palette.ribbonDark})`,
                      clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%)',
                    }}
                  />
                  <div
                    className="absolute top-[55%] right-[37%] w-5 h-14 origin-top -rotate-[22deg] shadow-md"
                    style={{
                      background: `linear-gradient(90deg, ${palette.ribbonDark}, ${palette.ribbonLight}, ${palette.ribbonDark})`,
                      clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%)',
                    }}
                  />
                  {/* Left bow loop */}
                  <div
                    className="absolute right-[48%] top-[24%] w-14 h-9 rounded-l-[28px] rounded-r-[10px] -rotate-[8deg] shadow-[0_8px_18px_rgba(32,16,44,0.22),inset_0_3px_6px_rgba(255,255,255,0.9)]"
                    style={{
                      background: `linear-gradient(175deg, #ffffff 0%, ${palette.ribbonLight} 40%, ${palette.ribbonDark} 75%, ${palette.ribbonMid} 100%)`,
                    }}
                  />
                  {/* Right bow loop */}
                  <div
                    className="absolute left-[48%] top-[24%] w-14 h-9 rounded-r-[28px] rounded-l-[10px] rotate-[8deg] shadow-[0_8px_18px_rgba(32,16,44,0.22),inset_0_3px_6px_rgba(255,255,255,0.9)]"
                    style={{
                      background: `linear-gradient(185deg, #ffffff 0%, ${palette.ribbonLight} 40%, ${palette.ribbonDark} 75%, ${palette.ribbonMid} 100%)`,
                    }}
                  />
                  {/* Pearl-gold knot */}
                  <div
                    className="relative z-10 w-8 h-7 rounded-[10px] shadow-[0_5px_14px_rgba(32,16,44,0.28),inset_0_2px_4px_rgba(255,255,255,0.95)] flex items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, #ffffff, ${palette.ribbonMid}, ${palette.ribbonDark})`,
                    }}
                  >
                    <Flower2 className="w-3.5 h-3.5" style={{ color: palette.accent }} />
                  </div>
                </motion.button>
              </motion.div>
            </div>

            {/* Clean minimal bottom prompt */}
            <motion.p
              animate={stage >= 1 ? { opacity: 0, y: 14 } : { opacity: 0.85, y: 0 }}
              transition={{ duration: 0.32 }}
              className={`relative z-20 mt-8 text-xs tracking-[0.22em] ${
                isHindi ? 'font-hindiBody tracking-wider text-sm' : 'font-englishBody uppercase text-[10px]'
              }`}
              style={{ color: palette.ink }}
            >
              {isHindi ? 'रिबन बो छूकर खोलें' : 'Tap the bow to untie the suite'}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= HERO: MULTI-LAYERED STACKED EDITORIAL DECK ================= */}
      <main className="relative z-10 w-full">
        <section
          className="relative min-h-screen flex flex-col items-center justify-center px-5 pt-24 pb-20 overflow-hidden silk-linen-texture"
          style={{
            background: `radial-gradient(ellipse at 50% 0%, ${palette.silkLight} 0%, ${palette.pageBg} 58%, ${palette.pageBgAlt} 100%)`,
          }}
        >
          {/* Dreamy golden/silk shimmer bokeh — NO orange/pink V1 petals! */}
          {isOpen && <PetalCanvas mode="cover" />}

          <div className="relative z-10 max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center gap-12 lg:gap-10">
            {/* Left / Top Editorial Typography Layer */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
              transition={{ duration: 0.85 }}
              className="text-center lg:text-left"
            >
              <div
                className="inline-flex items-center gap-2 rounded-full border bg-white/75 backdrop-blur-sm px-4 py-1 text-[11px] font-semibold tracking-[0.22em] uppercase mb-5 shadow-sm"
                style={{ borderColor: palette.border, color: palette.accent }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isHindi ? '॥ जय महाश्रमण · श्री गणेशाय नमः ॥' : 'Save The Royal Date'}</span>
              </div>

              <h1
                className={`text-5xl sm:text-7xl leading-[1.08] ${
                  isHindi ? 'font-hindiDisplay' : 'font-englishScript text-7xl sm:text-8xl'
                }`}
                style={{ color: palette.ink }}
              >
                {weddingData.couple.brideFirst[lang]}
                <span className="block text-3xl sm:text-4xl my-1 italic font-englishDisplay" style={{ color: palette.accent }}>
                  &amp;
                </span>
                {weddingData.couple.groomFirst[lang]}
              </h1>

              <div
                className="mt-6 h-[1px] w-24 mx-auto lg:mx-0 opacity-70"
                style={{ backgroundColor: palette.accent }}
              />

              <p
                className={`mt-4 text-sm sm:text-base max-w-md mx-auto lg:mx-0 leading-relaxed ${
                  isHindi ? 'font-hindiBody' : 'font-englishDisplay text-xl italic'
                }`}
                style={{ color: palette.inkSoft }}
              >
                {weddingData.chapter1.introLine[lang]}
              </p>

              {/* Editorial date badge */}
              <div
                className="mt-7 inline-flex items-center gap-4 rounded-2xl border bg-white/85 px-5 py-3 shadow-sm"
                style={{ borderColor: palette.border }}
              >
                <div className="text-center pr-4 border-r" style={{ borderColor: palette.border }}>
                  <p className="font-englishDisplay text-3xl font-bold leading-none" style={{ color: palette.ink }}>
                    {weddingData.weddingDate.day[lang]}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.2em] mt-0.5" style={{ color: palette.accent }}>
                    {weddingData.weddingDate.month[lang]}
                  </p>
                </div>
                <div className="text-left">
                  <p className="text-xs font-semibold" style={{ color: palette.ink }}>
                    {weddingData.weddingDate.weekday[lang]}, {weddingData.weddingDate.year[lang]}
                  </p>
                  <p className="text-[11px]" style={{ color: palette.inkSoft }}>
                    {weddingData.weddingDate.venueCity[lang]}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right Stacked Multi-Layer Card Deck */}
            <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[350px] h-[410px] sm:h-[445px]">
              {/* Back Layer 1: Silk tinted rotated card */}
              <motion.div
                initial={{ opacity: 0, rotate: -12, x: -30 }}
                animate={isOpen ? { opacity: 1, rotate: -7, x: -18 } : { opacity: 0 }}
                transition={{ duration: 0.9, delay: 0.15 }}
                className="absolute inset-4 rounded-t-[170px] rounded-b-3xl border border-white/75 shadow-lg"
                style={{
                  background: `linear-gradient(155deg, ${palette.silkMid}, ${palette.silkDeep})`,
                }}
              />

              {/* Middle Layer 2: Champagne translucent vellum frame */}
              <motion.div
                initial={{ opacity: 0, rotate: 10, x: 26 }}
                animate={isOpen ? { opacity: 0.9, rotate: 5, x: 16 } : { opacity: 0 }}
                transition={{ duration: 0.9, delay: 0.25 }}
                className="absolute inset-4 rounded-t-[170px] rounded-b-3xl border-2 bg-white/60 backdrop-blur-md shadow-xl"
                style={{ borderColor: palette.accentSoft }}
              />

              {/* Front Layer 3: Main crisp arch photo */}
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                animate={isOpen ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0 }}
                transition={{ duration: 0.95, delay: 0.2 }}
                className="absolute inset-3 rounded-t-[175px] rounded-b-3xl bg-white p-2.5 shadow-[0_32px_68px_-22px_rgba(32,16,44,0.3)] border border-white"
              >
                <div className="w-full h-full overflow-hidden rounded-t-[164px] rounded-b-2xl">
                  <img src={palaceImg} alt="Palace courtyard" className="w-full h-full object-cover" />
                </div>
              </motion.div>

              {/* Floating Layer 4: Embossed Monogram Seal overlapping bottom-left corner */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={isOpen ? { opacity: 1, scale: 1 } : { opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.65 }}
                className="absolute -bottom-2 -left-1 sm:-left-3 w-20 h-20 rounded-full border-2 border-white shadow-xl flex flex-col items-center justify-center text-white"
                style={{
                  background: `radial-gradient(circle at 35% 30%, ${palette.silkLight}, ${palette.silkDeep})`,
                }}
              >
                <span className="font-royalSerif text-sm tracking-[0.2em] font-semibold">
                  {weddingData.monogram}
                </span>
                <span className="text-[7px] uppercase tracking-[0.2em] opacity-90">2026</span>
              </motion.div>

              {/* Floating Layer 5: Mini Ganesha blessing medallion top-right */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={isOpen ? { opacity: 1, scale: 1 } : { opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.75 }}
                className="absolute -top-1 -right-1 sm:-right-2 w-16 h-16 rounded-full border-2 bg-white p-0.5 shadow-xl overflow-hidden"
                style={{ borderColor: palette.accent }}
              >
                <img src={ganeshaImg} alt="Lord Ganesha" className="w-full h-full object-cover rounded-full" />
              </motion.div>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 2.1, repeat: Infinity }}
            className="relative z-10 mt-14 flex flex-col items-center opacity-75"
            style={{ color: palette.ink }}
          >
            <span className="text-[10px] uppercase tracking-[0.24em]">
              {weddingData.invocation.scrollHint[lang]}
            </span>
            <ChevronDown className="w-4 h-4 mt-1" />
          </motion.div>
        </section>

        {/* ================= STAGGERED LAYERED STORY CARDS ================= */}
        <section className="relative py-24 px-5" style={{ backgroundColor: palette.cardBg }}>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-[11px] uppercase tracking-[0.3em] mb-2" style={{ color: palette.accent }}>
              {weddingData.chapter1.badge[lang]}
            </p>
            <h2 className={`text-4xl sm:text-5xl mb-3 ${isHindi ? 'font-hindiDisplay' : 'font-englishScript text-6xl'}`} style={{ color: palette.ink }}>
              {weddingData.chapter1.titlePrimary[lang]} {weddingData.chapter1.titleSecondary[lang]}
            </h2>
            <div className="space-y-1 text-sm max-w-xl mx-auto" style={{ color: palette.inkSoft }}>
              {weddingData.invocation.jainVerse[lang].map((line, i) => (
                <p key={i} className={isHindi ? 'font-hindiBody' : 'font-englishDisplay text-lg italic'}>{line}</p>
              ))}
            </div>
          </div>

          {/* Tilted overlapping Bride & Groom cards that straighten on scroll */}
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 items-stretch">
            {[weddingData.chapter1.bride, weddingData.chapter1.groom].map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 34, rotate: i === 0 ? -3 : 3 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div
                  className="absolute inset-0 rounded-[28px] -rotate-2 opacity-60"
                  style={{ backgroundColor: palette.pageBgAlt }}
                />
                <div
                  className="relative h-full rounded-[28px] border bg-white p-8 sm:p-10 text-center shadow-[0_20px_48px_-22px_rgba(32,16,44,0.2)]"
                  style={{ borderColor: palette.border }}
                >
                  <span
                    className="inline-block rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] mb-3"
                    style={{ backgroundColor: palette.pageBgAlt, color: palette.accent }}
                  >
                    {p.prefix[lang]}
                  </span>
                  <h3 className={`text-4xl mb-5 ${isHindi ? 'font-hindiDisplay' : 'font-englishScript text-5xl'}`} style={{ color: palette.ink }}>
                    {p.fullName[lang]}
                  </h3>
                  <div className="space-y-4 text-sm" style={{ color: palette.inkSoft }}>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] mb-1" style={{ color: palette.accent }}>{p.grandparentLabel[lang]}</p>
                      {p.grandparents.map((g, idx) => <p key={idx}>{g[lang]}</p>)}
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] mb-1" style={{ color: palette.accent }}>{p.parentLabel[lang]}</p>
                      {p.parents.map((pt, idx) => <p key={idx}>{pt[lang]}</p>)}
                    </div>
                    <p className="font-bold pt-1" style={{ color: palette.ink }}>{p.city[lang]}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================= 3D FLIP SILK DATE CARD ================= */}
        <section
          className="py-24 px-5 text-center"
          style={{
            background: `linear-gradient(160deg, ${palette.pageBgAlt} 0%, ${palette.silkLight} 100%)`,
          }}
        >
          <p className="text-[11px] uppercase tracking-[0.28em] mb-2" style={{ color: palette.accent }}>
            {weddingData.chapter2.badge[lang]}
          </p>
          <h2 className={`text-4xl sm:text-5xl mb-10 ${isHindi ? 'font-hindiDisplay' : 'font-englishScript text-6xl'}`} style={{ color: palette.ink }}>
            {weddingData.chapter2.titlePrimary[lang]} {weddingData.chapter2.titleSecondary[lang]}
          </h2>

          <div style={{ perspective: 1100 }} className="max-w-sm mx-auto">
            <motion.button
              type="button"
              onClick={() => setCardFlipped((f) => !f)}
              animate={{ rotateY: cardFlipped ? 180 : 0 }}
              transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative w-full h-56 rounded-3xl cursor-pointer focus:outline-none"
            >
              {/* Front */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  background: `linear-gradient(135deg, ${palette.silkMid}, ${palette.silkDeep})`,
                }}
                className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border-2 border-white shadow-2xl p-6 text-white"
              >
                <div className="absolute inset-3 rounded-2xl border border-white/40 pointer-events-none" />
                <Sparkles className="w-7 h-7 mb-3" style={{ color: palette.accentSoft }} />
                <p className={`text-xl font-semibold ${isHindi ? 'font-hindiDisplay' : 'font-englishDisplay text-2xl'}`}>
                  {isHindi ? 'तिथि देखने हेतु कार्ड पलटें' : 'Tap to flip date card'}
                </p>
                <p className="text-[10px] uppercase tracking-[0.26em] mt-2 opacity-80">
                  {weddingData.monogram}
                </p>
              </div>
              {/* Back */}
              <div
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', borderColor: palette.accent }}
                className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border-2 bg-white shadow-2xl p-6"
              >
                <p className="text-xs uppercase tracking-[0.26em]" style={{ color: palette.accent }}>
                  {weddingData.weddingDate.weekday[lang]}
                </p>
                <p className={`text-5xl font-bold my-1 ${isHindi ? 'font-hindiDisplay' : 'font-royalSerif'}`} style={{ color: palette.ink }}>
                  {weddingData.weddingDate.day[lang]}
                </p>
                <p className={`text-xl ${isHindi ? 'font-hindiDisplay' : 'font-englishDisplay text-2xl'}`} style={{ color: palette.inkSoft }}>
                  {weddingData.weddingDate.month[lang]} {weddingData.weddingDate.year[lang]}
                </p>
                <p className="text-xs mt-2 font-medium" style={{ color: palette.accent }}>
                  {weddingData.weddingDate.venueCity[lang]}
                </p>
              </div>
            </motion.button>
          </div>
        </section>

        {/* ================= MAGAZINE-NUMBERED 2-COLUMN EVENTS ================= */}
        <section className="py-24 px-5" style={{ backgroundColor: palette.cardBg }}>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-[11px] uppercase tracking-[0.28em] mb-2" style={{ color: palette.accent }}>
                {weddingData.chapterEvents.badge[lang]}
              </p>
              <h2 className={`text-4xl sm:text-5xl ${isHindi ? 'font-hindiDisplay' : 'font-englishScript text-6xl'}`} style={{ color: palette.ink }}>
                {weddingData.chapterEvents.titlePrimary[lang]} {weddingData.chapterEvents.titleSecondary[lang]}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {weddingData.chapterEvents.list.map((ev, i) => (
                <motion.div
                  key={ev.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  className="relative overflow-hidden rounded-3xl border p-6 flex flex-col justify-between shadow-sm"
                  style={{ borderColor: palette.border, backgroundColor: palette.pageBg }}
                >
                  {/* Oversized faint magazine index numeral */}
                  <span
                    className="pointer-events-none select-none absolute -top-4 -right-2 font-englishDisplay text-8xl font-bold opacity-[0.09]"
                    style={{ color: palette.silkDeep }}
                    aria-hidden="true"
                  >
                    0{i + 1}
                  </span>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between text-xs mb-2.5">
                      <span className="font-semibold" style={{ color: palette.accent }}>{ev.date[lang]}</span>
                      <span className="inline-flex items-center gap-1" style={{ color: palette.inkSoft }}>
                        <Clock className="w-3 h-3" /> {ev.time[lang]}
                      </span>
                    </div>
                    <h3 className={`text-xl font-bold ${isHindi ? 'font-hindiDisplay' : 'font-englishDisplay text-2xl'}`} style={{ color: palette.ink }}>
                      {ev.title[lang]}
                    </h3>
                    <p className="text-xs mt-1.5" style={{ color: palette.inkSoft }}>{ev.venue[lang]} · {ev.address[lang]}</p>
                    <p className="text-[11px] mt-1.5 font-medium" style={{ color: palette.accent }}>{ev.dressCode[lang]}</p>
                  </div>

                  <div className="relative z-10 flex gap-2 mt-5 pt-3 border-t" style={{ borderColor: palette.border }}>
                    <a
                      href={ev.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-white py-1.5 text-[11px] font-semibold border transition hover:opacity-80"
                      style={{ borderColor: palette.border, color: palette.ink }}
                    >
                      <MapPin className="w-3 h-3" /> {weddingData.chapterEvents.mapBtn[lang]}
                    </a>
                    <a
                      href={buildCalendarUrl(ev, lang)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1 rounded-full py-1.5 text-[11px] font-semibold text-white transition hover:brightness-110"
                      style={{ backgroundColor: palette.silkDeep }}
                    >
                      <CalendarPlus className="w-3 h-3" /> {weddingData.chapterEvents.calendarBtn[lang]}
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= STAMPED POSTCARD RSVP & FOOTER ================= */}
        <section
          className="py-24 px-5"
          style={{
            background: `linear-gradient(180deg, ${palette.pageBgAlt} 0%, ${palette.silkMid} 100%)`,
          }}
        >
          <div className="relative max-w-md mx-auto rounded-3xl border-2 border-white bg-white p-6 sm:p-8 shadow-[0_28px_64px_-22px_rgba(32,16,44,0.28)]">
            {/* Corner postage monogram stamp */}
            <div
              className="absolute top-4 right-4 w-12 h-14 border border-dashed flex flex-col items-center justify-center rotate-3 opacity-80"
              style={{ borderColor: palette.silkDeep, backgroundColor: palette.pageBg }}
            >
              <span className="font-royalSerif text-[10px] font-bold" style={{ color: palette.ink }}>
                {weddingData.monogram}
              </span>
              <span className="text-[7px] uppercase tracking-wider" style={{ color: palette.accent }}>RSVP</span>
            </div>

            <h2 className={`text-3xl sm:text-4xl mb-1 pr-14 ${isHindi ? 'font-hindiDisplay' : 'font-englishScript text-5xl'}`} style={{ color: palette.ink }}>
              {weddingData.rsvp.titlePrimary[lang]} {weddingData.rsvp.titleSecondary[lang]}
            </h2>
            <p className="text-xs mb-6 pr-12" style={{ color: palette.inkSoft }}>{weddingData.rsvp.subtitle[lang]}</p>

            <form onSubmit={handleRsvp} className="space-y-3.5">
              <input
                type="text"
                required
                value={rsvpName}
                onChange={(e) => setRsvpName(e.target.value)}
                placeholder={weddingData.rsvp.fields.namePlaceholder[lang]}
                className="w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none"
                style={{ borderColor: palette.border, backgroundColor: palette.pageBg, color: palette.ink }}
              />
              <div className="grid grid-cols-2 gap-2">
                {(['yes', 'maybe'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setRsvpStatus(opt)}
                    className="rounded-xl py-2 text-xs font-semibold border transition"
                    style={
                      rsvpStatus === opt
                        ? { backgroundColor: palette.ink, borderColor: palette.ink, color: '#ffffff' }
                        : { backgroundColor: '#ffffff', borderColor: palette.border, color: palette.inkSoft }
                    }
                  >
                    {opt === 'yes' ? weddingData.rsvp.fields.yesOption[lang] : weddingData.rsvp.fields.maybeOption[lang]}
                  </button>
                ))}
              </div>
              {rsvpStatus === 'yes' && (
                <select
                  value={rsvpGuests}
                  onChange={(e) => setRsvpGuests(e.target.value)}
                  className="w-full rounded-xl border px-4 py-2.5 text-sm"
                  style={{ borderColor: palette.border, backgroundColor: palette.pageBg, color: palette.ink }}
                >
                  {['1', '2', '3', '4', '5', '6+'].map((n) => (
                    <option key={n} value={n}>{n} {weddingData.rsvp.fields.guestsLabel[lang]}</option>
                  ))}
                </select>
              )}
              <textarea
                rows={2}
                value={rsvpMsg}
                onChange={(e) => setRsvpMsg(e.target.value)}
                placeholder={weddingData.rsvp.fields.messagePlaceholder[lang]}
                className="w-full rounded-xl border px-4 py-2.5 text-sm resize-none focus:outline-none"
                style={{ borderColor: palette.border, backgroundColor: palette.pageBg, color: palette.ink }}
              />
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 rounded-full text-white py-3 text-sm font-semibold shadow-lg transition hover:brightness-110"
                style={{ backgroundColor: palette.ink }}
              >
                <Send className="w-4 h-4" />
                {weddingData.rsvp.fields.submitBtn[lang]}
              </button>
              {rsvpSent && <p className="text-center text-xs text-emerald-700 font-medium">{weddingData.rsvp.fields.successMsg[lang]}</p>}
            </form>
          </div>

          <div className="text-center mt-12 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/85 px-5 py-2 text-xs font-semibold hover:bg-white transition shadow-sm"
              style={{ color: palette.ink }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {isHindi ? 'फोलियो पुनः खोलें' : 'Replay Layered Folio'}
            </button>
            <p className="text-xs tracking-widest uppercase font-medium" style={{ color: palette.ink }}>
              {weddingData.couple.hashtag}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
