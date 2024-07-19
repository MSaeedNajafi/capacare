import { ReactNode } from 'react';
import styles from './index.module.css';
import classNames from 'classnames';

export interface TextProps {
  children: ReactNode;
  variant: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p';
  asSpan?: boolean;
  additionalClasses?: string;
}

const variantClassMap: Record<TextProps['variant'], string> = {
  h1: styles.h1,
  h2: styles.h2,
  h3: styles.h3,
  h4: styles.h4,
  h5: styles.h5,
  h6: styles.h6,
  p: '',
};

export const Text: React.FC<TextProps> = ({ children, variant, asSpan = false, additionalClasses }) => {
  const Tag = asSpan ? 'span' : variant === 'p' ? 'p' : (variant as keyof JSX.IntrinsicElements);
  const combinedClassNames = classNames(variantClassMap[variant], additionalClasses);

  return <Tag className={combinedClassNames}>{children}</Tag>;
};
