/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        void: {
          950: '#030407',
          900: '#060911',
          800: '#0D1322',
          700: '#151D33',
        },
        gold: {
          400: '#FCD34D',
          500: '#F59E0B',
          600: '#D4AF37',
          700: '#B48A1B',
        },
        rune: {
          emerald: '#00FF9D',
          crimson: '#FF2E55',
          azure: '#38BDF8',
          purple: '#C084FC',
          amber: '#F59E0B',
        }
      },
      fontFamily: {
        serif: ['Cinzel', 'Cinzel Decorative', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'radial-gradient': 'radial-gradient(circle at center, var(--tw-gradient-stops))',
        'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'rune-glow': 'runeGlow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        runeGlow: {
          '0%': { filter: 'drop-shadow(0 0 5px rgba(0, 255, 157, 0.4))' },
          '100%': { filter: 'drop-shadow(0 0 20px rgba(0, 255, 157, 0.9))' },
        }
      }
    },
  },
  plugins: [],
};
