import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Send } from 'lucide-react';
import { Language, weddingData } from '../data/weddingData';
import { ChapterHeader } from './Ornaments';

export const RsvpSection: React.FC<{ lang: Language }> = ({ lang }) => {
  const isHindi = lang === 'hi';
  const [name, setName] = useState('');
  const [guests, setGuests] = useState('2');
  const [status, setStatus] = useState<'yes' | 'maybe'>('yes');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const attendanceText =
      status === 'yes'
        ? weddingData.rsvp.fields.yesOption[lang]
        : weddingData.rsvp.fields.maybeOption[lang];

    const body = [
      `🙏 ${weddingData.couple.brideFirst[lang]} ${weddingData.couple.connector[lang]} ${weddingData.couple.groomFirst[lang]}`,
      `Name: ${name.trim()}`,
      `Status: ${attendanceText}`,
      status === 'yes' ? `Guests: ${guests}` : '',
      message.trim() ? `Message: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = `https://wa.me/${weddingData.rsvp.whatsappNumber}?text=${encodeURIComponent(body)}`;
    setSubmitted(true);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6">
      <ChapterHeader
        badge={weddingData.rsvp.badge[lang]}
        titlePrimary={weddingData.rsvp.titlePrimary[lang]}
        titleSecondary={weddingData.rsvp.titleSecondary[lang]}
        subtitle={weddingData.rsvp.subtitle[lang]}
        isHindi={isHindi}
      />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-lg mx-auto mt-10 rounded-3xl border border-[#d4942a]/60 bg-[#fffaf0]/95 p-6 sm:p-8 shadow-card"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="rsvp-name"
              className={`block text-xs sm:text-sm font-semibold text-[#10295c] mb-1.5 ${
                isHindi ? 'font-hindiBody' : 'font-englishBody'
              }`}
            >
              {weddingData.rsvp.fields.nameLabel[lang]}
            </label>
            <input
              id="rsvp-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={weddingData.rsvp.fields.namePlaceholder[lang]}
              className={`w-full rounded-xl border border-[#d4942a]/45 bg-white/90 px-4 py-2.5 text-sm text-[#2c1a0e] placeholder:text-[#9c7d66]/70 focus:border-[#9d174d] focus:outline-none focus:ring-2 focus:ring-[#9d174d]/20 ${
                isHindi ? 'font-hindiBody' : 'font-englishBody'
              }`}
            />
          </div>

          {/* Attendance choice */}
          <div>
            <span
              className={`block text-xs sm:text-sm font-semibold text-[#10295c] mb-1.5 ${
                isHindi ? 'font-hindiBody' : 'font-englishBody'
              }`}
            >
              {weddingData.rsvp.fields.statusLabel[lang]}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(['yes', 'maybe'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setStatus(opt)}
                  className={`rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm font-medium transition ${
                    status === opt
                      ? 'border-[#9d174d] bg-[#9d174d] text-amber-50 shadow-sm'
                      : 'border-[#d4942a]/45 bg-white/80 text-[#5b3b2c] hover:border-[#9d174d]/50'
                  } ${isHindi ? 'font-hindiBody' : 'font-englishBody'}`}
                >
                  {opt === 'yes'
                    ? weddingData.rsvp.fields.yesOption[lang]
                    : weddingData.rsvp.fields.maybeOption[lang]}
                </button>
              ))}
            </div>
          </div>

          {status === 'yes' && (
            <div>
              <label
                htmlFor="rsvp-guests"
                className={`block text-xs sm:text-sm font-semibold text-[#10295c] mb-1.5 ${
                  isHindi ? 'font-hindiBody' : 'font-englishBody'
                }`}
              >
                {weddingData.rsvp.fields.guestsLabel[lang]}
              </label>
              <select
                id="rsvp-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className={`w-full rounded-xl border border-[#d4942a]/45 bg-white/90 px-4 py-2.5 text-sm text-[#2c1a0e] focus:border-[#9d174d] focus:outline-none focus:ring-2 focus:ring-[#9d174d]/20 ${
                  isHindi ? 'font-hindiBody' : 'font-englishBody'
                }`}
              >
                {['1', '2', '3', '4', '5', '6+'].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label
              htmlFor="rsvp-msg"
              className={`block text-xs sm:text-sm font-semibold text-[#10295c] mb-1.5 ${
                isHindi ? 'font-hindiBody' : 'font-englishBody'
              }`}
            >
              {weddingData.rsvp.fields.messageLabel[lang]}
            </label>
            <textarea
              id="rsvp-msg"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={weddingData.rsvp.fields.messagePlaceholder[lang]}
              className={`w-full rounded-xl border border-[#d4942a]/45 bg-white/90 px-4 py-2.5 text-sm text-[#2c1a0e] placeholder:text-[#9c7d66]/70 focus:border-[#9d174d] focus:outline-none focus:ring-2 focus:ring-[#9d174d]/20 resize-none ${
                isHindi ? 'font-hindiBody' : 'font-englishBody'
              }`}
            />
          </div>

          <button
            type="submit"
            className={`w-full flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#881337] via-[#9d174d] to-[#881337] px-6 py-3 text-sm sm:text-base font-semibold text-amber-50 shadow-lg transition hover:brightness-110 active:scale-[0.98] ${
              isHindi ? 'font-hindiBody' : 'font-englishBody'
            }`}
          >
            <Send className="w-4 h-4" />
            {weddingData.rsvp.fields.submitBtn[lang]}
          </button>

          {submitted && (
            <div
              className={`flex items-center justify-center gap-2 pt-2 text-xs sm:text-sm text-[#166534] font-medium text-center ${
                isHindi ? 'font-hindiBody' : 'font-englishBody'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{weddingData.rsvp.fields.successMsg[lang]}</span>
            </div>
          )}
        </form>
      </motion.div>
    </section>
  );
};
