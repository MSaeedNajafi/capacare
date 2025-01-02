export type ConsentCategory = 'necessary' | 'functional' | 'recaptcha' | 'payment';

export interface ConsentPreferences {
  necessary: boolean;
  functional: boolean;
  recaptcha: boolean;
  payment: boolean;
}

export interface CookieCategoryInfo {
  title: string;
  description: string;
  required?: boolean;
}

export type CookieCategories = {
  [key in ConsentCategory]: CookieCategoryInfo;
};
