import { ReactNode } from 'react';
import styles from './text.module.scss';
import classNames from 'classnames';

export type HeadingLevels = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
export type TextVariant = HeadingLevels | 'p' | 'span' | 'subText' | 'btnText';
export type LineClamp = 1 | 2 | 3 | 4 | 5 | 6;

export interface TextProps {
  children: ReactNode;
  variant?: TextVariant;
  className?: string;
  lineClamp?: LineClamp;
}

const variantClassMap: Record<TextVariant, string> = {
  h1: styles.h1,
  h2: styles.h2,
  h3: styles.h3,
  h4: styles.h4,
  h5: styles.h5,
  h6: styles.h6,
  p: styles.p,
  span: styles.span,
  subText: styles.subtitle,
  btnText: styles.button,
};

const lineClampClassMap: Record<LineClamp, string> = {
  1: styles.lineClamp1,
  2: styles.lineClamp2,
  3: styles.lineClamp3,
  4: styles.lineClamp4,
  5: styles.lineClamp5,
  6: styles.lineClamp6,
};

export const Text = ({ children, variant = 'p', className, lineClamp }: TextProps) => {
  const Tag = variant === 'subText' || variant === 'btnText' ? 'p' : variant;

  const combinedClassNames = classNames(variantClassMap[variant], lineClamp && lineClampClassMap[lineClamp], className);

  return <Tag className={combinedClassNames}>{children}</Tag>;
};
