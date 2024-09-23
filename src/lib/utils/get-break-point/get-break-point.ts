import defaultTheme from 'tailwindcss/defaultTheme';

type Screens = keyof typeof defaultTheme.screens;

export const getBreakpoint = (breakPoint: Screens) => {
  return parseInt(defaultTheme.screens[breakPoint]);
};
