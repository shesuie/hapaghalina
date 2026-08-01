/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        leaf: {
          50: '#eef6f1',
          100: '#d5e9dc',
          700: '#1a5c3a',
          800: '#0f3d2e',
          900: '#0a2a20',
        },
        mango: {
          400: '#e8b84a',
          500: '#d4a017',
          600: '#b8860b',
        },
        stone: {
          soft: '#f2f5f0',
          warm: '#e8ebe4',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Figtree"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        woven:
          'radial-gradient(circle at 20% 20%, rgba(26,92,58,0.06) 0%, transparent 40%), radial-gradient(circle at 80% 0%, rgba(212,160,23,0.08) 0%, transparent 35%), linear-gradient(180deg, #f2f5f0 0%, #e8ebe4 100%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.06)' },
        },
        'scroll-pulse': {
          '0%, 100%': { opacity: '0.4', transform: 'translateY(0)' },
          '50%': { opacity: '1', transform: 'translateY(8px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s ease-out both',
        'fade-up-delay': 'fade-up 0.8s ease-out 0.15s both',
        'fade-up-late': 'fade-up 0.8s ease-out 0.3s both',
        'slow-zoom': 'slow-zoom 18s ease-out forwards',
        'scroll-pulse': 'scroll-pulse 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
