import type { Config } from 'tailwindcss';
// tailwind.config.js
const { nextui } = require('@nextui-org/react');

// import { theme } from './src/app/ui/theme.js';

interface NextUITypes {
  fontSize: Record<string, [string, { letterSpacing: string; lineHeight: string }]>;
  borderRadius: Record<string, string>;
  borderWidth: Record<string, string>;
  divideWidth: Record<string, string>;
  colors: Record<string, string | Record<string, string>>;
}
const CCdesignTokens: NextUITypes & Config['theme'] = {
  colors: {
    default: '#cf171b', // seems like stuff like default accent color (?)
    background: 'white', // background of tabs...(?)
    foreground: '#52525b', // text (?)
    divider: 'rgba(17, 17, 17, 0.15)',
    focus: 'pink',
    content1: '#FFFFFF',
    content2: '#f4f4f5',
    content3: '#e4e4e7',
    content4: '#d4d4d8',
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
    customGray: '#999999',
    customTextColor: '#cecece',
    customRed: '#f13e4b',
    customGreyBgDisabled: '#d3d3d3',
    customGreyBorderDisabled: '#a0a0a0',
    customGreyTextDisabled: '#7d7d7d',
  },
  fontSize: {
    xs: ['0.8rem', { letterSpacing: '0.02em', lineHeight: '1.3em' }],
    sm: ['1rem', { letterSpacing: '0.02em', lineHeight: '1.3em' }],
    base: ['1.18rem', { letterSpacing: '0.02em', lineHeight: '1.3em' }],
    lg: ['1.4rem', { letterSpacing: '0.02em', lineHeight: '1.3em' }],
    xl: ['2rem', { letterSpacing: '0.02em', lineHeight: '1.3em' }],
    '2xl': ['2.18rem', { letterSpacing: '0.02em', lineHeight: '1.3em' }],
    '3xl': ['2.4rem', { letterSpacing: '0.02em', lineHeight: '1.3em' }],
    '4xl': ['3rem', { letterSpacing: '0.02em', lineHeight: '1.3em' }],
    '5xl': ['3.18rem', { letterSpacing: '0.02em', lineHeight: '1.3em' }],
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
  borderRadius: {
    none: '0',
    sm: '8px',
    DEFAULT: '12px',
    md: '12px',
    lg: '16px',
    full: '999px',
  },
  borderWidth: {
    '0': '0',
    '2': '2px',
    '3': '3px',
    '4': '4px',
    '6': '6px',
    '8': '8px',
    sm: '1px',
    DEFAULT: '2px',
    md: '2px',
    lg: '3px',
  },
  divideWidth: {
    DEFAULT: '1px',
  },
  screens: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
  fontFamily: {
    custom: ['ui-sans-serif', 'system-ui', 'sans-serif', 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji', 'sans-serif'],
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
            success: CCdesignTokens.colors.secondary,
            danger: CCdesignTokens.colors.primary,
          },
          layout: {
            disabledOpacity: '0.3',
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
            dividerWeight: CCdesignTokens.divideWidth.DEFAULT,
            radius: {
              small: CCdesignTokens.borderRadius.sm, // rounded-small
              medium: CCdesignTokens.borderRadius.DEFAULT, // rounded-medium
              large: CCdesignTokens.borderRadius.lg, // rounded-large
            },
            borderWidth: {
              small: CCdesignTokens.borderWidth.sm, // border-small
              medium: CCdesignTokens.borderWidth.DEFAULT, // border-medium (default)
              large: CCdesignTokens.borderWidth.lg, // border-large
            },
          },
        },
      },
    }),
  ],
};
export default config;
