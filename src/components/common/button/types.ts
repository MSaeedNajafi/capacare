import { BorderRadius, ComponentSize, CustomColor, IconSize } from '@/lib/utils/design-tokens/design-tokens';

interface BaseButtonProps {
  children: React.ReactNode;
  className?: string;
  color?: CustomColor;
  disabled?: boolean;
  endContentIcon?: React.ReactNode;
  iconSize?: IconSize;
  isDonateButton?: boolean;
  isIconOnly?: boolean;
  isLoading?: boolean;
  onClick?: () => void;
  radius?: BorderRadius;
  size?: ComponentSize;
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
