/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF6F0',
        cream: '#F3ECE1',
        maroon: {
          DEFAULT: '#4A0E17',
          dark: '#2D070D',
          light: '#6D1D28',
        },
        gold: {
          DEFAULT: '#C69C46',
          light: '#E3C27A',
          dark: '#9E782B',
        },
        charcoal: '#241E1C',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
