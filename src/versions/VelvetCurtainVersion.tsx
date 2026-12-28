import React, { useCallback, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { CalendarPlus, ChevronDown, Clock, MapPin, RotateCcw, Send, Sparkles } from 'lucide-react';
import ganeshaImg from '../assets/ganesha.jpg';
import palaceImg from '../assets/palace.jpg';
import { Language, WeddingEvent, weddingData } from '../data/weddingData';
import { SilkPalette } from '../data/palettes';
import { useAmbientAudio } from '../hooks/useAmbientAudio';
import { useLenisScroll } from '../hooks/useLenisScroll';
import { AudioToggle } from '../components/AudioToggle';
import { PetalCanvas } from '../components/PetalCanvas';
import { LotusIcon } from '../components/Ornaments';

/**
 * V3: Pleated Silk Curtain & Double-Arch Layers
 * ----------------------------------------------
 * - Luminous pleated silk drapes matching the live selected palette (default: Silk Magenta)
 * - Bound horizontally by a 3D champagne satin ribbon sash & embossed monogram clasp
 * - Parting reveals a TRIPLE-LAYERED scalloped Mughal arch with offset silk backing,
 *   vertical silk scroll-progress thread, ribbon-wrapped unwrap date card, & magazine cards!
 */

function buildCalendarUrl(ev: WeddingEvent, lang: Language): string {
  const title = encodeURIComponent(
    `${weddingData.couple.brideFirst[lang]} ${weddingData.couple.connector[lang]} ${weddingData.couple.groomFirst[lang]} — ${ev.title[lang]}`,
  );
  const details = encodeURIComponent(`${ev.subtitle[lang]} (${ev.dressCode[lang]})`);
  const location = encodeURIComponent(`${ev.venue[lang]}, ${ev.address[lang]}`);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${ev.startIso}/${ev.endIso}&details=${details}&location=${location}`;
}

export default function VelvetCurtainVersion({
  lang,
  palette,
}: {
  lang: Language;
  palette: SilkPalette;
}) {
  const isHindi = lang === 'hi';
  const audio = useAmbientAudio();

  const [parting, setParting] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [dateRevealed, setDateRevealed] = useState(false);

  const [rsvpName, setRsvpName] = useState('');
  const [rsvpGuests, setRsvpGuests] = useState('2');
  const [rsvpStatus, setRsvpStatus] = useState<'yes' | 'maybe'>('yes');
  const [rsvpMsg, setRsvpMsg] = useState('');
  const [rsvpSent, setRsvpSent] = useState(false);

  useLenisScroll(isOpen);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  const handleOpen = useCallback(() => {
    if (parting || isOpen) return;
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(30);
      } catch {
        // ignore
      }
    }
    setParting(true);
    void audio.play();
    window.setTimeout(() => setIsOpen(true), 1200);
  }, [audio, isOpen, parting]);

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIsOpen(false);
    setParting(false);
  }, []);

  const handleRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    const body = [
      `✨ ${weddingData.couple.brideFirst[lang]} ${weddingData.couple.connector[lang]} ${weddingData.couple.groomFirst[lang]}`,
      `Name: ${rsvpName.trim()}`,
      `Status: ${rsvpStatus === 'yes' ? weddingData.rsvp.fields.yesOption[lang] : weddingData.rsvp.fields.maybeOption[lang]}`,
      rsvpStatus === 'yes' ? `Guests: ${rsvpGuests}` : '',
      rsvpMsg.trim() ? `Message: ${rsvpMsg.trim()}` : '',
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

      {/* Vertical silk scroll-progress ribbon along right edge */}
      {isOpen && (
        <div
          className="pointer-events-none fixed right-2.5 top-24 bottom-24 z-30 w-[3px] rounded-full overflow-hidden"
          style={{ backgroundColor: `${palette.silkDeep}28` }}
        >
          <motion.div
            style={{
              scaleY: smoothProgress,
              transformOrigin: 'top center',
              background: `linear-gradient(180deg, ${palette.accentSoft}, ${palette.silkDeep}, ${palette.accent})`,
            }}
            className="w-full h-full"
          />
        </div>
      )}

      {/* ================= LUXURY ARCHED GATEFOLD SUITE COVER ================= */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            key="silk-gatefold-cover"
            exit={{ opacity: 0, transition: { duration: 0.45 } }}
            style={{
              perspective: 1600,
              background: `radial-gradient(ellipse at 30% 18%, #ffffff 0%, ${palette.silkLight} 46%, ${palette.silkMid} 100%)`,
            }}
            className="fixed inset-0 z-40 overflow-hidden select-none flex flex-col items-center justify-center px-5 silk-linen-overlay"
          >
            {/* Subtle soft ambient light aura */}
            <div
              className="pointer-events-none absolute w-[520px] h-[520px] rounded-full blur-3xl opacity-45"
              style={{ background: `radial-gradient(circle, #ffffff 0%, ${palette.glow} 65%, transparent 100%)` }}
            />

            {/* Top clean stationery typography (NO cheap pill box!) */}
            <motion.div
              animate={parting ? { opacity: 0, y: -20 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.42 }}
              className="relative z-20 text-center mb-6 sm:mb-8"
            >
              <p
                className="font-englishBody uppercase text-[10px] sm:text-[11px] tracking-[0.34em]"
                style={{ color: palette.inkSoft }}
              >
                {weddingData.weddingDate.displayFull[lang]}
              </p>
              <h1
                className={`mt-1.5 text-3xl sm:text-4xl tracking-wide ${
                  isHindi ? 'font-hindiDisplay' : 'font-royalSerif'
                }`}
                style={{ color: palette.ink }}
              >
                {weddingData.couple.brideFirst[lang]}{' '}
                <span className="font-englishScript text-3xl sm:text-4xl" style={{ color: palette.accent }}>
                  &amp;
                </span>{' '}
                {weddingData.couple.groomFirst[lang]}
              </h1>
            </motion.div>

            {/* Centered Grand Arched Palace Gate with Coffered Panels & Brass Handles */}
            <div
              className="relative z-10 w-full max-w-[316px] sm:max-w-[372px] h-[424px] sm:h-[478px] p-2.5 sm:p-3 rounded-t-[192px] rounded-b-[20px] shadow-[0_38px_85px_-22px_rgba(32,16,44,0.38)] border-2"
              style={{
                borderColor: `${palette.accentSoft}`,
                background: `linear-gradient(160deg, #fffdf8 0%, ${palette.silkLight} 45%, ${palette.silkMid} 100%)`,
              }}
            >
              {/* Inner recessed doorway housing */}
              <div className="relative w-full h-full rounded-t-[180px] rounded-b-[12px] overflow-hidden shadow-[inset_0_8px_28px_rgba(24,10,32,0.28)]">
                {/* Inner glowing palace preview revealed as doors swing open */}
                <div className="absolute inset-0">
                  <img
                    src={palaceImg}
                    alt="Palace courtyard beyond gate"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(180deg, ${palette.silkDark}55 0%, ${palette.silkDark}bb 100%)`,
                    }}
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
                    <LotusIcon className="w-10 h-7 mb-2.5 opacity-95" color={palette.accentSoft} />
                    <p
                      className="font-englishBody text-[10px] uppercase tracking-[0.32em]"
                      style={{ color: palette.accentSoft }}
                    >
                      {isHindi ? 'पधारो सा' : 'Welcome'}
                    </p>
                  </div>
                </div>

                {/* Left 3D Palace Gate Door */}
                <motion.div
                  animate={parting ? { rotateY: -112, opacity: 0.15 } : { rotateY: 0, opacity: 1 }}
                  transition={{ duration: 1.08, delay: 0.22, ease: [0.65, 0, 0.35, 1] }}
                  style={{
                    transformOrigin: 'left center',
                    background: `linear-gradient(160deg, ${palette.silkLight} 0%, ${palette.silkMid} 52%, ${palette.silkDeep} 100%)`,
                  }}
                  className="absolute inset-y-0 left-0 w-1/2 border-r border-[#3b1c2d]/25 shadow-[inset_-10px_0_24px_rgba(24,10,32,0.14)] silk-linen-overlay will-change-transform"
                >
                  {/* Upper arched coffered door panel */}
                  <div
                    className="absolute top-6 left-4 right-3 h-[44%] rounded-tl-[135px] rounded-tr-[4px] rounded-b-[6px] border shadow-[inset_0_3px_10px_rgba(24,10,32,0.14),0_1px_0_rgba(255,255,255,0.55)]"
                    style={{
                      borderColor: `${palette.accent}bb`,
                      background: `linear-gradient(160deg, rgba(255,255,255,0.14), rgba(24,10,32,0.08))`,
                    }}
                  >
                    <div
                      className="absolute inset-2 rounded-tl-[124px] rounded-tr-[2px] rounded-b-[3px] border opacity-55"
                      style={{ borderColor: palette.accentSoft }}
                    />
                  </div>

                  {/* Lower rectangular coffered door panel */}
                  <div
                    className="absolute bottom-6 left-4 right-3 h-[34%] rounded-[6px] border shadow-[inset_0_3px_10px_rgba(24,10,32,0.16),0_1px_0_rgba(255,255,255,0.55)]"
                    style={{
                      borderColor: `${palette.accent}bb`,
                      background: `linear-gradient(160deg, rgba(255,255,255,0.12), rgba(24,10,32,0.12))`,
                    }}
                  >
                    <div
                      className="absolute inset-2 rounded-[3px] border opacity-55"
                      style={{ borderColor: palette.accentSoft }}
                    />
                  </div>

                  {/* Tiny decorative brass studs down outer edge */}
                  {[24, 42, 68, 86].map((pct) => (
                    <span
                      key={pct}
                      className="absolute left-1.5 w-1.5 h-1.5 rounded-full shadow-sm"
                      style={{
                        top: `${pct}%`,
                        background: `radial-gradient(circle at 35% 30%, #fff8dc, ${palette.accent})`,
                      }}
                    />
                  ))}

                  {/* Left Antique-Gold Circular Ring Door Handle */}
                  <motion.div
                    animate={parting ? { rotate: 18, scale: 0.94 } : { rotate: 0, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="absolute right-3.5 sm:right-4 top-[57%] -translate-y-1/2 flex flex-col items-center pointer-events-none"
                  >
                    {/* Brass rosette backplate */}
                    <div
                      className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#fff7dc]/80 shadow-[0_3px_10px_rgba(24,10,32,0.35),inset_0_2px_4px_rgba(255,255,255,0.65)] flex items-center justify-center"
                      style={{
                        background: `radial-gradient(circle at 35% 28%, #fff3c9 0%, ${palette.accent} 62%, #6d4f1c 100%)`,
                      }}
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-[#4a320b]/65 shadow-inner" />
                    </div>
                    {/* Hanging brass pull ring */}
                    <div
                      className="-mt-2.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full border-[3.5px] sm:border-[4px] shadow-[0_6px_12px_rgba(24,10,32,0.35)]"
                      style={{ borderColor: palette.accentSoft }}
                    />
                  </motion.div>
                </motion.div>

                {/* Right 3D Palace Gate Door */}
                <motion.div
                  animate={parting ? { rotateY: 112, opacity: 0.15 } : { rotateY: 0, opacity: 1 }}
                  transition={{ duration: 1.08, delay: 0.22, ease: [0.65, 0, 0.35, 1] }}
                  style={{
                    transformOrigin: 'right center',
                    background: `linear-gradient(200deg, ${palette.silkLight} 0%, ${palette.silkMid} 52%, ${palette.silkDeep} 100%)`,
                  }}
                  className="absolute inset-y-0 right-0 w-1/2 border-l border-white/55 shadow-[inset_10px_0_24px_rgba(24,10,32,0.12)] silk-linen-overlay will-change-transform"
                >
                  {/* Upper arched coffered door panel */}
                  <div
                    className="absolute top-6 right-4 left-3 h-[44%] rounded-tr-[135px] rounded-tl-[4px] rounded-b-[6px] border shadow-[inset_0_3px_10px_rgba(24,10,32,0.14),0_1px_0_rgba(255,255,255,0.55)]"
                    style={{
                      borderColor: `${palette.accent}bb`,
                      background: `linear-gradient(200deg, rgba(255,255,255,0.14), rgba(24,10,32,0.08))`,
                    }}
                  >
                    <div
                      className="absolute inset-2 rounded-tr-[124px] rounded-tl-[2px] rounded-b-[3px] border opacity-55"
                      style={{ borderColor: palette.accentSoft }}
                    />
                  </div>

                  {/* Lower rectangular coffered door panel */}
                  <div
                    className="absolute bottom-6 right-4 left-3 h-[34%] rounded-[6px] border shadow-[inset_0_3px_10px_rgba(24,10,32,0.16),0_1px_0_rgba(255,255,255,0.55)]"
                    style={{
                      borderColor: `${palette.accent}bb`,
                      background: `linear-gradient(200deg, rgba(255,255,255,0.12), rgba(24,10,32,0.12))`,
                    }}
                  >
                    <div
                      className="absolute inset-2 rounded-[3px] border opacity-55"
                      style={{ borderColor: palette.accentSoft }}
                    />
                  </div>

                  {/* Tiny decorative brass studs down outer edge */}
                  {[24, 42, 68, 86].map((pct) => (
                    <span
                      key={pct}
                      className="absolute right-1.5 w-1.5 h-1.5 rounded-full shadow-sm"
                      style={{
                        top: `${pct}%`,
                        background: `radial-gradient(circle at 35% 30%, #fff8dc, ${palette.accent})`,
                      }}
                    />
                  ))}

                  {/* Right Antique-Gold Circular Ring Door Handle */}
                  <motion.div
                    animate={parting ? { rotate: -18, scale: 0.94 } : { rotate: 0, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="absolute left-3.5 sm:left-4 top-[57%] -translate-y-1/2 flex flex-col items-center pointer-events-none"
                  >
                    <div
                      className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#fff7dc]/80 shadow-[0_3px_10px_rgba(24,10,32,0.35),inset_0_2px_4px_rgba(255,255,255,0.65)] flex items-center justify-center"
                      style={{
                        background: `radial-gradient(circle at 35% 28%, #fff3c9 0%, ${palette.accent} 62%, #6d4f1c 100%)`,
                      }}
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-[#4a320b]/65 shadow-inner" />
                    </div>
                    <div
                      className="-mt-2.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full border-[3.5px] sm:border-[4px] shadow-[0_6px_12px_rgba(24,10,32,0.35)]"
                      style={{ borderColor: palette.accentSoft }}
                    />
                  </motion.div>
                </motion.div>

                {/* Invisible full-handle interactive button centered over twin brass knockers */}
                <button
                  type="button"
                  onClick={handleOpen}
                  aria-label="Open royal palace gate"
                  className="absolute inset-0 z-20 cursor-pointer focus:outline-none group flex items-center justify-center"
                >
                  {/* Subtle top-arch monogram plaque that gently fades as gate swings open */}
                  <motion.div
                    animate={parting ? { opacity: 0, scale: 0.85 } : { opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="mt-24 px-3.5 py-1 rounded-full border border-[#fff5d6]/70 bg-[#2a121f]/25 backdrop-blur-sm shadow-sm"
                  >
                    <span className="font-royalSerif text-[11px] tracking-[0.26em] text-white/95">
                      {weddingData.monogram}
                    </span>
                  </motion.div>
                </button>
              </div>
            </div>

            {/* Clean minimal bottom hint */}
            <motion.p
              animate={parting ? { opacity: 0, y: 14 } : { opacity: 0.82, y: 0 }}
              transition={{ duration: 0.32 }}
              className={`relative z-20 mt-7 text-xs tracking-[0.22em] ${
                isHindi ? 'font-hindiBody tracking-wider text-sm' : 'font-englishBody uppercase text-[10px]'
              }`}
              style={{ color: palette.ink }}
            >
              {isHindi ? 'हैंडल छूकर राजद्वार खोलें' : 'Tap the handles to open the gate'}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= HERO: TRIPLE-LAYERED ARCH ================= */}
      <main className="relative z-10 w-full">
        <section
          className="relative min-h-screen flex flex-col items-center justify-center px-5 pt-20 pb-20 text-center overflow-hidden silk-linen-texture"
          style={{
            background: `linear-gradient(175deg, ${palette.silkLight} 0%, ${palette.pageBg} 58%, ${palette.pageBgAlt} 100%)`,
          }}
        >
          <PetalCanvas mode="cover" />

          {/* Triple-layered offset arch composition */}
          <div className="relative z-10 mt-2 w-full max-w-[310px] sm:max-w-[356px]">
            {/* Layer 1: Rear tilted silk backing card */}
            <motion.div
              initial={{ opacity: 0, rotate: -9, x: -24 }}
              animate={isOpen ? { opacity: 0.85, rotate: -6, x: -16 } : { opacity: 0 }}
              transition={{ duration: 0.95, delay: 0.15 }}
              className="absolute inset-0 rounded-t-[190px] rounded-b-3xl border border-white/80 shadow-xl"
              style={{
                background: `linear-gradient(160deg, ${palette.silkMid}, ${palette.silkDeep})`,
              }}
            />

            {/* Layer 2: Middle champagne gold hairline arch */}
            <motion.div
              initial={{ opacity: 0, rotate: 6, x: 18 }}
              animate={isOpen ? { opacity: 1, rotate: 3.5, x: 12 } : { opacity: 0 }}
              transition={{ duration: 0.95, delay: 0.25 }}
              className="absolute inset-0 rounded-t-[190px] rounded-b-3xl border-2 bg-white/45 backdrop-blur-sm shadow-lg"
              style={{ borderColor: palette.accent }}
            />

            {/* Layer 3: Front hero palace arch frame */}
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.94 }}
              animate={isOpen ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="relative p-3 rounded-t-[185px] rounded-b-3xl bg-white border border-white shadow-[0_30px_65px_-20px_rgba(32,16,44,0.28)]"
            >
              <div className="relative overflow-hidden rounded-t-[174px] rounded-b-2xl aspect-[3/4]">
                <img src={palaceImg} alt="Royal palace courtyard" className="w-full h-full object-cover" />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(180deg, transparent 48%, ${palette.silkDark}cc 100%)`,
                  }}
                />
                <div className="absolute inset-x-0 bottom-5 px-4 text-center text-white">
                  <p className="font-englishBody text-[10px] uppercase tracking-[0.28em]" style={{ color: palette.accentSoft }}>
                    {weddingData.weddingDate.weekday[lang]}
                  </p>
                  <p className={`mt-1 text-xl sm:text-2xl ${isHindi ? 'font-hindiDisplay' : 'font-royalSerif'}`}>
                    {weddingData.weddingDate.displayFull[lang]}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative z-10 mt-10"
          >
            <h1
              className={`text-4xl sm:text-6xl md:text-7xl tracking-wide ${
                isHindi ? 'font-hindiDisplay' : 'font-royalSerif'
              }`}
              style={{ color: palette.ink }}
            >
              {weddingData.couple.brideFirst[lang]}{' '}
              <span className="font-englishScript text-4xl sm:text-6xl px-1" style={{ color: palette.accent }}>
                &amp;
              </span>{' '}
              {weddingData.couple.groomFirst[lang]}
            </h1>
            <p
              className={`mt-3 text-sm sm:text-base max-w-md mx-auto leading-relaxed ${
                isHindi ? 'font-hindiBody' : 'font-englishDisplay text-xl italic'
              }`}
              style={{ color: palette.inkSoft }}
            >
              {weddingData.chapter1.introLine[lang]}
            </p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            className="relative z-10 mt-8 flex flex-col items-center opacity-75"
            style={{ color: palette.ink }}
          >
            <span className="text-[10px] uppercase tracking-[0.28em]">
              {weddingData.invocation.scrollHint[lang]}
            </span>
            <ChevronDown className="w-4 h-4 mt-1" />
          </motion.div>
        </section>

        {/* ================= LAYERED BLESSINGS & COUPLE CARDS ================= */}
        <section className="relative py-20 px-5" style={{ backgroundColor: palette.pageBg }}>
          <div
            className="max-w-xl mx-auto rounded-3xl border p-8 sm:p-10 text-center shadow-[0_20px_50px_-24px_rgba(32,16,44,0.16)]"
            style={{ backgroundColor: palette.cardBg, borderColor: palette.border }}
          >
            <img
              src={ganeshaImg}
              alt="Lord Ganesha"
              className="w-24 h-24 rounded-full object-cover mx-auto mb-5 border-2 shadow-md"
              style={{ borderColor: palette.accent }}
            />
            <p className="text-xs font-bold uppercase tracking-[0.22em] mb-2" style={{ color: palette.accent }}>
              {weddingData.invocation.ganeshHeading[lang]}
            </p>
            {weddingData.invocation.ganeshVerse[lang].map((line, i) => (
              <p key={i} className={`text-sm sm:text-base leading-relaxed ${isHindi ? 'font-hindiBody' : 'font-englishDisplay text-xl italic'}`}>
                {line}
              </p>
            ))}
            <LotusIcon className="w-8 h-6 mx-auto my-5 opacity-75" color={palette.accent} />
            <p className="text-xs font-bold uppercase tracking-[0.22em] mb-1.5" style={{ color: palette.accent }}>
              {weddingData.invocation.jainHeading[lang]}
            </p>
            {weddingData.invocation.jainVerse[lang].map((line, i) => (
              <p key={i} className="text-sm sm:text-base leading-relaxed" style={{ color: palette.inkSoft }}>
                {line}
              </p>
            ))}
          </div>

          {/* Offset Layered Silk Cards */}
          <div className="max-w-4xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            {[weddingData.chapter1.bride, weddingData.chapter1.groom].map((person, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="relative"
              >
                {/* Offset background silk plate */}
                <div
                  className="absolute inset-0 rounded-3xl translate-x-2.5 translate-y-2.5 opacity-75"
                  style={{
                    background: `linear-gradient(135deg, ${palette.silkLight}, ${palette.silkMid})`,
                  }}
                />
                <div
                  className="relative rounded-3xl border bg-white p-8 text-center shadow-lg"
                  style={{ borderColor: palette.accentSoft }}
                >
                  <p className="text-[11px] uppercase tracking-[0.22em] mb-1" style={{ color: palette.accent }}>
                    {person.prefix[lang]}
                  </p>
                  <h3
                    className={`text-3xl sm:text-4xl mb-5 ${isHindi ? 'font-hindiDisplay' : 'font-royalSerif'}`}
                    style={{ color: palette.ink }}
                  >
                    {person.fullName[lang]}
                  </h3>
                  <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: palette.accent }}>
                    {person.grandparentLabel[lang]}
                  </p>
                  {person.grandparents.map((g, idx) => (
                    <p key={idx} className="text-sm font-medium">{g[lang]}</p>
                  ))}
                  <p className="mt-4 text-[10px] uppercase tracking-[0.2em]" style={{ color: palette.accent }}>
                    {person.parentLabel[lang]}
                  </p>
                  {person.parents.map((p, idx) => (
                    <p key={idx} className="text-sm font-medium">{p[lang]}</p>
                  ))}
                  <p className="mt-4 text-sm font-bold" style={{ color: palette.ink }}>{person.city[lang]}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================= RIBBON-WRAPPED UNWRAP DATE ================= */}
        <section
          className="relative py-20 px-5 text-center"
          style={{
            background: `linear-gradient(160deg, ${palette.silkMid} 0%, ${palette.silkDeep} 100%)`,
          }}
        >
          <p className="text-[11px] uppercase tracking-[0.3em] text-white/90 mb-2">
            {weddingData.chapter2.badge[lang]}
          </p>
          <h2 className={`text-4xl sm:text-5xl text-white drop-shadow mb-8 ${isHindi ? 'font-hindiDisplay' : 'font-royalSerif'}`}>
            {weddingData.chapter2.titlePrimary[lang]} {weddingData.chapter2.titleSecondary[lang]}
          </h2>

          <motion.button
            type="button"
            onClick={() => setDateRevealed(true)}
            whileHover={dateRevealed ? {} : { scale: 1.02 }}
            whileTap={dateRevealed ? {} : { scale: 0.98 }}
            className="relative max-w-md w-full mx-auto block rounded-3xl border-2 border-white/80 bg-white p-9 sm:p-11 shadow-[0_28px_60px_-18px_rgba(24,10,32,0.35)] overflow-hidden"
          >
            <AnimatePresence>
              {!dateRevealed && (
                <motion.div
                  exit={{ opacity: 0, scale: 1.15 }}
                  transition={{ duration: 0.65 }}
                  className="absolute inset-0 z-10 flex flex-col items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${palette.silkLight}, ${palette.silkMid})`,
                  }}
                >
                  <div
                    className="w-full h-10 shadow-md"
                    style={{
                      background: `linear-gradient(180deg, ${palette.ribbonDark}, ${palette.ribbonLight}, ${palette.ribbonDark})`,
                    }}
                  />
                  <div
                    className="absolute inset-y-0 w-10 shadow-md"
                    style={{
                      background: `linear-gradient(90deg, ${palette.ribbonDark}, ${palette.ribbonLight}, ${palette.ribbonDark})`,
                    }}
                  />
                  <div
                    className="relative z-10 flex items-center gap-2 rounded-full border border-white px-5 py-2 text-xs font-semibold tracking-widest uppercase shadow-xl bg-white/95"
                    style={{ color: palette.ink }}
                  >
                    <Sparkles className="w-3.5 h-3.5" style={{ color: palette.accent }} />
                    {isHindi ? 'रिबन खोलकर तिथि देखें' : 'Tap to unwrap date'}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="text-xs uppercase tracking-[0.28em]" style={{ color: palette.accent }}>
              {weddingData.weddingDate.weekday[lang]}
            </p>
            <p className={`mt-2 text-5xl sm:text-6xl font-bold ${isHindi ? 'font-hindiDisplay' : 'font-royalSerif'}`} style={{ color: palette.ink }}>
              {weddingData.weddingDate.day[lang]}
            </p>
            <p className={`mt-1 text-2xl sm:text-3xl ${isHindi ? 'font-hindiDisplay' : 'font-royalSerif'}`} style={{ color: palette.inkSoft }}>
              {weddingData.weddingDate.month[lang]} · {weddingData.weddingDate.year[lang]}
            </p>
            <p className="mt-3 text-xs font-medium" style={{ color: palette.accent }}>
              {weddingData.weddingDate.venueCity[lang]}
            </p>
          </motion.button>
        </section>

        {/* ================= LAYERED EVENTS ================= */}
        <section className="relative py-20 px-5" style={{ backgroundColor: palette.pageBg }}>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-[11px] uppercase tracking-[0.3em] mb-2" style={{ color: palette.accent }}>
                {weddingData.chapterEvents.badge[lang]}
              </p>
              <h2 className={`text-4xl sm:text-5xl ${isHindi ? 'font-hindiDisplay' : 'font-royalSerif'}`} style={{ color: palette.ink }}>
                {weddingData.chapterEvents.titlePrimary[lang]} {weddingData.chapterEvents.titleSecondary[lang]}
              </h2>
            </div>

            <div className="space-y-5">
              {weddingData.chapterEvents.list.map((ev, i) => (
                <motion.div
                  key={ev.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  className="relative rounded-2xl border bg-white p-5 sm:p-6 shadow-[0_14px_34px_-18px_rgba(32,16,44,0.16)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 overflow-hidden"
                  style={{ borderColor: palette.border }}
                >
                  {/* Side silk accent ribbon */}
                  <div
                    className="absolute inset-y-0 left-0 w-1.5"
                    style={{
                      background: `linear-gradient(180deg, ${palette.silkLight}, ${palette.silkDeep})`,
                    }}
                  />
                  <div className="pl-2">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold mb-1.5" style={{ color: palette.accent }}>
                      <span>{ev.day[lang]} · {ev.date[lang]}</span>
                      <span className="inline-flex items-center gap-1" style={{ color: palette.inkSoft }}>
                        <Clock className="w-3.5 h-3.5" /> {ev.time[lang]}
                      </span>
                    </div>
                    <h3 className={`text-xl sm:text-2xl font-bold ${isHindi ? 'font-hindiDisplay' : 'font-royalSerif'}`} style={{ color: palette.ink }}>
                      {ev.title[lang]}
                    </h3>
                    <p className="text-sm mt-1" style={{ color: palette.inkSoft }}>{ev.venue[lang]} · {ev.address[lang]}</p>
                    <p className="text-xs mt-1" style={{ color: palette.accent }}>{weddingData.chapterEvents.dressCodeLabel[lang]}: {ev.dressCode[lang]}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0 pl-2 sm:pl-0">
                    <a
                      href={ev.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition hover:opacity-80"
                      style={{ borderColor: palette.border, color: palette.ink }}
                    >
                      <MapPin className="w-3.5 h-3.5" /> {weddingData.chapterEvents.mapBtn[lang]}
                    </a>
                    <a
                      href={buildCalendarUrl(ev, lang)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition hover:opacity-80"
                      style={{ borderColor: palette.accentSoft, color: palette.accent }}
                    >
                      <CalendarPlus className="w-3.5 h-3.5" /> {weddingData.chapterEvents.calendarBtn[lang]}
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= RSVP & FOOTER ================= */}
        <section
          className="relative py-20 px-5"
          style={{
            background: `linear-gradient(180deg, ${palette.pageBgAlt} 0%, ${palette.silkMid} 100%)`,
          }}
        >
          <div className="max-w-md mx-auto rounded-3xl border border-white bg-white/95 p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(32,16,44,0.22)]">
            <h2 className={`text-center text-3xl sm:text-4xl mb-1 ${isHindi ? 'font-hindiDisplay' : 'font-royalSerif'}`} style={{ color: palette.ink }}>
              {weddingData.rsvp.titlePrimary[lang]} {weddingData.rsvp.titleSecondary[lang]}
            </h2>
            <p className="text-center text-xs mb-6" style={{ color: palette.inkSoft }}>{weddingData.rsvp.subtitle[lang]}</p>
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
              {isHindi ? 'सिल्क पर्दा पुनः देखें' : 'Replay Silk Curtains'}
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
