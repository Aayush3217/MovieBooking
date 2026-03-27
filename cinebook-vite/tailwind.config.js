/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Bebas Neue'", 'sans-serif'],
        sans:    ["'DM Sans'",    'sans-serif'],
      },
      colors: {
        dark: {
          900: '#07070d',
          800: '#0e0e18',
          700: '#131320',
          600: '#1a1a2e',
          500: '#22223a',
          400: '#2e2e4a',
          300: '#3a3a5c',
        },
        gold:  { DEFAULT: '#e8b84b', light: '#f5cc6e', dark: '#c99b30' },
        flame: { DEFAULT: '#ff6b35' },
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition:  '200% 0' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.4s ease forwards',
        'shimmer': 'shimmer 1.5s infinite',
      },
      boxShadow: {
        gold: '0 0 24px rgba(232,184,75,0.2)',
        card: '0 8px 32px rgba(0,0,0,0.5)',
      },
    },
  },
  plugins: [],
}
