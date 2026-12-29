/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cinzel"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        vault: {
          obsidian: '#070a12',
          surface: '#0e1422',
          recessed: '#0a0f1c',
          elevated: '#141d31',
          gold: '#d4af5f',
          'gold-dim': '#a9873e',
          vellum: '#f6f2e8',
          folio: '#fffdf7',
          ink: '#171e2b',
        },
      },
      boxShadow: {
        vault: '0 14px 36px -18px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(212, 175, 95, 0.14)',
        parchment: '0 12px 28px -18px rgba(23, 30, 43, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.85)',
      },
    },
  },
  plugins: [],
};
