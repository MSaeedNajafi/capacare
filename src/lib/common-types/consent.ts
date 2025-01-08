export type ConsentCategory = 'necessary' | 'functional' | 'recaptcha' | 'payment';

export type ConsentPreferences = {
  [K in ConsentCategory]: boolean;
};

export interface CookieCategoryInfo {
  title: string;
  description: string;
  required?: boolean;
}

export type CookieCategories = {
  [K in ConsentCategory]: CookieCategoryInfo;
};

export const isValidCategory = (category: string): category is ConsentCategory => {
  return ['necessary', 'functional', 'recaptcha', 'payment'].includes(category);
};

export const isValidPreferences = (data: unknown): data is ConsentPreferences => {
  if (typeof data !== 'object' || data === null) return false;

  const validCategories: ConsentCategory[] = ['necessary', 'functional', 'recaptcha', 'payment'];

  return validCategories.every((category) => typeof (data as Record<string, unknown>)[category] === 'boolean');
};
