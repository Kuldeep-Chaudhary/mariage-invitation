import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Palette, X } from 'lucide-react';
import { Language } from '../data/weddingData';
import { SILK_PALETTES, SILK_PALETTE_LIST, SilkPaletteId } from '../data/palettes';

export type InviteVersionId = 'scroll' | 'ribbon' | 'velvet' | 'floral';

export interface InviteVersionMeta {
  id: InviteVersionId;
  shortTag: string;
  label: { hi: string; en: string };
  desc: { hi: string; en: string };
  swatch: string;
  supportsColor: boolean;
}

export const INVITE_VERSIONS: InviteVersionMeta[] = [
  {
    id: 'scroll',
    shortTag: 'V1',
    label: { hi: 'शाही राजस्थानी स्क्रॉल', en: 'Royal Scroll' },
    desc: { hi: 'इंडिगो मोहर · ऊपर-नीचे स्क्रॉल', en: 'Wax seal & wooden unroll' },
    swatch: 'linear-gradient(135deg, #0c2454 0%, #9d174d 100%)',
    supportsColor: false,
  },
  {
    id: 'ribbon',
    shortTag: 'V2',
    label: { hi: 'सिल्क बो लिफाफा', en: 'Silk Bow Envelope' },
    desc: { hi: 'रिबन बो · पोलरॉइड स्लॉट रिवील', en: 'Ribbon bow & Polaroid drop' },
    swatch: 'linear-gradient(135deg, #c6d5f6 0%, #8ea4de 100%)',
    supportsColor: true,
  },
  {
    id: 'velvet',
    shortTag: 'V3',
    label: { hi: 'शाही आर्च गेटफोल्ड', en: 'Arched Gatefold' },
    desc: { hi: 'सिल्क बेली-बैंड · 3D गेटफोल्ड द्वार', en: 'Silk belly-band & 3D wax seal' },
    swatch: 'linear-gradient(135deg, #eab9cf 0%, #9e3f6c 100%)',
    supportsColor: true,
  },
  {
    id: 'floral',
    shortTag: 'V4',
    label: { hi: 'लेयर्ड आर्च सुइट', en: 'Layered Arch Suite' },
    desc: { hi: '3-लेयर कार्ड · सैटिन बो टाई', en: 'Stacked letterpress & satin bow' },
    swatch: 'linear-gradient(135deg, #e6ddf8 0%, #9e86cf 100%)',
    supportsColor: true,
  },
];

interface VersionSwitcherProps {
  active: InviteVersionId;
  onSelect: (id: InviteVersionId) => void;
  paletteId: SilkPaletteId;
  onSelectPalette: (id: SilkPaletteId) => void;
  lang: Language;
}

/**
 * Floating design & silk color switcher so the client can test all 4 designs
 * AND pick their exact favorite silk color, then copy a direct preview URL.
 */
export const VersionSwitcher: React.FC<VersionSwitcherProps> = ({
  active,
  onSelect,
  paletteId,
  onSelectPalette,
  lang,
}) => {
  const [open, setOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const current = INVITE_VERSIONS.find((v) => v.id === active) ?? INVITE_VERSIONS[0];
  const currentPalette = SILK_PALETTES[paletteId];
  const isHindi = lang === 'hi';

  const copyShareLink = async (id: InviteVersionId, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const supportsColor = INVITE_VERSIONS.find((v) => v.id === id)?.supportsColor;
    const query = supportsColor ? `?v=${id}&c=${paletteId}` : `?v=${id}`;
    const url = `${window.location.origin}${window.location.pathname}${query}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[290px] sm:w-[316px] rounded-2xl border border-white/25 bg-[#0f172a]/95 p-3.5 text-white shadow-[0_26px_60px_-14px_rgba(0,0,0,0.7)] backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-1 pb-2 mb-2.5 border-b border-white/10">
              <span
                className={`text-xs font-semibold tracking-wider text-amber-200 ${
                  isHindi ? 'font-hindiBody' : 'font-englishBody uppercase text-[10px] tracking-[0.2em]'
                }`}
              >
                {isHindi ? 'डिज़ाइन चुनें (4 थीम)' : 'Choose Design (4 Themes)'}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition"
                aria-label="Close design switcher"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Version Cards */}
            <div className="space-y-1.5">
              {INVITE_VERSIONS.map((v) => {
                const isActive = v.id === active;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => onSelect(v.id)}
                    className={`group w-full flex items-center gap-3 rounded-xl px-2.5 py-2 text-left transition ${
                      isActive ? 'bg-white/15 ring-1 ring-amber-300/65' : 'hover:bg-white/10'
                    }`}
                  >
                    <span
                      className="shrink-0 w-9 h-9 rounded-lg border border-white/30 shadow-inner flex items-center justify-center text-[10px] font-bold text-white drop-shadow"
                      style={{
                        background:
                          v.supportsColor && isActive ? currentPalette.swatch : v.swatch,
                      }}
                    >
                      {v.shortTag}
                    </span>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-xs font-semibold truncate text-white ${
                          isHindi ? 'font-hindiBody' : 'font-englishBody'
                        }`}
                      >
                        {v.label[lang]}
                      </p>
                      <p
                        className={`text-[10px] truncate text-white/65 ${
                          isHindi ? 'font-hindiBody' : 'font-englishBody'
                        }`}
                      >
                        {v.desc[lang]}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => void copyShareLink(v.id, e)}
                      title="Copy client preview link"
                      aria-label={`Copy link for ${v.label.en}`}
                      className="shrink-0 p-1.5 rounded-lg text-white/60 hover:text-amber-200 hover:bg-white/10 transition"
                    >
                      {copiedId === v.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </button>
                );
              })}
            </div>

            {/* Live Silk Color Picker (for V2, V3, V4) */}
            <div className="mt-3 pt-3 border-t border-white/12">
              <div className="flex items-center justify-between px-1 mb-2">
                <span
                  className={`text-[11px] font-semibold text-amber-200/95 ${
                    isHindi ? 'font-hindiBody' : 'font-englishBody uppercase text-[10px] tracking-[0.18em]'
                  }`}
                >
                  {isHindi ? 'सिल्क रंग चुनें (V2 · V3 · V4)' : 'Silk Color (V2 · V3 · V4)'}
                </span>
                <span className="text-[10px] text-white/65">{currentPalette.label[lang]}</span>
              </div>

              <div className="grid grid-cols-6 gap-2 px-1">
                {SILK_PALETTE_LIST.map((p) => {
                  const selected = p.id === paletteId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onSelectPalette(p.id)}
                      title={p.label[lang]}
                      aria-label={`Select ${p.label.en} silk color`}
                      className={`relative aspect-square rounded-full border transition-transform hover:scale-110 ${
                        selected
                          ? 'border-white ring-2 ring-amber-300 scale-110'
                          : 'border-white/40 opacity-85 hover:opacity-100'
                      }`}
                      style={{ background: p.swatch }}
                    >
                      {selected && (
                        <Check className="w-3 h-3 text-white drop-shadow absolute inset-0 m-auto" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Quick copy finalized link */}
              <button
                type="button"
                onClick={() => void copyShareLink(active)}
                className="mt-3 w-full flex items-center justify-center gap-1.5 rounded-xl border border-amber-300/35 bg-white/10 py-1.5 text-[11px] font-semibold text-amber-200 hover:bg-white/20 transition"
              >
                {copiedId === active ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-300" />
                    <span>{isHindi ? 'लिंक कॉपी हो गया!' : 'Link copied!'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>
                      {isHindi
                        ? 'यह डिज़ाइन व रंग लिंक कॉपी करें'
                        : 'Copy link for this design + color'}
                    </span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Trigger Pill */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-full border border-white/30 bg-[#0f172a]/85 px-3.5 py-2.5 text-xs font-semibold text-amber-100 shadow-[0_12px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition hover:bg-[#1e293b] active:scale-95"
        aria-label="Switch wedding invitation design and silk color"
      >
        {current.supportsColor ? (
          <span
            className="w-3.5 h-3.5 rounded-full border border-white/60 shrink-0"
            style={{ background: currentPalette.swatch }}
          />
        ) : (
          <Palette className="w-3.5 h-3.5 text-amber-300" />
        )}
        <span className="tracking-wide">{current.shortTag}</span>
        <span className={`hidden sm:inline text-white/90 ${isHindi ? 'font-hindiBody' : 'font-englishBody'}`}>
          · {isHindi ? 'थीम व रंग' : 'Themes & Color'}
        </span>
      </button>
    </div>
  );
};
