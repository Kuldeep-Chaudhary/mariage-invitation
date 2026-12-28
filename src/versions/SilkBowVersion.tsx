import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarPlus, ChevronDown, Clock, MapPin, RotateCcw, Send, Sparkles } from 'lucide-react';
import ganeshaImg from '../assets/ganesha.jpg';
import palaceImg from '../assets/palace.jpg';
import { Language, WeddingEvent, weddingData } from '../data/weddingData';
import { SilkPalette } from '../data/palettes';
import { useAmbientAudio } from '../hooks/useAmbientAudio';
import { useLenisScroll } from '../hooks/useLenisScroll';
import { AudioToggle } from '../components/AudioToggle';
import { BandhejScratchCard } from '../components/BandhejScratchCard';

/**
 * V2: Silk Bow Envelope (Directly inspired by `/assets/1.mov`)
 * Now connected to the live Silk Color Palette picker!
 */

function useCountdown() {
  const calc = () => {
    const diff = Math.max(0, new Date(weddingData.weddingDate.iso).getTime() - Date.now());
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff / 3600000) % 24),
      minutes: Math.floor((diff / 60000) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };
  const [left, setLeft] = useState(calc);
  useEffect(() => {
    const id = window.setInterval(() => setLeft(calc()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return left;
}

function buildCalendarUrl(ev: WeddingEvent, lang: Language): string {
  const title = encodeURIComponent(
    `${weddingData.couple.brideFirst[lang]} & ${weddingData.couple.groomFirst[lang]} — ${ev.title[lang]}`,
  );
  const details = encodeURIComponent(`${ev.subtitle[lang]} (${ev.dressCode[lang]})`);
  const location = encodeURIComponent(`${ev.venue[lang]}, ${ev.address[lang]}`);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${ev.startIso}/${ev.endIso}&details=${details}&location=${location}`;
}

export default function SilkBowVersion({
  lang,
  palette,
}: {
  lang: Language;
  palette: SilkPalette;
}) {
  const isHindi = lang === 'hi';
  const audio = useAmbientAudio();
  const countdown = useCountdown();

  const [opening, setOpening] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [slotDropped, setSlotDropped] = useState(false);
  const [scratchReveal, setScratchReveal] = useState(false);
  const [revealed, setRevealed] = useState({ m: false, d: false, y: false });

  const [rsvpName, setRsvpName] = useState('');
  const [rsvpGuests, setRsvpGuests] = useState('2');
  const [rsvpStatus, setRsvpStatus] = useState<'yes' | 'maybe'>('yes');
  const [rsvpMsg, setRsvpMsg] = useState('');
  const [rsvpSent, setRsvpSent] = useState(false);

  useLenisScroll(isOpen);

  const handleOpenEnvelope = useCallback(() => {
    if (opening || isOpen) return;
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(25);
      } catch {
        // ignore
      }
    }
    setOpening(true);
    void audio.play();
    window.setTimeout(() => setIsOpen(true), 1050);
    window.setTimeout(() => setSlotDropped(true), 1250);
  }, [audio, isOpen, opening]);

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setSlotDropped(false);
    setIsOpen(false);
    setOpening(false);
  }, []);

  const handleRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    const body = [
      `💍 ${weddingData.couple.brideFirst[lang]} & ${weddingData.couple.groomFirst[lang]}`,
      `Name: ${rsvpName.trim()}`,
      `Status: ${
        rsvpStatus === 'yes'
          ? weddingData.rsvp.fields.yesOption[lang]
          : weddingData.rsvp.fields.maybeOption[lang]
      }`,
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

  const allRevealed = revealed.m && revealed.d && revealed.y;

  return (
    <div
      className="relative min-h-screen w-full overflow-x-clip silk-linen-texture transition-colors duration-500"
      style={{
        backgroundColor: palette.silkMid,
        backgroundImage: `radial-gradient(ellipse at 18% 12%, rgba(255,255,255,0.42) 0%, transparent 50%), radial-gradient(ellipse at 85% 88%, ${palette.glow} 0%, transparent 55%), linear-gradient(165deg, ${palette.silkLight} 0%, ${palette.silkMid} 48%, ${palette.silkDeep} 100%)`,
        color: palette.ink,
      }}
    >
      {isOpen && <AudioToggle isPlaying={audio.isPlaying} onToggle={audio.toggle} lang={lang} />}

      {/* ================= ENVELOPE & SILK BOW COVER ================= */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            key="silk-envelope-cover"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
            className="fixed inset-0 z-40 overflow-hidden select-none"
          >
            {/* Base textured silk paper */}
            <div
              className="absolute inset-0 silk-linen-overlay"
              style={{ backgroundColor: palette.silkMid }}
            />

            {/* Left diagonal flap */}
            <motion.div
              animate={opening ? { x: '-58%', opacity: 0.25 } : { x: '0%', opacity: 1 }}
              transition={{ duration: 0.95, delay: 0.2, ease: [0.65, 0, 0.35, 1] }}
              className="absolute inset-0 silk-flap-shadow will-change-transform"
              style={{ clipPath: 'polygon(0 0, 52% 50%, 0 100%)' }}
            >
              <div
                className="w-full h-full silk-linen-overlay"
                style={{
                  background: `linear-gradient(135deg, ${palette.silkMid} 0%, ${palette.silkDeep} 100%)`,
                }}
              />
            </motion.div>

            {/* Right diagonal flap */}
            <motion.div
              animate={opening ? { x: '58%', opacity: 0.25 } : { x: '0%', opacity: 1 }}
              transition={{ duration: 0.95, delay: 0.2, ease: [0.65, 0, 0.35, 1] }}
              className="absolute inset-0 silk-flap-shadow will-change-transform"
              style={{ clipPath: 'polygon(100% 0, 48% 50%, 100% 100%)' }}
            >
              <div
                className="w-full h-full silk-linen-overlay"
                style={{
                  background: `linear-gradient(225deg, ${palette.silkMid} 0%, ${palette.silkDeep} 100%)`,
                }}
              />
            </motion.div>

            {/* Bottom diagonal flap */}
            <motion.div
              animate={opening ? { y: '56%', opacity: 0.2 } : { y: '0%', opacity: 1 }}
              transition={{ duration: 0.95, delay: 0.22, ease: [0.65, 0, 0.35, 1] }}
              className="absolute inset-0 silk-flap-shadow will-change-transform"
              style={{ clipPath: 'polygon(0 100%, 50% 47%, 100% 100%)' }}
            >
              <div
                className="w-full h-full silk-linen-overlay"
                style={{
                  background: `linear-gradient(0deg, ${palette.silkDeep} 0%, ${palette.silkMid} 55%, ${palette.silkLight} 100%)`,
                }}
              />
            </motion.div>

            {/* Top V-flap */}
            <motion.div
              animate={opening ? { y: '-62%', opacity: 0.15 } : { y: '0%', opacity: 1 }}
              transition={{ duration: 0.92, delay: 0.18, ease: [0.65, 0, 0.35, 1] }}
              className="absolute inset-0 drop-shadow-[0_14px_26px_rgba(32,20,48,0.2)] will-change-transform"
              style={{ clipPath: 'polygon(0 0, 100% 0, 50% 53%)' }}
            >
              <div
                className="w-full h-full silk-linen-overlay"
                style={{
                  background: `linear-gradient(180deg, ${palette.pageBg} 0%, ${palette.silkLight} 55%, ${palette.silkMid} 100%)`,
                }}
              />
            </motion.div>

            {/* Crisp diagonal seam highlights */}
            <motion.svg
              animate={opening ? { opacity: 0 } : { opacity: 0.52 }}
              transition={{ duration: 0.3 }}
              className="pointer-events-none absolute inset-0 w-full h-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line x1="0" y1="0" x2="50" y2="52" stroke="#ffffff" strokeWidth="0.35" />
              <line x1="100" y1="0" x2="50" y2="52" stroke="#ffffff" strokeWidth="0.35" />
              <line x1="0" y1="100" x2="50" y2="48" stroke={palette.silkDark} strokeWidth="0.2" opacity="0.28" />
              <line x1="100" y1="100" x2="50" y2="48" stroke={palette.silkDark} strokeWidth="0.2" opacity="0.28" />
            </motion.svg>

            {/* Top names whisper */}
            <motion.div
              animate={opening ? { opacity: 0, y: -18 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.38 }}
              className="pointer-events-none absolute top-14 sm:top-16 inset-x-0 text-center px-6"
            >
              <p
                className="font-englishBody uppercase text-[10px] sm:text-xs tracking-[0.34em]"
                style={{ color: palette.inkSoft }}
              >
                {weddingData.weddingDate.displayFull[lang]}
              </p>
              <p
                className={`mt-2 text-3xl sm:text-4xl ${
                  isHindi ? 'font-hindiDisplay' : 'font-englishScript text-5xl sm:text-6xl'
                }`}
                style={{ color: palette.ink }}
              >
                {weddingData.couple.brideFirst[lang]} &amp; {weddingData.couple.groomFirst[lang]}
              </p>
            </motion.div>

            {/* Center 3D Satin Ribbon Bow */}
            <div className="relative z-20 flex flex-col items-center justify-center w-full h-full pointer-events-none">
              <motion.button
                type="button"
                onClick={handleOpenEnvelope}
                whileHover={opening ? {} : { scale: 1.06 }}
                whileTap={opening ? {} : { scale: 0.94 }}
                aria-label="Untie ribbon bow to open invitation"
                className="pointer-events-auto relative flex items-center justify-center w-48 h-36 focus:outline-none rounded-full"
              >
                {!opening && (
                  <span className="pointer-events-none absolute w-24 h-24 rounded-full bg-white/45 blur-xl animate-ping-slow" />
                )}

                {/* Left tail */}
                <motion.div
                  animate={opening ? { x: -75, y: 95, rotate: -38, opacity: 0 } : { rotate: 22 }}
                  transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
                  className="absolute top-[52%] left-[38%] w-7 h-24 origin-top rounded-b-sm shadow-[0_6px_16px_rgba(32,20,48,0.2)]"
                  style={{
                    background: `linear-gradient(90deg, ${palette.ribbonDark} 0%, ${palette.ribbonLight} 40%, ${palette.ribbonMid} 68%, ${palette.ribbonDark} 100%)`,
                    clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 84%, 0 100%)',
                  }}
                />
                {/* Right tail */}
                <motion.div
                  animate={opening ? { x: 75, y: 95, rotate: 38, opacity: 0 } : { rotate: -22 }}
                  transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
                  className="absolute top-[52%] right-[38%] w-7 h-24 origin-top rounded-b-sm shadow-[0_6px_16px_rgba(32,20,48,0.2)]"
                  style={{
                    background: `linear-gradient(90deg, ${palette.ribbonDark} 0%, ${palette.ribbonMid} 32%, ${palette.ribbonLight} 62%, ${palette.ribbonDark} 100%)`,
                    clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 84%, 0 100%)',
                  }}
                />
                {/* Left loop with realistic folded satin crease */}
                <motion.div
                  animate={opening ? { x: -95, y: -12, scaleX: 1.35, opacity: 0 } : { x: 0, rotate: -9 }}
                  transition={{ duration: 0.55, ease: 'easeInOut' }}
                  className="absolute right-[49%] top-[23%] w-20 h-14 overflow-hidden rounded-l-[40px] rounded-r-[12px] shadow-[0_12px_24px_rgba(32,20,48,0.22),inset_0_4px_10px_rgba(255,255,255,0.92),inset_0_-5px_12px_rgba(160,136,132,0.38)]"
                  style={{
                    background: `linear-gradient(172deg, #ffffff 0%, ${palette.ribbonLight} 34%, ${palette.ribbonDark} 62%, ${palette.ribbonMid} 88%, #ffffff 100%)`,
                  }}
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-14 h-3.5 rounded-full bg-gradient-to-l from-[#7d6460]/30 to-transparent blur-[2px]" />
                  <div className="absolute left-3 top-2.5 w-10 h-2 rounded-full bg-white/75 blur-[1px]" />
                </motion.div>
                {/* Right loop with realistic folded satin crease */}
                <motion.div
                  animate={opening ? { x: 95, y: -12, scaleX: 1.35, opacity: 0 } : { x: 0, rotate: 9 }}
                  transition={{ duration: 0.55, ease: 'easeInOut' }}
                  className="absolute left-[49%] top-[23%] w-20 h-14 overflow-hidden rounded-r-[40px] rounded-l-[12px] shadow-[0_12px_24px_rgba(32,20,48,0.22),inset_0_4px_10px_rgba(255,255,255,0.92),inset_0_-5px_12px_rgba(160,136,132,0.38)]"
                  style={{
                    background: `linear-gradient(188deg, #ffffff 0%, ${palette.ribbonLight} 34%, ${palette.ribbonDark} 62%, ${palette.ribbonMid} 88%, #ffffff 100%)`,
                  }}
                >
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-14 h-3.5 rounded-full bg-gradient-to-r from-[#7d6460]/30 to-transparent blur-[2px]" />
                  <div className="absolute right-3 top-2.5 w-10 h-2 rounded-full bg-white/75 blur-[1px]" />
                </motion.div>
                {/* Center knot */}
                <motion.div
                  animate={opening ? { scale: 0.4, opacity: 0 } : { scale: [1, 1.05, 1] }}
                  transition={opening ? { duration: 0.3 } : { duration: 2.8, repeat: Infinity }}
                  className="relative z-10 w-10 h-9 rounded-[14px] shadow-[0_6px_16px_rgba(32,20,48,0.25),inset_0_3px_5px_rgba(255,255,255,0.95)] flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, #ffffff 0%, ${palette.ribbonMid} 55%, ${palette.ribbonDark} 100%)`,
                  }}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shadow-inner"
                    style={{
                      background: `linear-gradient(135deg, ${palette.accentSoft}, ${palette.accent})`,
                    }}
                  />
                </motion.div>
              </motion.button>
            </div>

            {/* Bottom tap whisper */}
            <motion.div
              animate={opening ? { opacity: 0, y: 18 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="pointer-events-none absolute bottom-16 inset-x-0 text-center px-6"
            >
              <span
                className={`inline-block text-xs sm:text-sm tracking-[0.22em] ${
                  isHindi ? 'font-hindiBody tracking-wider text-sm' : 'font-englishBody uppercase text-[11px]'
                }`}
                style={{ color: palette.ink }}
              >
                {isHindi ? 'रिबन बो छूकर खोलें' : 'Tap the bow to open'}
              </span>
            </motion.div>

            {/* Dreamy luminous veil fade */}
            <motion.div
              animate={opening ? { opacity: [0, 0, 0.92] } : { opacity: 0 }}
              transition={{ duration: 1.0, times: [0, 0.55, 1] }}
              className="pointer-events-none absolute inset-0"
              style={{ backgroundColor: palette.pageBg }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= HERO: GOLDEN SLOT POLAROID DROP ================= */}
      <main className="relative z-10 w-full">
        <section className="relative min-h-screen flex flex-col items-center justify-center px-5 pt-20 pb-16 text-center overflow-hidden">
          <div className="pointer-events-none absolute -top-20 -left-24 w-80 h-80 rounded-full bg-white/35 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 -right-24 w-96 h-96 rounded-full bg-white/25 blur-3xl" />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={slotDropped ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.6 }}
            className={`text-[11px] sm:text-xs uppercase tracking-[0.34em] mb-3 ${
              isHindi ? 'font-hindiBody normal-case tracking-widest text-sm' : 'font-englishBody'
            }`}
            style={{ color: palette.ink }}
          >
            {isHindi ? '॥ श्री गणेशाय नमः · जय महाश्रमण ॥' : 'With Divine Blessings'}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={slotDropped ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.75 }}
            className={`text-white drop-shadow-[0_3px_18px_rgba(36,24,52,0.25)] leading-tight mb-7 sm:mb-9 ${
              isHindi ? 'font-hindiDisplay text-5xl sm:text-7xl' : 'font-englishScript text-6xl sm:text-8xl'
            }`}
          >
            {weddingData.couple.brideFirst[lang]}{' '}
            <span style={{ color: palette.accentSoft }} className="font-normal text-4xl sm:text-6xl">
              &amp;
            </span>{' '}
            {weddingData.couple.groomFirst[lang]}
          </motion.h1>

          {/* Golden Horizontal Slot Rod */}
          <div className="relative flex flex-col items-center w-full max-w-[340px] sm:max-w-[390px]">
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={slotDropped ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 w-full h-[10px] sm:h-[12px] rounded-full shadow-[0_8px_22px_rgba(74,56,20,0.26)]"
              style={{
                background: `linear-gradient(180deg, #fae8bd 0%, ${palette.accent} 48%, #7d5c1e 88%, ${palette.accentSoft} 100%)`,
              }}
            >
              <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 h-[2px] rounded-full bg-[#3a280a]/75" />
            </motion.div>

            <div className="relative w-full pt-1 pb-6 overflow-hidden flex justify-center -mt-[3px]">
              <motion.div
                initial={{ y: '-108%', rotate: -1 }}
                animate={
                  slotDropped
                    ? { y: '0%', rotate: [0, -2.2, 1.2, 0] }
                    : { y: '-108%', rotate: -1 }
                }
                transition={{
                  y: { duration: 1.25, delay: 0.28, ease: [0.22, 1, 0.36, 1] },
                  rotate: { duration: 1.6, delay: 0.35, ease: 'easeInOut' },
                }}
                className="relative w-[226px] sm:w-[258px] bg-[#fffdfa] p-3 pb-10 sm:p-3.5 sm:pb-12 shadow-[0_22px_44px_-12px_rgba(28,20,44,0.34)] border border-[#e8e3db] will-change-transform"
              >
                <div
                  className="absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-3"
                  style={{
                    background: `linear-gradient(180deg, ${palette.ribbonDark}, ${palette.ribbonLight})`,
                  }}
                />
                <div className="aspect-square w-full overflow-hidden bg-[#1e293b]">
                  <img
                    src={palaceImg}
                    alt="Fine art monochrome palace wedding venue"
                    className="w-full h-full object-cover grayscale contrast-[1.08] brightness-[1.04]"
                  />
                </div>
                <div className="mt-4 text-center">
                  <p
                    className="font-englishScript text-2xl sm:text-[1.7rem] leading-none"
                    style={{ color: palette.ink }}
                  >
                    {weddingData.couple.brideFirst.en} &amp; {weddingData.couple.groomFirst.en}
                  </p>
                  <p
                    className="mt-1.5 font-englishBody text-[9px] uppercase tracking-[0.26em]"
                    style={{ color: palette.inkSoft }}
                  >
                    {weddingData.weddingDate.month.en} · {weddingData.weddingDate.day.en} ·{' '}
                    {weddingData.weddingDate.year.en}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Inline countdown */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={slotDropped ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.7, delay: 1.1 }}
            className="mt-2 flex items-center justify-center gap-4 sm:gap-7"
          >
            {[
              { v: countdown.days, l: weddingData.countdown.units.days[lang] },
              { v: countdown.hours, l: weddingData.countdown.units.hours[lang] },
              { v: countdown.minutes, l: weddingData.countdown.units.minutes[lang] },
              { v: countdown.seconds, l: weddingData.countdown.units.seconds[lang] },
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <span className="font-englishDisplay text-3xl sm:text-4xl font-semibold text-white drop-shadow tabular-nums leading-none">
                  {String(item.v).padStart(2, '0')}
                </span>
                <span
                  className={`mt-1 text-[9px] sm:text-[10px] tracking-[0.2em] uppercase ${
                    isHindi ? 'font-hindiBody normal-case tracking-normal text-xs' : 'font-englishBody'
                  }`}
                  style={{ color: palette.ink }}
                >
                  {item.l}
                </span>
              </div>
            ))}
          </motion.div>

          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            className="mt-10 flex flex-col items-center opacity-75"
            style={{ color: palette.ink }}
          >
            <span className="text-[10px] tracking-[0.24em] uppercase">
              {weddingData.invocation.scrollHint[lang]}
            </span>
            <ChevronDown className="w-4 h-4 mt-1" />
          </motion.div>
        </section>

        {/* ================= INVOCATION & COUPLE CARDS ================= */}
        <section
          className="relative py-20 px-5 border-t border-white/70"
          style={{ backgroundColor: palette.pageBg }}
        >
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="max-w-xl mx-auto text-center"
          >
            <div
              className="mx-auto mb-6 w-24 h-24 rounded-full overflow-hidden border-2 shadow-lg"
              style={{ borderColor: palette.accent }}
            >
              <img src={ganeshaImg} alt="Lord Ganesha" className="w-full h-full object-cover" />
            </div>
            <p className="text-sm font-semibold mb-2" style={{ color: palette.accent }}>
              {weddingData.invocation.ganeshHeading[lang]}
            </p>
            {weddingData.invocation.ganeshVerse[lang].map((line, i) => (
              <p
                key={i}
                className={`text-sm sm:text-base leading-relaxed ${
                  isHindi ? 'font-hindiBody' : 'font-englishDisplay text-xl italic'
                }`}
                style={{ color: palette.ink }}
              >
                {line}
              </p>
            ))}
            <div className="h-[1px] w-16 mx-auto my-6 opacity-60" style={{ backgroundColor: palette.accent }} />
            <p className="text-sm font-semibold mb-1.5" style={{ color: palette.accent }}>
              {weddingData.invocation.jainHeading[lang]}
            </p>
            {weddingData.invocation.jainVerse[lang].map((line, i) => (
              <p
                key={i}
                className={`text-sm sm:text-base leading-relaxed ${
                  isHindi ? 'font-hindiBody' : 'font-englishDisplay text-lg italic'
                }`}
                style={{ color: palette.inkSoft }}
              >
                {line}
              </p>
            ))}
          </motion.div>

          <div className="max-w-4xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {[weddingData.chapter1.bride, weddingData.chapter1.groom].map((person, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: idx * 0.12 }}
                className="relative rounded-3xl border shadow-[0_22px_50px_-24px_rgba(36,24,52,0.18)] px-7 py-10 text-center overflow-hidden"
                style={{ backgroundColor: palette.cardBg, borderColor: palette.border }}
              >
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-2.5"
                  style={{
                    background: `linear-gradient(90deg, ${palette.ribbonDark}, ${palette.ribbonLight}, ${palette.ribbonDark})`,
                  }}
                />
                <span className="text-xs tracking-[0.2em] uppercase" style={{ color: palette.accent }}>
                  {person.prefix[lang]}
                </span>
                <h3
                  className={`mt-1 mb-5 text-4xl sm:text-5xl ${
                    isHindi ? 'font-hindiDisplay' : 'font-englishScript text-5xl sm:text-6xl'
                  }`}
                  style={{ color: palette.ink }}
                >
                  {person.fullName[lang]}
                </h3>
                <div className="space-y-4 text-sm" style={{ color: palette.inkSoft }}>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] mb-1" style={{ color: palette.accent }}>
                      {person.grandparentLabel[lang]}
                    </p>
                    {person.grandparents.map((g, i) => (
                      <p key={i} className={isHindi ? 'font-hindiBody' : 'font-englishDisplay text-lg'}>{g[lang]}</p>
                    ))}
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] mb-1" style={{ color: palette.accent }}>
                      {person.parentLabel[lang]}
                    </p>
                    {person.parents.map((p, i) => (
                      <p key={i} className={isHindi ? 'font-hindiBody' : 'font-englishDisplay text-lg'}>{p[lang]}</p>
                    ))}
                  </div>
                  <p className="pt-1 font-semibold" style={{ color: palette.ink }}>{person.city[lang]}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================= SCRATCH SAVE THE DATE ================= */}
        <section
          className="relative py-20 px-5 text-center"
          style={{
            background: `linear-gradient(180deg, ${palette.pageBgAlt} 0%, ${palette.pageBg} 100%)`,
          }}
        >
          <p className="text-[11px] uppercase tracking-[0.28em] mb-2" style={{ color: palette.accent }}>
            {weddingData.chapter2.badge[lang]}
          </p>
          <h2
            className={`text-4xl sm:text-5xl mb-2 ${isHindi ? 'font-hindiDisplay' : 'font-englishScript text-6xl'}`}
            style={{ color: palette.ink }}
          >
            {weddingData.chapter2.titlePrimary[lang]} {weddingData.chapter2.titleSecondary[lang]}
          </h2>
          <p className="text-sm sm:text-base italic mb-10" style={{ color: palette.inkSoft }}>
            {weddingData.chapter2.subtitle[lang]}
          </p>

          <div className="max-w-2xl mx-auto grid grid-cols-3 gap-3 sm:gap-6 justify-items-center">
            <BandhejScratchCard
              revealedValue={weddingData.weddingDate.month[lang]}
              bottomLabel={weddingData.chapter2.monthLabel[lang]}
              scratchLabel={weddingData.chapter2.scratchLabel[lang]}
              isHindi={isHindi}
              forceReveal={scratchReveal}
              onRevealed={() => setRevealed((p) => ({ ...p, m: true }))}
            />
            <BandhejScratchCard
              revealedValue={weddingData.weddingDate.day[lang]}
              bottomLabel={weddingData.chapter2.dayLabel[lang]}
              scratchLabel={weddingData.chapter2.scratchLabel[lang]}
              isHindi={isHindi}
              forceReveal={scratchReveal}
              onRevealed={() => setRevealed((p) => ({ ...p, d: true }))}
            />
            <BandhejScratchCard
              revealedValue={weddingData.weddingDate.year[lang]}
              bottomLabel={weddingData.chapter2.yearLabel[lang]}
              scratchLabel={weddingData.chapter2.scratchLabel[lang]}
              isHindi={isHindi}
              forceReveal={scratchReveal}
              onRevealed={() => setRevealed((p) => ({ ...p, y: true }))}
            />
          </div>

          <div className="mt-7">
            {allRevealed ? (
              <span
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 border text-xs sm:text-sm font-semibold shadow-sm"
                style={{ borderColor: palette.accent, color: palette.ink }}
              >
                <Sparkles className="w-4 h-4" style={{ color: palette.accent }} />
                {weddingData.chapter2.revealedBanner[lang]}
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setScratchReveal(true)}
                className="text-xs font-semibold underline underline-offset-4 opacity-80 hover:opacity-100"
                style={{ color: palette.ink }}
              >
                {weddingData.chapter2.revealAllBtn[lang]}
              </button>
            )}
          </div>
        </section>

        {/* ================= EVENTS ================= */}
        <section className="relative py-20 px-5" style={{ backgroundColor: palette.pageBg }}>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-[11px] uppercase tracking-[0.28em] mb-2" style={{ color: palette.accent }}>
                {weddingData.chapterEvents.badge[lang]}
              </p>
              <h2
                className={`text-4xl sm:text-5xl ${isHindi ? 'font-hindiDisplay' : 'font-englishScript text-6xl'}`}
                style={{ color: palette.ink }}
              >
                {weddingData.chapterEvents.titlePrimary[lang]} {weddingData.chapterEvents.titleSecondary[lang]}
              </h2>
            </div>

            <div className="space-y-4">
              {weddingData.chapterEvents.list.map((ev, i) => (
                <motion.div
                  key={ev.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  className="rounded-2xl border p-5 sm:p-6 shadow-[0_14px_34px_-18px_rgba(36,24,52,0.16)] flex flex-col sm:flex-row sm:items-center gap-4 justify-between"
                  style={{ backgroundColor: palette.cardBg, borderColor: palette.border }}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold mb-1.5" style={{ color: palette.accent }}>
                      <span>{ev.day[lang]} · {ev.date[lang]}</span>
                      <span className="inline-flex items-center gap-1" style={{ color: palette.inkSoft }}>
                        <Clock className="w-3.5 h-3.5" /> {ev.time[lang]}
                      </span>
                    </div>
                    <h3
                      className={`text-xl sm:text-2xl font-bold ${isHindi ? 'font-hindiDisplay' : 'font-englishDisplay'}`}
                      style={{ color: palette.ink }}
                    >
                      {ev.title[lang]}
                    </h3>
                    <p className="text-sm mt-1" style={{ color: palette.inkSoft }}>{ev.venue[lang]} · {ev.address[lang]}</p>
                    <p className="text-xs mt-1" style={{ color: palette.accent }}>{weddingData.chapterEvents.dressCodeLabel[lang]}: {ev.dressCode[lang]}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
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
          <div className="max-w-md mx-auto rounded-3xl bg-white/95 border border-white p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(36,24,52,0.22)]">
            <h2
              className={`text-center text-3xl sm:text-4xl mb-1 ${isHindi ? 'font-hindiDisplay' : 'font-englishScript text-5xl'}`}
              style={{ color: palette.ink }}
            >
              {weddingData.rsvp.titlePrimary[lang]} {weddingData.rsvp.titleSecondary[lang]}
            </h2>
            <p className="text-center text-xs mb-6" style={{ color: palette.inkSoft }}>
              {weddingData.rsvp.subtitle[lang]}
            </p>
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
              {rsvpSent && (
                <p className="text-center text-xs text-emerald-700 font-medium pt-1">
                  {weddingData.rsvp.fields.successMsg[lang]}
                </p>
              )}
            </form>
          </div>

          <div className="text-center mt-12 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/80 backdrop-blur-sm px-5 py-2 text-xs font-semibold hover:bg-white transition shadow-sm"
              style={{ color: palette.ink }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {isHindi ? 'लिफाफा पुनः खोलें' : 'Replay Envelope & Bow'}
            </button>
            <p className="text-xs font-medium opacity-80" style={{ color: palette.ink }}>
              {weddingData.couple.hashtag}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
