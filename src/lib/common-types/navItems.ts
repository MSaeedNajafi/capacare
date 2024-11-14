export type navItems = {
  label: string;
  url?: string;
  children?: {
    label: string;
    url: string;
  }[];
}[];
