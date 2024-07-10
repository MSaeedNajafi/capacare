import React, { ReactNode } from 'react';
import styles from './index.module.css';
import classNames from 'classnames';
import { Title } from '@/ui/components/elements/title';

export interface TextProps {
  children: ReactNode;
  variant: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'subtitle1' | 'subtitle2' | 'body1' | 'body2' | 'button' | 'caption' | 'overline';
  asSpan?: boolean;
  additionalClasses?: string;
}

export const Text: React.FC<TextProps> = ({ children, variant, asSpan = false, additionalClasses }) => {
  const getClassNames = (variant: TextProps['variant']) => {
    switch (variant) {
      case 'h1':
        return styles.h1;
      case 'h2':
        return styles.h2;
      case 'h3':
        return styles.h3;
      case 'h4':
        return styles.h4;
      case 'h5':
        return styles.h5;
      case 'h6':
        return styles.h6;
      case 'subtitle1':
        return styles.subtitle1;
      case 'subtitle2':
        return styles.subtitle2;
      case 'body1':
        return styles.body1;
      case 'body2':
        return styles.body2;
      case 'button':
        return styles.button;
      case 'caption':
        return styles.caption;
      case 'overline':
        return styles.overline;
      default:
        return '';
    }
  };

  const getTag = (variant: TextProps['variant']) => {
    if (asSpan) return 'span';
    switch (variant) {
      case 'h1':
      case 'h2':
      case 'h3':
      case 'h4':
      case 'h5':
      case 'h6':
        return variant;
      default:
        return 'p';
    }
  };

  const Tag = getTag(variant) as keyof JSX.IntrinsicElements;
  const combinedClassNames = classNames(getClassNames(variant), additionalClasses);

  if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(variant)) {
    return <Title text={children as string} level={parseInt(variant[1]) as 1 | 2 | 3 | 4 | 5 | 6} classnames={combinedClassNames} />;
  }

  if (asSpan) {
    return <span className={combinedClassNames}>{children}</span>;
  }

  return <Tag className={combinedClassNames}>{children}</Tag>;
};
