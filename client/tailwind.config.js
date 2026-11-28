/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#FDFBF8',
          100: '#F7F1E9',
          200: '#EADFD1',
          300: '#D8C5AE',
        },
        terracotta: {
          600: '#9B4432',
          700: '#7D3325',
          800: '#5E241A',
          900: '#441812',
          950: '#290E0A',
        },
        gold: {
          300: '#F2DFC2',
          400: '#E2C28E',
          500: '#CFA365',
          600: '#A97A3D',
        },
        charcoal: {
          700: '#4A403C',
          800: '#332A27',
          900: '#211A18',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 40px -12px rgba(68, 24, 18, 0.14)',
        glow: '0 10px 30px -8px rgba(207, 163, 101, 0.38)',
      },
    },
  },
  plugins: [],
};
