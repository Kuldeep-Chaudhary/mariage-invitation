import React from 'react';
import { Language } from '../data/weddingData';

interface LanguageToggleProps {
  lang: Language;
  onChange: (lang: Language) => void;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({ lang, onChange }) => (
  <div
    translate="no"
    className="notranslate fixed top-4 right-4 z-50 flex items-center rounded-full border border-[#d4942a]/60 bg-[#0d1f42]/85 p-1 backdrop-blur-md shadow-[0_6px_20px_rgba(7,21,48,0.35)]"
    role="group"
    aria-label="Language switcher"
  >
    <button
      type="button"
      onClick={() => onChange('en')}
      className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-300 ${
        lang === 'en'
          ? 'bg-gradient-to-b from-[#fae2a0] to-[#d4942a] text-[#172554] shadow-sm'
          : 'text-amber-100/80 hover:text-amber-50'
      }`}
    >
      EN
    </button>
    <button
      type="button"
      onClick={() => onChange('hi')}
      className={`px-3 py-1 rounded-full text-xs font-semibold font-hindiBody transition-all duration-300 ${
        lang === 'hi'
          ? 'bg-gradient-to-b from-[#fae2a0] to-[#d4942a] text-[#172554] shadow-sm'
          : 'text-amber-100/80 hover:text-amber-50'
      }`}
    >
      हिं
    </button>
  </div>
);
