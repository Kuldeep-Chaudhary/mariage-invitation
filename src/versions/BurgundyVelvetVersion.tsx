import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  CalendarPlus,
  ChevronDown,
  Clock,
  Gift,
  HelpCircle,
  Hotel,
  MapPin,
  RotateCcw,
} from 'lucide-react';
import heroCourtyardImg from '../assets/hero_courtyard.jpg';
import welcomeGoldFrameImg from '../assets/welcome_gold_frame.jpg';
import countdownVelvetWaveImg from '../assets/countdown_velvet_wave.jpg';
import ivoryRibbonWaveImg from '../assets/ivory_ribbon_wave.jpg';
import velvetFloralImg from '../assets/velvet_floral.jpg';
import palaceImg from '../assets/palace.jpg';
import ganeshaImg from '../assets/ganesha.jpg';
import { WeddingEvent, weddingData } from '../data/weddingData';
import { useAmbientAudio } from '../hooks/useAmbientAudio';
import { useLenisScroll } from '../hooks/useLenisScroll';
import { AudioToggle } from '../components/AudioToggle';
import { PetalCanvas } from '../components/PetalCanvas';
import { VelvetFourWayCover } from '../components/burgundy/VelvetFourWayCover';
import { RsvpEnvelopeModal } from '../components/burgundy/RsvpEnvelopeModal';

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

function buildCalendarUrl(ev: WeddingEvent): string {
  const title = encodeURIComponent(
    `${weddingData.couple.brideFirst.en} & ${weddingData.couple.groomFirst.en} — ${ev.title.en}`,
  );
  const details = encodeURIComponent(`${ev.subtitle.en} (${ev.dressCode.en})`);
  const location = encodeURIComponent(`${ev.venue.en}, ${ev.address.en}`);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${ev.startIso}/${ev.endIso}&details=${details}&location=${location}`;
}

export default function BurgundyVelvetVersion() {
  const [isOpen, setIsOpen] = useState(false);
  const [revealStarted, setRevealStarted] = useState(false);
  const [activeSwatch, setActiveSwatch] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const audio = useAmbientAudio();
  const countdown = useCountdown();
  const heroRef = useRef<HTMLDivElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);

  useLenisScroll(isOpen);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroBgY = useTransform(heroScroll, [0, 1], ['0%', '14%']);
  const heroTitleY = useTransform(heroScroll, [0, 1], ['0%', '28%']);
  const heroTitleOpacity = useTransform(heroScroll, [0, 0.72], [1, 0]);

  const { scrollYProgress: portraitScroll } = useScroll({
    target: portraitRef,
    offset: ['start end', 'end start'],
  });
  const portraitY = useTransform(portraitScroll, [0, 1], [-16, 16]);

  const handleStartOpen = useCallback(() => {
    setRevealStarted(true);
    void audio.play();
  }, [audio]);

  const handleOpenComplete = useCallback(() => {
    setIsOpen(true);
  }, []);

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIsOpen(false);
    setRevealStarted(false);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#360613] text-[#3a121f]">
      {/* Discreet floating audio equalizer toggle */}
      {isOpen && (
        <AudioToggle isPlaying={audio.isPlaying} onToggle={audio.toggle} lang="en" tone="burgundy" />
      )}

      {/* Luminous floating ivory silk petals across open invite (exact match to 2.mov!) */}
      {revealStarted && <PetalCanvas mode="ivory" />}

      {/* ================= 1. 4-WAY BURGUNDY VELVET COVER ================= */}
      <VelvetFourWayCover
        isOpen={isOpen}
        onStartOpen={handleStartOpen}
        onOpenComplete={handleOpenComplete}
      />

      <main className="relative z-10 w-full">
        {/* ================= 2. HERO: COURTYARD & VELVET DRAPES ================= */}
        <section
          ref={heroRef}
          className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden bg-[#f4ece0]"
        >
          <motion.div
            style={{ y: heroBgY }}
            initial={{ scale: 1.12 }}
            animate={revealStarted ? { scale: 1.0 } : { scale: 1.12 }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 will-change-transform"
          >
            <img
              src={heroCourtyardImg}
              alt="Royal ivory marble courtyard framed by burgundy velvet drapes and roses"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(255,250,240,0.44)_0%,transparent_58%)]" />
          </motion.div>

          <motion.div
            style={{ y: heroTitleY, opacity: heroTitleOpacity }}
            className="relative z-10 flex flex-col items-center text-center px-6 -mt-10 sm:-mt-14"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={revealStarted ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.9, delay: 0.65 }}
              className="flex flex-col items-center"
            >
              <p className="font-englishBody uppercase text-[9px] sm:text-[10px] tracking-[0.42em] text-[#6d3845] mb-3 font-medium">
                Together With Their Families
              </p>

              <h1 className="font-coutureSerif text-[3.1rem] sm:text-7xl md:text-[5.5rem] leading-[0.98] tracking-[0.06em] text-[#4c1122] drop-shadow-[0_2px_16px_rgba(255,250,242,0.92)]">
                {weddingData.couple.brideFirst.en.toUpperCase()}
                <span className="block font-coutureScript text-4xl sm:text-5xl md:text-6xl text-[#b68d46] my-1 normal-case tracking-normal">
                  &amp;
                </span>
                {weddingData.couple.groomFirst.en.toUpperCase()}
              </h1>

              <div className="w-20 h-[1px] bg-[#c8a15a] my-5 opacity-80" />

              <p className="font-englishBody uppercase text-[10px] sm:text-xs tracking-[0.34em] text-[#5c2635] font-medium">
                {weddingData.editorial.heroSubtitle}
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={revealStarted ? { opacity: 1, y: [0, 7, 0] } : { opacity: 0 }}
            transition={{ opacity: { delay: 1.4, duration: 0.8 }, y: { duration: 2.2, repeat: Infinity } }}
            className="absolute bottom-7 inset-x-0 flex flex-col items-center text-[#5c1428]/85 z-10"
          >
            <span className="font-englishBody uppercase text-[9px] tracking-[0.32em] font-semibold bg-white/60 backdrop-blur-sm px-3.5 py-1 rounded-full border border-[#d4aa58]/35">
              Scroll to Begin
            </span>
            <ChevronDown className="w-4 h-4 mt-1" />
          </motion.div>
        </section>

        {/* ================= 3. WELCOME: ORNATE GOLD-PLATED BAROQUE FRAME ON RED VELVET ================= */}
        <section className="relative overflow-hidden bg-[#3d0615] flex justify-center">
          {/* Desktop atmospheric blurred velvet wings so 9:16 gold frame stays 100% uncropped! */}
          <img
            src={velvetFloralImg}
            alt=""
            aria-hidden="true"
            className="hidden md:block absolute inset-0 w-full h-full object-cover opacity-55"
          />

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[540px] md:my-10 md:rounded-2xl md:overflow-hidden md:shadow-[0_32px_80px_rgba(0,0,0,0.65)]"
          >
            {/* Full bespoke crimson velvet + ornate carved gold frame + corner rose bouquets */}
            <img
              src={welcomeGoldFrameImg}
              alt="Ornate gold baroque wedding welcome frame on crimson velvet with roses"
              className="block w-full h-auto"
            />

            {/* Typography positioned precisely inside the blank ivory parchment center */}
            <div className="absolute top-[28.5%] bottom-[22%] left-[21%] right-[21%] flex flex-col items-center justify-center text-center px-2">
              <h2 className="font-coutureScript text-[2.2rem] sm:text-5xl text-[#4a1021] leading-none mb-2 sm:mb-3">
                {weddingData.editorial.welcomeScript}
              </h2>

              <p className="font-englishDisplay text-[11px] sm:text-[15px] text-[#4c2430] leading-[1.45] sm:leading-[1.58] mb-2 sm:mb-3">
                {weddingData.editorial.welcomeLead}
              </p>

              <p className="font-englishDisplay italic text-[10px] sm:text-[13px] text-[#66414c] leading-[1.42] mb-2.5 sm:mb-4">
                {weddingData.editorial.welcomeBody}
              </p>

              <p className="font-coutureScript text-[1.9rem] sm:text-4xl text-[#5c1428] leading-none mb-1.5 sm:mb-2">
                Join us
              </p>

              <p className="font-royalSerif text-[9px] sm:text-xs tracking-[0.2em] uppercase text-[#4a0d1f] font-semibold">
                {weddingData.weddingDate.month.en} {weddingData.weddingDate.day.en},{' '}
                {weddingData.weddingDate.year.en}
              </p>

              <div className="w-10 sm:w-14 h-[1px] bg-[#c8a15a]/75 my-1.5 sm:my-2" />

              <p className="font-englishBody uppercase text-[7.5px] sm:text-[9px] tracking-[0.22em] text-[#7a4b56]">
                Celebrations Begin
              </p>
              <p className="font-royalSerif text-[11px] sm:text-base text-[#4a0d1f] tracking-wider font-semibold mt-0.5">
                9:15 AM
              </p>
            </div>
          </motion.div>
        </section>

        {/* ================= 4. FAMILY BLESSINGS (CREAM SATIN RIBBON WAVES + ROSES) ================= */}
        <section className="relative overflow-hidden py-24 sm:py-28 px-5 bg-[#faf4ea]">
          {/* Bespoke pearl-ivory silk with sweeping cream ribbons & corner rose bouquets */}
          <img
            src={ivoryRibbonWaveImg}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#fffaf2]/20" />

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85 }}
            className="relative z-10 max-w-2xl mx-auto text-center rounded-2xl border border-[#d4aa58]/55 bg-[#fffdf8]/82 backdrop-blur-[2px] px-6 sm:px-10 py-12 shadow-[0_24px_60px_-24px_rgba(74,13,31,0.18)]"
          >
            <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#d4aa58]/30" />

            <img
              src={ganeshaImg}
              alt="Auspicious Ganesha emblem"
              className="w-16 h-16 rounded-full object-cover mx-auto mb-4 border-2 border-[#c8a15a] shadow-md"
            />
            <p className="font-englishBody uppercase text-[9px] tracking-[0.34em] text-[#a37d39] font-semibold mb-1">
              With Divine Blessings
            </p>
            <h2 className="font-coutureScript text-4xl sm:text-5xl text-[#5c1428] mb-8">
              Our Families
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#d4aa58]/40">
              {[weddingData.chapter1.bride, weddingData.chapter1.groom].map((person, i) => (
                <div key={i} className="space-y-1.5">
                  <p className="font-englishBody uppercase text-[9px] tracking-[0.28em] text-[#a37d39] font-semibold">
                    {person.prefix.en}
                  </p>
                  <h3 className="font-royalSerif text-xl sm:text-2xl text-[#4a0d1f] tracking-wide">
                    {person.fullName.en}
                  </h3>
                  <p className="font-englishBody uppercase text-[9px] tracking-[0.2em] text-[#8d6770] pt-2">
                    {person.grandparentLabel.en}
                  </p>
                  {person.grandparents.map((g, idx) => (
                    <p key={idx} className="font-englishDisplay text-sm sm:text-base text-[#4f2c36]">
                      {g.en}
                    </p>
                  ))}
                  <p className="font-englishBody uppercase text-[9px] tracking-[0.2em] text-[#8d6770] pt-2">
                    {person.parentLabel.en}
                  </p>
                  {person.parents.map((p, idx) => (
                    <p key={idx} className="font-englishDisplay text-sm sm:text-base text-[#4f2c36] font-medium">
                      {p.en}
                    </p>
                  ))}
                  <p className="font-englishBody text-[10px] uppercase tracking-[0.24em] text-[#a37d39] pt-2 font-semibold">
                    {person.city.en}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ================= 5. COUPLE PORTRAIT (RED VELVET & ROSES) ================= */}
        <section
          ref={portraitRef}
          className="relative overflow-hidden py-24 sm:py-28 px-5 text-center bg-[#320612]"
        >
          <img
            src={velvetFloralImg}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#2b0611]/25" />

          <motion.div
            style={{ y: portraitY }}
            className="relative z-10 max-w-sm mx-auto will-change-transform"
          >
            <div className="p-2.5 rounded-t-[220px] rounded-b-2xl border-2 border-[#e8c882]/80 bg-gradient-to-b from-[#e8c882]/30 via-transparent to-[#e8c882]/20 shadow-[0_32px_70px_rgba(0,0,0,0.68)]">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-[208px] rounded-b-xl bg-[#22060e]">
                <img
                  src={palaceImg}
                  alt="Mansi and Sourabh portrait placeholder"
                  className="w-full h-full object-cover grayscale-[30%] contrast-[1.06] brightness-[0.96]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2a0611]/88 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-5 px-4 text-center">
                  <p className="font-coutureScript text-3xl text-[#fff5e2]">
                    {weddingData.couple.brideFirst.en} &amp; {weddingData.couple.groomFirst.en}
                  </p>
                  <p className="font-englishBody uppercase text-[9px] tracking-[0.3em] text-[#e8c882] mt-1">
                    {weddingData.editorial.portraitCaption}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ================= 6. COUNTDOWN + CREAM SATIN SWAG & CHANDELIER TRANSITION ================= */}
        <section className="relative overflow-hidden bg-[#efe8dd] flex justify-center">
          {/* Side velvet-to-ivory wings on wide desktop */}
          <div
            className="hidden md:block absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #3b0614 0%, #3b0614 58%, #efe8dd 60%, #efe8dd 100%)',
            }}
          />

          <div className="relative z-10 w-full max-w-[600px]">
            {/* Bottom soft mask fades seamlessly into #efe8dd Venue silk — ZERO horizontal seam! */}
            <img
              src={countdownVelvetWaveImg}
              alt="Burgundy velvet wave transitioning through a cream satin curtain swag and chandelier"
              className="block w-full h-auto"
              style={{
                maskImage: 'linear-gradient(180deg, black 0%, black 80%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(180deg, black 0%, black 80%, transparent 100%)',
              }}
            />

            {/* Countdown overlay positioned cleanly in the dark open crimson velvet band */}
            <div className="absolute inset-x-0 top-[26%] sm:top-[28%] px-4 text-center text-[#fff8eb]">
              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.75 }}
                className="font-coutureScript text-4xl sm:text-5xl text-[#fff3dd] drop-shadow-[0_2px_14px_rgba(0,0,0,0.65)] mb-2"
              >
                {weddingData.editorial.countdownHeading}
              </motion.h2>

              <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#f0d8a5] to-transparent mx-auto mb-5 opacity-80" />

              <div className="flex items-center justify-center gap-2 sm:gap-5">
                {[
                  { val: countdown.days, label: 'Days' },
                  { val: countdown.hours, label: 'Hours' },
                  { val: countdown.minutes, label: 'Minutes' },
                  { val: countdown.seconds, label: 'Seconds' },
                ].map((u, idx) => (
                  <div key={u.label} className="flex items-center gap-2 sm:gap-5">
                    <div className="flex flex-col items-center">
                      <span className="font-coutureSerif text-3xl sm:text-5xl tracking-wider text-white tabular-nums leading-none drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
                        {String(u.val).padStart(2, '0')}
                      </span>
                      <span className="mt-1.5 font-englishBody uppercase text-[8px] sm:text-[9px] tracking-[0.22em] text-[#f4dfb1]">
                        {u.label}
                      </span>
                    </div>
                    {idx < 3 && (
                      <span className="font-englishDisplay text-xl sm:text-3xl text-[#f4dfb1]/80 -mt-4">
                        :
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= 7 & 8. SEAMLESS VENUE + DETAILS ON UNIFIED CREAM SILK ================= */}
        <div
          className="relative overflow-hidden"
          style={{
            background:
              'linear-gradient(180deg, #efe8dd 0%, #f7f1e7 22%, #faf5ec 65%, #f0e7da 100%)',
          }}
        >
          {/* Single soft-masked cream satin ribbon wave sweeping organically around Venue */}
          <img
            src={ivoryRibbonWaveImg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-0 w-full max-w-[760px] mx-auto h-auto opacity-85"
            style={{
              maskImage: 'linear-gradient(180deg, transparent 0%, black 18%, black 76%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(180deg, transparent 0%, black 18%, black 76%, transparent 100%)',
            }}
          />

          {/* Soft-masked lower cream ribbon & floral cluster anchoring the bottom of Details */}
          <img
            src={ivoryRibbonWaveImg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 inset-x-0 w-full max-w-[760px] mx-auto h-auto opacity-80"
            style={{
              maskImage: 'linear-gradient(180deg, transparent 0%, black 24%, black 92%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(180deg, transparent 0%, black 24%, black 92%, transparent 100%)',
            }}
          />

          {/* THE VENUE */}
          <section className="relative z-10 pt-8 pb-20 sm:pt-12 sm:pb-24 px-5 text-center">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85 }}
              className="max-w-2xl mx-auto"
            >
              <h2 className="font-coutureScript text-5xl sm:text-6xl text-[#5c1428] mb-2">
                {weddingData.editorial.venueHeading}
              </h2>
              <p className="font-royalSerif text-lg sm:text-xl text-[#4a0d1f] tracking-wider uppercase mb-1">
                {weddingData.editorial.venueName}
              </p>
              <p className="font-englishDisplay italic text-base sm:text-lg text-[#6a444f] max-w-md mx-auto mb-8">
                {weddingData.editorial.venueAddress}
              </p>

              <div className="relative rounded-2xl overflow-hidden border-2 border-[#c8a15a] bg-[#fffdf8] p-2.5 shadow-[0_28px_60px_-20px_rgba(74,13,31,0.3)]">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#d4aa58]/40">
                  <img
                    src={palaceImg}
                    alt={weddingData.editorial.venueName}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <a
                href={weddingData.editorial.venueMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#460b1c] via-[#66142c] to-[#460b1c] border border-[#d4aa58]/60 px-8 py-3 font-englishBody uppercase text-[10px] tracking-[0.28em] font-semibold text-[#f9e7c2] shadow-lg transition hover:brightness-110"
              >
                <MapPin className="w-3.5 h-3.5" />
                View on Map
              </a>
            </motion.div>
          </section>

          {/* Subtle antique-gold ornament divider between Venue & Details (zero hard line!) */}
          <div className="relative z-10 flex items-center justify-center gap-3 max-w-xs mx-auto px-6 opacity-75">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#c8a15a]" />
            <span className="w-2 h-2 rotate-45 border border-[#c8a15a]" />
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#c8a15a]" />
          </div>

          {/* THE DETAILS: EVENTS, STAY, BLESSINGS & FAQ */}
          <section className="relative z-10 pt-16 pb-24 sm:pt-20 sm:pb-32 px-5">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <p className="font-englishBody uppercase text-[10px] tracking-[0.36em] text-[#a37d39] mb-2 font-semibold">
                  Order of Celebrations
                </p>
                <h2 className="font-coutureScript text-5xl sm:text-6xl text-[#5c1428]">
                  {weddingData.editorial.detailsHeading}
                </h2>
              </div>

              <div className="space-y-4">
                {weddingData.chapterEvents.list.map((ev, i) => (
                  <motion.div
                    key={ev.id}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.65, delay: i * 0.05 }}
                    className="rounded-xl border border-[#d4aa58]/55 bg-[#fffdf9]/92 backdrop-blur-[2px] p-5 sm:p-7 shadow-[0_14px_36px_-22px_rgba(74,13,31,0.22)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-3 font-englishBody text-[10px] uppercase tracking-[0.22em] text-[#a37d39] font-semibold mb-1.5">
                        <span>
                          {ev.day.en} · {ev.date.en}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#704f58]">
                          <Clock className="w-3 h-3" /> {ev.time.en}
                        </span>
                      </div>
                      <h3 className="font-royalSerif text-xl sm:text-2xl text-[#4a0d1f] tracking-wide">
                        {ev.title.en}
                      </h3>
                      <p className="font-englishDisplay italic text-base text-[#66414b] mt-0.5">
                        {ev.subtitle.en}
                      </p>
                      <p className="font-englishBody text-xs text-[#7c5c65] mt-1.5">
                        {ev.venue.en} · {ev.address.en} ·{' '}
                        <span className="text-[#a37d39] font-medium">{ev.dressCode.en}</span>
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 shrink-0">
                      <a
                        href={ev.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#4a0d1f]/35 px-4 py-2 font-englishBody uppercase text-[9px] tracking-[0.22em] font-semibold text-[#4a0d1f] hover:bg-[#4a0d1f] hover:text-[#fae9c8] transition"
                      >
                        <MapPin className="w-3 h-3" /> Map
                      </a>
                      <a
                        href={buildCalendarUrl(ev)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#c8a15a]/70 px-4 py-2 font-englishBody uppercase text-[9px] tracking-[0.22em] font-semibold text-[#8c6626] hover:bg-[#c8a15a] hover:text-white transition"
                      >
                        <CalendarPlus className="w-3 h-3" /> Save
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Stay With Us & Blessings 2-col cards */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="rounded-xl border border-[#d4aa58]/55 bg-[#fffdf9]/92 backdrop-blur-[2px] p-8 text-center shadow-sm"
                >
                  <Hotel className="w-6 h-6 mx-auto text-[#a37d39] mb-3" />
                  <h3 className="font-royalSerif text-lg uppercase tracking-[0.16em] text-[#4a0d1f] mb-3">
                    {weddingData.editorial.stayWithUs.title}
                  </h3>
                  <p className="font-englishDisplay text-base text-[#5e3c46] leading-relaxed mb-5">
                    {weddingData.editorial.stayWithUs.body}
                  </p>
                  <a
                    href={weddingData.editorial.stayWithUs.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-full bg-[#4a0d1f] border border-[#d4aa58]/50 px-6 py-2 font-englishBody uppercase text-[9px] tracking-[0.26em] font-semibold text-[#f9e7c2] hover:bg-[#66142c] transition"
                  >
                    {weddingData.editorial.stayWithUs.buttonLabel}
                  </a>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 }}
                  className="rounded-xl border border-[#d4aa58]/55 bg-[#fffdf9]/92 backdrop-blur-[2px] p-8 text-center shadow-sm flex flex-col justify-center"
                >
                  <Gift className="w-6 h-6 mx-auto text-[#a37d39] mb-3" />
                  <h3 className="font-coutureScript text-4xl text-[#5c1428] mb-1">
                    {weddingData.editorial.blessingsNote.heading}
                  </h3>
                  <p className="font-englishBody uppercase text-[9px] tracking-[0.24em] text-[#a37d39] font-semibold mb-3">
                    {weddingData.editorial.blessingsNote.subheading}
                  </p>
                  <p className="font-englishDisplay text-base text-[#5e3c46] leading-relaxed">
                    {weddingData.editorial.blessingsNote.body}
                  </p>
                </motion.div>
              </div>

              {/* Interactive FAQ Accordion */}
              <div className="mt-14 max-w-2xl mx-auto">
                <div className="flex items-center justify-center gap-2 mb-6">
                  <HelpCircle className="w-4 h-4 text-[#a37d39]" />
                  <h3 className="font-royalSerif text-base uppercase tracking-[0.26em] text-[#4a0d1f]">
                    Frequently Asked
                  </h3>
                </div>

                <div className="divide-y divide-[#e2d4bc] rounded-xl border border-[#d4aa58]/55 bg-[#fffdf9]/94 backdrop-blur-[2px] px-5 sm:px-7">
                  {weddingData.editorial.faqs.map((faq, idx) => {
                    const isFaqOpen = openFaq === idx;
                    return (
                      <div key={idx} className="py-4">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isFaqOpen ? null : idx)}
                          className="w-full flex items-center justify-between text-left gap-4"
                        >
                          <span className="font-englishDisplay text-lg sm:text-xl font-medium text-[#4a0d1f]">
                            {faq.q}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 text-[#a37d39] transition-transform duration-300 ${
                              isFaqOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isFaqOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.28 }}
                              className="overflow-hidden"
                            >
                              <p className="pt-2.5 font-englishBody text-xs sm:text-sm text-[#66414b] leading-relaxed">
                                {faq.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* ================= 9 & 10. SEAMLESS DRESS CODE + BAROQUE RSVP ENVELOPE ================= */}
        <section
          className="relative overflow-hidden border-t border-[#d4aa58]/55 text-[#fff6e6]"
          style={{
            background:
              'radial-gradient(ellipse at 18% 12%, #6e1530 0%, #3d0718 48%, #21040c 100%)',
          }}
        >
          {/* Crisp top corner rose velvet accent (stays sharp — never stretched over tall RSVP height!) */}
          <img
            src={velvetFloralImg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-0 w-full h-[380px] sm:h-[440px] object-cover object-top opacity-85"
            style={{
              maskImage: 'linear-gradient(180deg, black 55%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(180deg, black 55%, transparent 100%)',
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_78%,rgba(126,24,54,0.42)_0%,transparent_58%)]" />

          {/* Dress Code Block */}
          <div className="relative z-10 pt-24 pb-12 sm:pt-28 sm:pb-16 px-5 text-center">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75 }}
              className="max-w-2xl mx-auto"
            >
              <h2 className="font-coutureScript text-5xl sm:text-6xl text-[#fae8c2] mb-2">
                {weddingData.editorial.dressCode.heading}
              </h2>
              <p className="font-englishBody uppercase text-[10px] tracking-[0.38em] text-[#e8c882] mb-8">
                {weddingData.editorial.dressCode.tagline}
              </p>

              <div className="flex items-center justify-center gap-3.5 sm:gap-5 mb-4">
                {weddingData.editorial.dressCode.swatches.map((s, idx) => (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => setActiveSwatch(idx)}
                    aria-label={`Preview ${s.name} swatch`}
                    className={`w-11 h-11 sm:w-14 sm:h-14 rounded-full border-2 shadow-xl transition-transform duration-300 ${
                      activeSwatch === idx
                        ? 'border-[#fff6e0] scale-110 ring-2 ring-[#e8c882]/60'
                        : 'border-[#e8c882]/55 hover:scale-105'
                    }`}
                    style={{ backgroundColor: s.hex }}
                  />
                ))}
              </div>
              <p className="font-englishBody uppercase text-[10px] tracking-[0.28em] text-[#f4dfb1] mb-8 min-h-[16px]">
                {weddingData.editorial.dressCode.swatches[activeSwatch]?.name}
              </p>

              <div className="space-y-2 font-englishDisplay text-lg sm:text-xl text-[#fff3df]/92">
                <p>{weddingData.editorial.dressCode.men}</p>
                <p>{weddingData.editorial.dressCode.women}</p>
              </div>
            </motion.div>
          </div>

          {/* Subtle golden floral hairline divider inside unified velvet band */}
          <div className="relative z-10 flex items-center justify-center gap-3 px-8 max-w-xs mx-auto opacity-70">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#e8c882]" />
            <span className="w-1.5 h-1.5 rotate-45 bg-[#e8c882]" />
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#e8c882]" />
          </div>

          {/* Seamless Interactive Baroque RSVP Envelope */}
          <RsvpEnvelopeModal />
        </section>

        <footer className="relative py-12 px-5 text-center bg-[#21040c] border-t border-[#d4aa58]/35 text-[#e8d5bc]">
          <p className="font-coutureScript text-3xl sm:text-4xl text-[#fae8c2] mb-2">
            {weddingData.couple.brideFirst.en} &amp; {weddingData.couple.groomFirst.en}
          </p>
          <p className="font-englishBody uppercase text-[10px] tracking-[0.34em] text-[#c8a15a] mb-6">
            {weddingData.couple.hashtag}
          </p>
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-2 rounded-full border border-[#d4aa58]/50 px-5 py-2 font-englishBody uppercase text-[9px] tracking-[0.26em] text-[#f4dfb1] hover:bg-[#d4aa58]/15 transition"
          >
            <RotateCcw className="w-3 h-3" />
            Replay Opening
          </button>
        </footer>
      </main>
    </div>
  );
}
