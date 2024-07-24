import { ReactNode } from 'react';
import styles from './index.module.css';
import classNames from 'classnames';

export interface TextProps {
  children: ReactNode;
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';
  additionalClasses?: string;
}

const variantClassMap: Record<NonNullable<TextProps['variant']>, string> = {
  h1: styles.h1,
  h2: styles.h2,
  h3: styles.h3,
  h4: styles.h4,
  h5: styles.h5,
  h6: styles.h6,
  p: styles.p,
  span: styles.span,
};

export const Text = ({ children, variant = 'p', additionalClasses }: TextProps) => {
  const Tag = variant as keyof JSX.IntrinsicElements;
  const combinedClassNames = classNames(styles.container, variantClassMap[variant], additionalClasses);

  return <Tag className={combinedClassNames}>{children}</Tag>;
};
