import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, CheckCircle2, Send, X } from 'lucide-react';
import { weddingData } from '../../data/weddingData';

/**
 * Upgraded Signature Interactive RSVP Pocket Envelope + Full-Screen Modal:
 * - Curved scalloped crimson velvet envelope lips with crisp vector baroque gold filigree piping
 * - Scalloped deckle-edge white RSVP card with inner gold foil border
 * - Ornate pearl & antique gold baroque "RSVP" crest medallion
 * - Seamless transparent background so it sits inside Dress Code's unified velvet band with zero seam!
 */
export const RsvpEnvelopeModal: React.FC = () => {
  const [pulling, setPulling] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guests, setGuests] = useState('2');
  const [selectedEvents, setSelectedEvents] = useState<string[]>(
    weddingData.chapterEvents.list.map((e) => e.id),
  );
  const [dietary, setDietary] = useState('Pure Jain / Vegetarian');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleOpenEnvelope = () => {
    setPulling(true);
    window.setTimeout(() => {
      setModalOpen(true);
      setPulling(false);
    }, 520);
  };

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const eventNames = weddingData.chapterEvents.list
      .filter((ev) => selectedEvents.includes(ev.id))
      .map((ev) => ev.title.en)
      .join(', ');

    const body = [
      `💍 RSVP — ${weddingData.couple.brideFull.en} & ${weddingData.couple.groomFull.en}`,
      `Name: ${name.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : '',
      `Attending: ${attending === 'yes' ? 'Joyfully Attending' : 'Regretfully Declining'}`,
      attending === 'yes' ? `Guests: ${guests}` : '',
      attending === 'yes' && eventNames ? `Events: ${eventNames}` : '',
      attending === 'yes' ? `Preference: ${dietary}` : '',
      message.trim() ? `Wishes: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmitted(true);
    window.open(
      `https://wa.me/${weddingData.rsvp.whatsappNumber}?text=${encodeURIComponent(body)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <>
      {/* ===== INTERACTIVE BAROQUE GOLD RSVP POCKET ENVELOPE (seamless inside velvet band) ===== */}
      <div className="relative z-10 max-w-md mx-auto pt-14 pb-24 sm:pb-28 px-5 flex flex-col items-center text-center">
        <p className="font-englishBody uppercase text-[10px] tracking-[0.38em] text-[#f0d8a5] mb-2">
          Kindly Respond
        </p>
        <h2 className="font-coutureScript text-5xl sm:text-6xl text-[#fff7e9] drop-shadow mb-12">
          Rsvp
        </h2>

        {/* Interactive 3D Baroque Gold-Trimmed Pocket Envelope */}
        <motion.button
          type="button"
          onClick={handleOpenEnvelope}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.98 }}
          aria-label="Open RSVP card from envelope"
          className="group relative w-full max-w-[336px] sm:max-w-[380px] h-[278px] sm:h-[304px] focus:outline-none cursor-pointer"
        >
          {/* Soft warm halo behind white card */}
          <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-4 w-[82%] h-[68%] rounded-2xl bg-[#ffeec9]/20 blur-2xl" />

          {/* Back dark velvet liner with crisp gold rim */}
          <div className="absolute inset-x-0 bottom-0 h-[206px] sm:h-[224px] rounded-b-2xl bg-[#270510] border border-[#d4aa58]/40 shadow-[0_32px_68px_-14px_rgba(0,0,0,0.82)]" />

          {/* Scalloped Deckle-Edge White RSVP Card sliding cleanly up */}
          <motion.div
            animate={pulling ? { y: -102, scale: 1.03 } : { y: -38 }}
            transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-5 bottom-12 h-[214px] sm:h-[232px] rounded-md bg-gradient-to-b from-[#fffefb] to-[#f7f0e4] border border-[#e3d2b1] shadow-[0_18px_38px_rgba(0,0,0,0.42)] px-5 pt-6 pb-4 text-center flex flex-col items-center justify-start group-hover:-translate-y-2 transition-transform duration-300"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.95), rgba(246,238,224,0.7))',
            }}
          >
            {/* Inner baroque double gold hairline border */}
            <div className="pointer-events-none absolute inset-2.5 border border-[#c8a15a]/55 rounded-sm" />
            <div className="pointer-events-none absolute inset-3.5 border border-[#c8a15a]/30 rounded-sm" />

            {/* Top tiny gold crown accent */}
            <svg viewBox="0 0 80 14" className="w-14 h-3 text-[#b68d46] mb-1.5 opacity-90" fill="currentColor" aria-hidden="true">
              <path d="M40 2 L44 7 L54 5 L47 11 L33 11 L26 5 L36 7 Z" />
            </svg>

            <p className="font-coutureScript text-[1.75rem] sm:text-[2rem] text-[#5c1428] leading-tight">
              {weddingData.editorial.rsvpEnvelope.heading}
            </p>
            <div className="w-16 h-[1px] bg-[#c8a15a]/70 my-2" />
            <p className="font-englishDisplay italic text-[13px] sm:text-sm text-[#5c3d46] leading-snug max-w-[232px]">
              {weddingData.editorial.rsvpEnvelope.note}
            </p>
            <span className="mt-2.5 font-englishBody uppercase text-[9px] tracking-[0.28em] text-[#a37d39] font-semibold">
              {weddingData.editorial.rsvpEnvelope.cta}
            </span>
          </motion.div>

          {/* Curved Velvet Envelope Front Pocket + Vector Gold Filigree Scrollwork */}
          <svg
            viewBox="0 0 380 230"
            className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-[212px] sm:h-[228px] overflow-visible drop-shadow-[0_14px_26px_rgba(0,0,0,0.55)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="envSideL" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6e1630" />
                <stop offset="100%" stopColor="#350715" />
              </linearGradient>
              <linearGradient id="envSideR" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#771935" />
                <stop offset="100%" stopColor="#350715" />
              </linearGradient>
              <linearGradient id="envFront" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#801d3b" />
                <stop offset="52%" stopColor="#581026" />
                <stop offset="100%" stopColor="#360715" />
              </linearGradient>
              <linearGradient id="goldFiligree" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9c6e26" />
                <stop offset="35%" stopColor="#f5de9f" />
                <stop offset="55%" stopColor="#fff4d1" />
                <stop offset="80%" stopColor="#c89643" />
                <stop offset="100%" stopColor="#805719" />
              </linearGradient>
            </defs>

            {/* Inner dark rim behind white card */}
            <path d="M0 16 Q190 95 380 16 L380 222 Q380 230 370 230 L10 230 Q0 230 0 222 Z" fill="#2c0511" />
            {/* Left flap */}
            <path d="M0 16 L190 130 L0 226 Z" fill="url(#envSideL)" />
            {/* Right flap */}
            <path d="M380 16 L190 130 L380 226 Z" fill="url(#envSideR)" />

            {/* Sculpted curved front velvet lip */}
            <path
              d="M0 224 C36 164 114 128 190 120 C266 128 344 164 380 224 L380 226 Q380 230 372 230 L8 230 Q0 230 0 226 Z"
              fill="url(#envFront)"
            />

            {/* Raised gleaming gold-plated piping along left & right curves */}
            <path
              d="M4 220 C42 162 114 128 186 120"
              fill="none"
              stroke="url(#goldFiligree)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M376 220 C338 162 266 128 194 120"
              fill="none"
              stroke="url(#goldFiligree)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />

            {/* Ornate scrolled filigree flourishes hugging both gold piping curves */}
            <path
              d="M28 196 C50 172 80 156 108 148 M64 176 C70 162 84 156 96 160 M112 146 C126 138 142 134 156 136 M128 140 C138 146 146 150 154 146"
              fill="none"
              stroke="url(#goldFiligree)"
              strokeWidth="2.1"
              strokeLinecap="round"
              opacity="0.92"
            />
            <path
              d="M352 196 C330 172 300 156 272 148 M316 176 C310 162 296 156 284 160 M268 146 C254 138 238 134 224 136 M252 140 C242 146 234 150 226 146"
              fill="none"
              stroke="url(#goldFiligree)"
              strokeWidth="2.1"
              strokeLinecap="round"
              opacity="0.92"
            />

            {/* Delicate bottom gold rim hairline */}
            <line x1="16" y1="224" x2="364" y2="224" stroke="url(#goldFiligree)" strokeWidth="1" opacity="0.55" />
          </svg>

          {/* Ornate Baroque Pearl & Gold "RSVP" Seal Medallion */}
          <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[72px] sm:bottom-[80px] w-20 h-20 sm:w-[88px] sm:h-[88px] flex items-center justify-center drop-shadow-[0_10px_22px_rgba(0,0,0,0.68)]">
            <svg viewBox="0 0 110 110" className="absolute inset-0 w-full h-full" aria-hidden="true">
              <defs>
                <radialGradient id="rsvpGold" cx="35%" cy="28%" r="72%">
                  <stop offset="0%" stopColor="#fff7dc" />
                  <stop offset="48%" stopColor="#d4a955" />
                  <stop offset="100%" stopColor="#724d14" />
                </radialGradient>
                <radialGradient id="rsvpPearl" cx="38%" cy="30%" r="72%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="68%" stopColor="#f5ece0" />
                  <stop offset="100%" stopColor="#d6c0a2" />
                </radialGradient>
              </defs>
              {/* Crown finial top & bottom */}
              <path d="M55 2 L61 13 L68 12 L62 20 L48 20 L42 12 L49 13 Z" fill="url(#rsvpGold)" />
              <path d="M55 108 L61 97 L68 98 L62 90 L48 90 L42 98 L49 97 Z" fill="url(#rsvpGold)" />
              {/* 12 scalloped baroque pearls around rim */}
              {Array.from({ length: 12 }).map((_, i) => {
                const a = (i * 360) / 12;
                return (
                  <circle
                    key={i}
                    cx={55 + 39 * Math.cos((a * Math.PI) / 180)}
                    cy={55 + 39 * Math.sin((a * Math.PI) / 180)}
                    r="6"
                    fill="url(#rsvpGold)"
                  />
                );
              })}
              <circle cx="55" cy="55" r="39" fill="url(#rsvpGold)" />
              <circle cx="55" cy="55" r="32" fill="url(#rsvpPearl)" />
              {/* Tiny inset white pearls at 4 cardinal points */}
              {[
                [55, 19],
                [55, 91],
                [19, 55],
                [91, 55],
              ].map(([cx, cy], idx) => (
                <circle key={idx} cx={cx} cy={cy} r="2.8" fill="#ffffff" stroke="#c8a15a" strokeWidth="0.6" />
              ))}
            </svg>
            <span className="relative z-10 font-coutureScript text-xl sm:text-2xl text-[#5c1428] leading-none">
              Rsvp
            </span>
          </div>
        </motion.button>

        <p className="mt-8 font-englishBody uppercase text-[10px] tracking-[0.3em] text-[#f5e1b6]/90">
          Tap the envelope to respond
        </p>
      </div>

      {/* ===== FULL-SCREEN LUXURY RSVP MODAL ===== */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1c040b]/84 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl bg-[#fdf9f3] border-2 border-[#d4aa58]/65 shadow-[0_32px_80px_rgba(0,0,0,0.68)] p-6 sm:p-9 text-[#38101c]"
            >
              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  setSubmitted(false);
                }}
                aria-label="Close RSVP modal"
                className="absolute top-4 right-4 p-2 rounded-full text-[#5c1428]/70 hover:bg-[#5c1428]/10 transition"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-7">
                <p className="font-englishBody uppercase text-[9px] tracking-[0.34em] text-[#a37d39] mb-1">
                  {weddingData.couple.brideFirst.en} &amp; {weddingData.couple.groomFirst.en}
                </p>
                <h3 className="font-coutureScript text-4xl sm:text-5xl text-[#4a0d1f] leading-tight">
                  {weddingData.editorial.rsvpEnvelope.heading}
                </h3>
                <p className="mt-1.5 font-englishDisplay italic text-sm text-[#6a444f]">
                  {weddingData.editorial.rsvpEnvelope.note}
                </p>
              </div>

              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 mx-auto text-[#4a0d1f]" />
                  <h4 className="font-royalSerif text-xl text-[#4a0d1f]">Thank You</h4>
                  <p className="font-englishDisplay text-lg text-[#5e3c46]">
                    Opening WhatsApp with your response. We cannot wait to celebrate with you.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setModalOpen(false);
                      setSubmitted(false);
                    }}
                    className="mt-4 rounded-full bg-[#4a0d1f] px-7 py-2.5 font-englishBody uppercase text-[10px] tracking-[0.26em] text-[#f7e7c5]"
                  >
                    Return to Invitation
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-englishBody">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#7a4f5c] font-semibold mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Mr. & Mrs. Sharma"
                      className="w-full rounded-lg border border-[#dcccb0] bg-white px-4 py-2.5 text-sm text-[#38101c] focus:border-[#5c1428] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#7a4f5c] font-semibold mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-lg border border-[#dcccb0] bg-white px-4 py-2.5 text-sm text-[#38101c] focus:border-[#5c1428] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {(['yes', 'no'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAttending(opt)}
                        className={`rounded-lg border py-2.5 text-xs font-semibold tracking-wide transition ${
                          attending === opt
                            ? 'bg-[#4a0d1f] border-[#4a0d1f] text-[#fae9c8]'
                            : 'bg-white border-[#dcccb0] text-[#5e3c46]'
                        }`}
                      >
                        {opt === 'yes' ? 'Joyfully Attending' : 'Send Blessings'}
                      </button>
                    ))}
                  </div>

                  {attending === 'yes' && (
                    <>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.22em] text-[#7a4f5c] font-semibold mb-1.5">
                            Guests
                          </label>
                          <select
                            value={guests}
                            onChange={(e) => setGuests(e.target.value)}
                            className="w-full rounded-lg border border-[#dcccb0] bg-white px-3 py-2.5 text-sm text-[#38101c]"
                          >
                            {['1', '2', '3', '4', '5', '6+'].map((n) => (
                              <option key={n} value={n}>
                                {n}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.22em] text-[#7a4f5c] font-semibold mb-1.5">
                            Dining
                          </label>
                          <select
                            value={dietary}
                            onChange={(e) => setDietary(e.target.value)}
                            className="w-full rounded-lg border border-[#dcccb0] bg-white px-3 py-2.5 text-sm text-[#38101c]"
                          >
                            <option>Pure Jain / Vegetarian</option>
                            <option>Vegetarian (Regular)</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.22em] text-[#7a4f5c] font-semibold mb-2">
                          Events Attending
                        </span>
                        <div className="space-y-1.5">
                          {weddingData.chapterEvents.list.map((ev) => {
                            const checked = selectedEvents.includes(ev.id);
                            return (
                              <button
                                key={ev.id}
                                type="button"
                                onClick={() => toggleEvent(ev.id)}
                                className={`w-full flex items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-xs transition ${
                                  checked
                                    ? 'border-[#4a0d1f]/50 bg-[#f6ebe4] text-[#38101c]'
                                    : 'border-[#e6d8c0] bg-white text-[#6e5058]'
                                }`}
                              >
                                <span
                                  className={`w-4 h-4 shrink-0 rounded flex items-center justify-center border ${
                                    checked
                                      ? 'bg-[#4a0d1f] border-[#4a0d1f] text-white'
                                      : 'border-[#c8b295] bg-white'
                                  }`}
                                >
                                  {checked && <Check className="w-3 h-3" />}
                                </span>
                                <span className="font-medium truncate">{ev.title.en}</span>
                                <span className="ml-auto text-[10px] text-[#8d6b47] shrink-0">
                                  {ev.date.en}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-[#7a4f5c] font-semibold mb-1.5">
                      Warm Wishes (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write a blessing or arrival note..."
                      className="w-full rounded-lg border border-[#dcccb0] bg-white px-4 py-2.5 text-sm text-[#38101c] resize-none focus:border-[#5c1428] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#3e0b19] via-[#5c1428] to-[#3e0b19] py-3.5 text-xs uppercase tracking-[0.24em] font-semibold text-[#f9e7c2] shadow-lg transition hover:brightness-110"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send RSVP via WhatsApp
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
