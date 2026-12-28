import { useCallback, useEffect, useState } from 'react';
import { Language, weddingData } from './data/weddingData';
import { SILK_PALETTES, SilkPaletteId } from './data/palettes';
import { LanguageToggle } from './components/LanguageToggle';
import { InviteVersionId, VersionSwitcher } from './components/VersionSwitcher';
import RoyalScrollVersion from './versions/RoyalScrollVersion';
import SilkBowVersion from './versions/SilkBowVersion';
import VelvetCurtainVersion from './versions/VelvetCurtainVersion';
import FloralFolioVersion from './versions/FloralFolioVersion';

function parseInitialVersion(): InviteVersionId {
  if (typeof window === 'undefined') return 'ribbon';
  const param = new URLSearchParams(window.location.search).get('v')?.toLowerCase();
  if (param === '1' || param === 'scroll' || param === 'royal') return 'scroll';
  if (param === '3' || param === 'velvet' || param === 'curtain' || param === 'gate') return 'velvet';
  if (param === '4' || param === 'floral' || param === 'folio' || param === 'suite') return 'floral';
  return 'ribbon';
}

function defaultColorFor(v: InviteVersionId): SilkPaletteId {
  if (v === 'velvet') return 'magenta';
  if (v === 'floral') return 'lavender';
  return 'periwinkle';
}

function parseInitialPalette(v: InviteVersionId): SilkPaletteId {
  if (typeof window === 'undefined') return defaultColorFor(v);
  const c = new URLSearchParams(window.location.search).get('c')?.toLowerCase() as SilkPaletteId;
  if (c && c in SILK_PALETTES) return c;
  return defaultColorFor(v);
}

export default function App() {
  const [lang, setLang] = useState<Language>(weddingData.defaultLanguage);
  const [version, setVersion] = useState<InviteVersionId>(parseInitialVersion);
  const [paletteId, setPaletteId] = useState<SilkPaletteId>(() =>
    parseInitialPalette(parseInitialVersion()),
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Keep mobile Safari notch/status bar & html background seamlessly tinted to active theme
  useEffect(() => {
    const color = version === 'scroll' ? '#0c214a' : SILK_PALETTES[paletteId].silkLight;
    document.documentElement.style.backgroundColor = color;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', color);
    }
  }, [version, paletteId]);

  const syncUrl = useCallback((v: InviteVersionId, c: SilkPaletteId) => {
    const url = new URL(window.location.href);
    url.searchParams.set('v', v);
    if (v === 'scroll') {
      url.searchParams.delete('c');
    } else {
      url.searchParams.set('c', c);
    }
    window.history.replaceState({}, '', url.toString());
  }, []);

  const handleSelectVersion = useCallback(
    (next: InviteVersionId) => {
      setVersion(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
      const nextColor = next === 'scroll' ? paletteId : defaultColorFor(next);
      if (next !== 'scroll') {
        setPaletteId(nextColor);
      }
      syncUrl(next, nextColor);
    },
    [paletteId, syncUrl],
  );

  const handleSelectPalette = useCallback(
    (next: SilkPaletteId) => {
      setPaletteId(next);
      // If user clicks a silk color swatch while on V1, jump smoothly to V2 so they see it live
      if (version === 'scroll') {
        setVersion('ribbon');
        syncUrl('ribbon', next);
      } else {
        syncUrl(version, next);
      }
    },
    [syncUrl, version],
  );

  const palette = SILK_PALETTES[paletteId];

  return (
    <div className="relative min-h-screen w-full">
      {/* Persistent Bilingual Switcher (top-right across all 4 designs) */}
      <LanguageToggle lang={lang} onChange={setLang} />

      {/* Render selected unique wedding invitation version */}
      {version === 'scroll' && <RoyalScrollVersion key="scroll" lang={lang} />}
      {version === 'ribbon' && <SilkBowVersion key="ribbon" lang={lang} palette={palette} />}
      {version === 'velvet' && <VelvetCurtainVersion key="velvet" lang={lang} palette={palette} />}
      {version === 'floral' && <FloralFolioVersion key="floral" lang={lang} palette={palette} />}

      {/* Floating Design & Live Silk Color Switcher */}
      <VersionSwitcher
        active={version}
        onSelect={handleSelectVersion}
        paletteId={paletteId}
        onSelectPalette={handleSelectPalette}
        lang={lang}
      />
    </div>
  );
}
