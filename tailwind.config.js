/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0a0a0a', 900: '#0d0d0d', 800: '#141414', 700: '#1c1c1c', 600: '#262626' },
        gold: { DEFAULT: '#d4af37', light: '#f1d88b', dark: '#a8862a', muted: '#bfa56a' },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Montserrat"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { luxe: '0.3em' },
      keyframes: {
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        kenburns: { '0%': { transform: 'scale(1)' }, '100%': { transform: 'scale(1.12)' } },
      },
      animation: {
        floaty: 'floaty 3s ease-in-out infinite',
        shimmer: 'shimmer 4s linear infinite',
        kenburns: 'kenburns 20s ease-out infinite alternate',
      },
    },
  },
  plugins: [],
}
