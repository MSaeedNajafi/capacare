import type { Config } from 'tailwindcss';
// tailwind.config.js
const { nextui } = require('@nextui-org/react');

// import { theme } from './src/app/ui/theme.js';

/** @type {import('tailwindcss').Config} */
const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    fontFamily: {
      khula: ['var(--font-khula)'],
    },
    fontWeight: {
      light: '300',
      regular: '400',
      'semi-bold': '600',
      bold: '700',
      'extra-bold': '800',
    },
    // Anything placed directly under extend will add to the default.
    extend: {
      // TODO: Move colors up to theme object. We need to add all our theme colors in the colors object.
      colors: {
        logoColorRed: '#e72429',
        logoColorGreen: '#e72429',
        bgColorBlack: '#2a373c',
      },
      spacing: {
        'basic-padding': '24px',
        '1': '3px',
        '2': '4px',
        '3': '6px',
        '4': '8px',
        '5': '12px',
        '6': '16px',
        '7': '24px',
      },
    },
  },
  darkMode: 'class',
  plugins: [nextui()],
};
export default config;
