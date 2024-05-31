import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/pages/**/*.{js,ts,jsx,tsx,mdx}', './src/components/**/*.{js,ts,jsx,tsx,mdx}', './src/app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        logoColorRed: '#e72429',
        logoColorGreen: '#8ec343',
        bgColorBlack: '#2a373c',
      },
      fontFamily: {
        sans: ['Khula', 'sans-serif'],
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
