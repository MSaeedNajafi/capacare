import type { Config } from 'tailwindcss';
// tailwind.config.js
const { nextui } = require('@nextui-org/react');

// import { theme } from './src/app/ui/theme.js';
type FontSizeType = Record<string, [string, { letterSpacing: string; lineHeight: string }]>;

const CCdesignTokens: Config['theme'] & { fontSize: FontSizeType } = {
  colors: {
    primary: {
      DEFAULT: '#cf171b',
      50: '#ffe4e6',
      100: '#fcb8ba',
      200: '#f48b8e',
      300: '#ee5d62',
      400: '#e83035',
      500: '#cf171b',
      600: '#a21014',
      700: '#74090e',
      800: '#480406',
      900: '#1f0000',
    },
    secondary: {
      DEFAULT: '#7dae38',
      50: '#f0fbe3',
      100: '#daedc0',
      200: '#c4e09d',
      300: '#aed377',
      400: '#96c751',
      500: '#7dae38',
      600: '#60872b',
      700: '#44601c',
      800: '#283a0e',
      900: '#0b1400',
    },
  },
  fontSize: {
    xs: ['0.8rem', { letterSpacing: '0.02em', lineHeight: '1.3em' }],
    sm: ['1rem', { letterSpacing: '0.02em', lineHeight: '1.3em' }],
    base: ['1.18rem', { letterSpacing: '0.02em', lineHeight: '1.3em' }],
    lg: ['1.4rem', { letterSpacing: '0.02em', lineHeight: '1.3em' }],
    xl: ['2rem', { letterSpacing: '0.02em', lineHeight: '1.3em' }],
    '2xl': ['3rem', { letterSpacing: '0.02em', lineHeight: '1.3em' }],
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
};

/** @type {import('tailwindcss').Config} */
const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    // Anything placed directly under extend will add to the default.
    extend: {
      ...CCdesignTokens,
    },
  },
  darkMode: 'class',
  plugins: [
    nextui({
      themes: {
        light: {
          layout: {},
          colors: {},
        },
        dark: {
          layout: {},
          colors: {},
        },
        capacareTheme: {
          extend: 'light', // <- inherit default values from dark theme
          colors: {
            ...CCdesignTokens.colors,
          },
          layout: {
            disabledOpacity: '0.3',
            dividerWeight: '1px', // h-divider the default height applied to the divider component
            fontSize: {
              tiny: CCdesignTokens.fontSize.xs[0], // text-tiny
              small: CCdesignTokens.fontSize.sm[0], // text-small
              medium: CCdesignTokens.fontSize.base[0], // text-medium
              large: CCdesignTokens.fontSize.lg[0], // text-large
            },
            lineHeight: {
              tiny: CCdesignTokens.fontSize.xs[1].lineHeight, // line-height for text-tiny
              small: CCdesignTokens.fontSize.sm[1].lineHeight, // line-height for text-small
              medium: CCdesignTokens.fontSize.base[1].lineHeight, // line-height for text-medium
              large: CCdesignTokens.fontSize.lg[1].lineHeight, // line-height for text-large
            },
            radius: {
              small: '8px', // rounded-small
              medium: '12px', // rounded-medium
              large: '14px', // rounded-large
            },
            borderWidth: {
              small: '1px', // border-small
              medium: '2px', // border-medium (default)
              large: '3px', // border-large
            },
          },
        },
      },
    }),
  ],
};
export default config;
