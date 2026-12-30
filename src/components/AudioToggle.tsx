import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Language, weddingData } from '../data/weddingData';

interface AudioToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
  lang: Language;
  tone?: 'indigo' | 'burgundy';
}

export const AudioToggle: React.FC<AudioToggleProps> = ({
  isPlaying,
  onToggle,
  lang,
  tone = 'indigo',
}) => {
  if (!weddingData.audio.enabled) return null;

  const surfaceClass =
    tone === 'burgundy'
      ? 'border-[#d4aa58]/60 bg-[#3e0b19]/88 hover:bg-[#571225]'
      : 'border-[#d4942a]/50 bg-[#172a52]/85 hover:bg-[#1e3769]';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Mute music' : 'Play music'}
      title={weddingData.audio.label[lang]}
      className={`fixed bottom-4 left-4 z-50 flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-amber-100 backdrop-blur-md shadow-[0_10px_28px_rgba(7,21,48,0.4)] transition-transform duration-200 active:scale-95 ${surfaceClass}`}
    >
      {/* Animated equalizer bars */}
      <span className="flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`w-[2.5px] rounded-full bg-amber-200 transition-all duration-300 ${
              isPlaying ? 'eq-bar' : 'h-[4px] opacity-50'
            }`}
            style={{ animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </span>
      {isPlaying ? (
        <Volume2 className="w-4 h-4 text-amber-200" />
      ) : (
        <VolumeX className="w-4 h-4 text-amber-200/75" />
      )}
    </button>
  );
};
