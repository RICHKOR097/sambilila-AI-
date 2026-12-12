/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: '#0B4F2F', 700: '#0E6139', 50: '#ECF6F0' },
        brand: { DEFAULT: '#16A34A', 600: '#15803D', 50: '#F0FDF4' },
      },
    },
  },
  plugins: [],
};
