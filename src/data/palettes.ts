export type SilkPaletteId =
  | 'periwinkle'
  | 'lavender'
  | 'magenta'
  | 'rose'
  | 'champagne'
  | 'emerald';

export interface SilkPalette {
  id: SilkPaletteId;
  label: { hi: string; en: string };
  swatch: string;
  /** Light, mid, deep stops for covers & drapes */
  silkLight: string;
  silkMid: string;
  silkDeep: string;
  silkDark: string;
  /** Page & card surfaces */
  pageBg: string;
  pageBgAlt: string;
  cardBg: string;
  /** Typography & borders */
  ink: string;
  inkSoft: string;
  accent: string;
  accentSoft: string;
  border: string;
  /** Satin ribbon stops */
  ribbonLight: string;
  ribbonMid: string;
  ribbonDark: string;
  /** Hero glow & shadow tint */
  glow: string;
}

export const SILK_PALETTES: Record<SilkPaletteId, SilkPalette> = {
  periwinkle: {
    id: 'periwinkle',
    label: { hi: 'पेरिविंकल सिल्क', en: 'Periwinkle' },
    swatch: 'linear-gradient(135deg, #c6d5f6 0%, #8ea4de 100%)',
    silkLight: '#d2dff9',
    silkMid: '#a5b9e8',
    silkDeep: '#839ad6',
    silkDark: '#263869',
    pageBg: '#f6f8ff',
    pageBgAlt: '#e9effc',
    cardBg: '#ffffff',
    ink: '#223363',
    inkSoft: '#4f6090',
    accent: '#c8a04f',
    accentSoft: '#e8d29c',
    border: '#d3ddf3',
    ribbonLight: '#fffaf8',
    ribbonMid: '#f2e4e1',
    ribbonDark: '#cfb8b3',
    glow: 'rgba(131, 154, 214, 0.34)',
  },
  lavender: {
    id: 'lavender',
    label: { hi: 'लाइट पर्पल सिल्क', en: 'Lavender' },
    swatch: 'linear-gradient(135deg, #dfd4f5 0%, #a48dd4 100%)',
    silkLight: '#e6ddf8',
    silkMid: '#c4b1e8',
    silkDeep: '#9e86cf',
    silkDark: '#382266',
    pageBg: '#faf7ff',
    pageBgAlt: '#efe8fb',
    cardBg: '#ffffff',
    ink: '#36205f',
    inkSoft: '#634f8c',
    accent: '#cfa65a',
    accentSoft: '#ebd3a0',
    border: '#ddd1f2',
    ribbonLight: '#fffaff',
    ribbonMid: '#f3e7f8',
    ribbonDark: '#cdb8d9',
    glow: 'rgba(158, 134, 207, 0.35)',
  },
  magenta: {
    id: 'magenta',
    label: { hi: 'डस्टी मैजेंटा सिल्क', en: 'Silk Magenta' },
    swatch: 'linear-gradient(135deg, #eab9cf 0%, #a74675 100%)',
    silkLight: '#efc5d8',
    silkMid: '#cd7ea3',
    silkDeep: '#9e3f6c',
    silkDark: '#4f1531',
    pageBg: '#fff8fb',
    pageBgAlt: '#f9e9f0',
    cardBg: '#fffefe',
    ink: '#561736',
    inkSoft: '#834361',
    accent: '#d6ac5d',
    accentSoft: '#f0d8a5',
    border: '#ead0dc',
    ribbonLight: '#fff9fb',
    ribbonMid: '#f7e1ea',
    ribbonDark: '#d4a6b9',
    glow: 'rgba(158, 63, 108, 0.32)',
  },
  rose: {
    id: 'rose',
    label: { hi: 'रोज़ क्वार्ट्ज़ सिल्क', en: 'Rose Quartz' },
    swatch: 'linear-gradient(135deg, #f5d6d9 0%, #c8868e 100%)',
    silkLight: '#f6dcdf',
    silkMid: '#dfa8ae',
    silkDeep: '#be7c85',
    silkDark: '#5b242e',
    pageBg: '#fff9f9',
    pageBgAlt: '#f9ecee',
    cardBg: '#ffffff',
    ink: '#59232c',
    inkSoft: '#87515a',
    accent: '#c79b4d',
    accentSoft: '#ebd2a3',
    border: '#edd6d9',
    ribbonLight: '#fffafa',
    ribbonMid: '#f7e5e6',
    ribbonDark: '#d6b4b7',
    glow: 'rgba(190, 124, 133, 0.32)',
  },
  champagne: {
    id: 'champagne',
    label: { hi: 'शैंपेन आइवरी सिल्क', en: 'Champagne' },
    swatch: 'linear-gradient(135deg, #f4ead9 0%, #cbb187 100%)',
    silkLight: '#f5ecdd',
    silkMid: '#dfcca9',
    silkDeep: '#be9f6c',
    silkDark: '#473318',
    pageBg: '#fdfaf4',
    pageBgAlt: '#f4ecdc',
    cardBg: '#fffdf9',
    ink: '#3f2c15',
    inkSoft: '#6d573a',
    accent: '#b88933',
    accentSoft: '#e4c98e',
    border: '#e6d8be',
    ribbonLight: '#fffdf8',
    ribbonMid: '#f5ebd8',
    ribbonDark: '#d1be98',
    glow: 'rgba(190, 159, 108, 0.32)',
  },
  emerald: {
    id: 'emerald',
    label: { hi: 'मिस्टी पीकॉक सिल्क', en: 'Peacock Silk' },
    swatch: 'linear-gradient(135deg, #cce0dc 0%, #5c8e85 100%)',
    silkLight: '#d3e5e1',
    silkMid: '#8eb6ae',
    silkDeep: '#56857c',
    silkDark: '#163b35',
    pageBg: '#f6fbfa',
    pageBgAlt: '#e6f1ee',
    cardBg: '#ffffff',
    ink: '#173e37',
    inkSoft: '#456b64',
    accent: '#cfa450',
    accentSoft: '#ebd39e',
    border: '#cfe0dc',
    ribbonLight: '#f9fdfc',
    ribbonMid: '#e6f0ee',
    ribbonDark: '#b8cfca',
    glow: 'rgba(86, 133, 124, 0.3)',
  },
};

export const SILK_PALETTE_LIST: SilkPalette[] = Object.values(SILK_PALETTES);
