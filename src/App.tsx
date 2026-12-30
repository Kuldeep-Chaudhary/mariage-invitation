import { useEffect, useState } from 'react';
import { Language, weddingData } from './data/weddingData';
import { SILK_PALETTES, SilkPaletteId } from './data/palettes';
import { LanguageToggle } from './components/LanguageToggle';
import BurgundyVelvetVersion from './versions/BurgundyVelvetVersion';
import RoyalScrollVersion from './versions/RoyalScrollVersion';
import SilkBowVersion from './versions/SilkBowVersion';
import VelvetCurtainVersion from './versions/VelvetCurtainVersion';
import FloralFolioVersion from './versions/FloralFolioVersion';

type ActiveRoute = 'final' | 'scroll' | 'ribbon' | 'velvet' | 'floral';

function parseRoute(): ActiveRoute {
  if (typeof window === 'undefined') return 'final';
  const param = new URLSearchParams(window.location.search).get('v')?.toLowerCase();
  if (param === '1' || param === 'scroll' || param === 'royal') return 'scroll';
  if (param === '2' || param === 'ribbon' || param === 'bow') return 'ribbon';
  if (param === '3' || param === 'velvet' || param === 'curtain' || param === 'gate') return 'velvet';
  if (param === '4' || param === 'floral' || param === 'folio' || param === 'suite') return 'floral';
  return 'final';
}

function defaultColorFor(route: ActiveRoute): SilkPaletteId {
  if (route === 'velvet') return 'magenta';
  if (route === 'floral') return 'lavender';
  return 'periwinkle';
}

function parsePalette(route: ActiveRoute): SilkPaletteId {
  if (typeof window === 'undefined') return defaultColorFor(route);
  const c = new URLSearchParams(window.location.search).get('c')?.toLowerCase() as SilkPaletteId;
  if (c && c in SILK_PALETTES) return c;
  return defaultColorFor(route);
}

export default function App() {
  const [route] = useState<ActiveRoute>(parseRoute);
  const [paletteId] = useState<SilkPaletteId>(() => parsePalette(parseRoute()));
  const [lang, setLang] = useState<Language>(weddingData.defaultLanguage);

  const isFinal = route === 'final';

  useEffect(() => {
    document.documentElement.lang = isFinal ? 'en' : lang;
  }, [isFinal, lang]);

  // Keep mobile browser notch/status bar seamlessly matched to active theme
  useEffect(() => {
    const color =
      route === 'final'
        ? '#2a0611'
        : route === 'scroll'
          ? '#0c214a'
          : SILK_PALETTES[paletteId].silkLight;
    document.documentElement.style.backgroundColor = color;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', color);
  }, [route, paletteId]);

  const palette = SILK_PALETTES[paletteId];

  return (
    <div className="relative min-h-screen w-full">
      {/* Keep bilingual toggle only on legacy versions (final default is pure English) */}
      {!isFinal && <LanguageToggle lang={lang} onChange={setLang} />}

      {/* Default Final Client-Ready Design (Burgundy Velvet & Champagne Silk) */}
      {route === 'final' && <BurgundyVelvetVersion key="final" />}

      {/* Previous 4 versions kept safely in repo & reachable via ?v=scroll|ribbon|velvet|floral */}
      {route === 'scroll' && <RoyalScrollVersion key="scroll" lang={lang} />}
      {route === 'ribbon' && <SilkBowVersion key="ribbon" lang={lang} palette={palette} />}
      {route === 'velvet' && <VelvetCurtainVersion key="velvet" lang={lang} palette={palette} />}
      {route === 'floral' && <FloralFolioVersion key="floral" lang={lang} palette={palette} />}
    </div>
  );
}
