/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#FF6B00',
          'orange-dim': '#CC5500',
          'orange-glow': '#FF8C33',
        },
        surface: {
          900: '#0A0A0B',
          800: '#111114',
          700: '#18181C',
          600: '#1F1F25',
          500: '#26262E',
          400: '#2E2E38',
        },
        zinc: {
          400: '#A1A1AA',
          300: '#D4D4D8',
        }
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      backgroundImage: {
        'grid-pattern': `linear-gradient(rgba(255,107,0,0.04) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(255,107,0,0.04) 1px, transparent 1px)`,
        'hero-gradient': 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(255,107,0,0.15) 0%, transparent 70%)',
        'card-gradient': 'linear-gradient(135deg, rgba(255,107,0,0.05) 0%, transparent 60%)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
      boxShadow: {
        'orange-sm': '0 0 12px rgba(255,107,0,0.25)',
        'orange-md': '0 0 24px rgba(255,107,0,0.35)',
        'orange-lg': '0 0 48px rgba(255,107,0,0.3)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
      },
      animation: {
        'pulse-orange': 'pulse-orange 2s ease-in-out infinite',
        'slide-up': 'slide-up 0.5s ease-out',
        'fade-in': 'fade-in 0.4s ease-out',
        'shimmer': 'shimmer 1.5s infinite',
      },
      keyframes: {
        'pulse-orange': {
          '0%, 100%': { boxShadow: '0 0 12px rgba(255,107,0,0.25)' },
          '50%': { boxShadow: '0 0 28px rgba(255,107,0,0.5)' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
