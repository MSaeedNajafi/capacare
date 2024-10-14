import { CustomButtonColor } from './enums';

interface BaseButtonProps {
  children: React.ReactNode;
  className?: string;
  color?: CustomButtonColor;
  disabled?: boolean;
  endContentIcon?: React.ReactNode;
  iconSize?: 'sm' | 'md' | 'lg';
  isDonateButton?: boolean;
  isIconOnly?: boolean;
  isLoading?: boolean;
  onClick?: () => void;
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  startContentIcon?: React.ReactNode;
}

interface LinkButtonProps extends BaseButtonProps {
  href: string;
  isLinkButton: true;
  target?: '_blank' | '_self' | '_parent' | '_top';
}

interface NonLinkButtonProps extends BaseButtonProps {
  href?: never;
  isLinkButton?: false;
  target?: never;
}

export type ButtonProps = NonLinkButtonProps | LinkButtonProps;
