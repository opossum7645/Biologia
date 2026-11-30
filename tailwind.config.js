/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: v('bg'),
        surface: v('surface'),
        surface2: v('surface2'),
        ink: v('ink'),
        muted: v('muted'),
        line: v('line'),
        accent: v('accent'),
        accentInk: v('accent-ink'),
        amber: v('amber'),
        danger: v('danger'),
        ok: v('ok'),
        navy: '#101B2D',
        deep: '#172941',
        teal: '#35B8AA',
      },
      fontFamily: { sans: ['"Inter Variable"', 'Inter', 'Manrope', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'] },
      screens: { xs: '375px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px' },
      borderRadius: { xl2: '1.25rem' },
      opacity: { 8: '0.08', 12: '0.12', 14: '0.14' },
      boxShadow: { card: '0 1px 2px rgb(16 27 45 / .05), 0 8px 24px -12px rgb(16 27 45 / .18)' },
    },
  },
  plugins: [],
}
