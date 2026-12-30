/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        indigoRoyal: {
          950: '#071530',
          900: '#0c214a',
          800: '#133168',
          700: '#1e4285',
        },
        magentaRoyal: {
          DEFAULT: '#9d174d',
          dark: '#7c103b',
          soft: '#be185d',
        },
        saffron: {
          DEFAULT: '#e07a16',
          gold: '#d4942a',
          light: '#f5be5b',
        },
        cream: {
          50: '#fffaf0',
          100: '#fdf0d9',
          200: '#fae0be',
          peach: '#f8be9b',
        },
        parchment: {
          light: '#f5e6c8',
          mid: '#e8cfa0',
          dark: '#c9a66b',
        },
      },
      fontFamily: {
        hindiDisplay: ['"Yatra One"', '"Rozha One"', '"Noto Serif Devanagari"', 'serif'],
        hindiBody: ['"Noto Serif Devanagari"', '"Tiro Devanagari Hindi"', 'serif'],
        englishDisplay: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        coutureSerif: ['"Italiana"', '"Cinzel"', '"Cormorant Garamond"', 'serif'],
        coutureScript: ['"Pinyon Script"', '"Great Vibes"', 'cursive'],
        englishScript: ['"Great Vibes"', '"Cormorant Garamond"', 'cursive'],
        royalSerif: ['"Cinzel"', '"Cormorant Garamond"', 'serif'],
        englishBody: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        scroll: '0 22px 50px -15px rgba(42, 24, 10, 0.45)',
        card: '0 18px 40px -16px rgba(124, 16, 59, 0.22)',
        gold: '0 10px 30px -10px rgba(212, 148, 42, 0.35)',
      },
    },
  },
  plugins: [],
};
