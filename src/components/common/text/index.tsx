import { TextVariants } from '@/lib/common-types/text';
import classNames from 'classnames';
import { CSSProperties, ReactNode } from 'react';
import styles from './text.module.scss';

export type LineClamp = 1 | 2 | 3 | 4 | 5 | 6;

export interface TextProps {
  children: ReactNode;
  className?: string;
  lineClamp?: LineClamp;
  variant?: TextVariants;
  style?: CSSProperties;
}

const variantClassMap: Record<TextVariants, string> = {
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
  blockquote: styles.blockquote,
};

const lineClampClassMap: Record<LineClamp, string> = {
  1: styles.lineClamp1,
  2: styles.lineClamp2,
  3: styles.lineClamp3,
  4: styles.lineClamp4,
  5: styles.lineClamp5,
  6: styles.lineClamp6,
};

export const Text = ({ children, variant = 'p', className, lineClamp, style }: TextProps) => {
  const Tag = variant === 'subText' || variant === 'btnText' ? 'p' : variant;

  const combinedClassNames = classNames(variantClassMap[variant], lineClamp && lineClampClassMap[lineClamp], className);

  return (
    <Tag style={style} className={combinedClassNames}>
      {children}
    </Tag>
  );
};
