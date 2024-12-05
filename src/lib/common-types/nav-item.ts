export type NavItem = {
  label: string;
  url: string;
  isEnabled: boolean;
  children?: {
    label: string;
    url: string;
    isEnabled: boolean;
  }[];
};
