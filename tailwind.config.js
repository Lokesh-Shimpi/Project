/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        maroon: '#6B0F1A',
        rose: '#C9485B',
        gold: '#D4A017',
        blush: '#F2A7BB',
        cream: '#FFF5E6',
        ivory: '#FAF0E6',
        petal: '#FFD6E0',
        deep: '#3D0C11',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        dancing: ['"Dancing Script"', 'cursive'],
        vibes: ['"Great Vibes"', 'cursive'],
        nunito: ['Nunito', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
