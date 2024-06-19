import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/pages/**/*.{js,ts,jsx,tsx,mdx}', './src/components/**/*.{js,ts,jsx,tsx,mdx}', './src/app/**/*.{js,ts,jsx,tsx,mdx}'],
  // Anything placed directly under theme will overwrite/replace the default.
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
        logoColorGreen: '#8ec343',
        bgColorBlack: '#2a373c',
        customRed: '#F13E4B',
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
  plugins: [],
};
export default config;
