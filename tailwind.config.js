const colors = require('tailwindcss/colors');

const colorScopes = require('./constants/colorScope.json');
const brandColors = { ...colorScopes };

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}', './styles/**/*.{js,ts,jsx,tsx}'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      black: colors.black,
      white: colors.white,
      ...brandColors,
    },
    fontFamily: {}, // Removing default Tailwind CSS fonts
    extend: {},
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
};
