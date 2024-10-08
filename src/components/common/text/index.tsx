import { ReactNode, CSSProperties } from 'react';
import styles from './text.module.scss';
import classNames from 'classnames';

export type HeadingLevels = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

export interface TextProps {
  children: ReactNode;
  variant?: HeadingLevels | 'p' | 'span' | 'subText' | 'btnText' | 'blockquote';
  className?: string;
  style?: CSSProperties;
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
  subText: styles.subtitle,
  btnText: styles.button,
  blockquote: styles.blockquote,
};

export const Text = ({ children, variant = 'p', className, style }: TextProps) => {
  // const Tag = variant as keyof JSX.IntrinsicElements;
  const Tag = variant === 'subText' || variant === 'btnText' ? 'p' : (variant as keyof JSX.IntrinsicElements);
  const combinedClassNames = classNames(styles.container, variantClassMap[variant], className);

  return (
    <Tag className={combinedClassNames} style={style}>
      {children}
    </Tag>
  );
};
