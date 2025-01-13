/**
 * Text Component
 *
 * A flexible text component supporting multiple typography variants,
 * line clamping, and selective word highlighting.
 *
 * @component
 * @param {ReactNode} children - Text content
 * @param {TextVariants} [variant='p'] - Typography variant
 * @param {string} [className] - Additional CSS classes
 * @param {LineClamp} [lineClamp] - Number of lines before truncation
 * @param {CSSProperties} [style] - Inline styles
 * @param {number} [highlightWordsFromEnd=0] - Number of words to highlight from end
 */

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
  highlightWordsFromEnd?: number;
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

export const Text = ({ children, variant = 'p', className, lineClamp, style, highlightWordsFromEnd = 0 }: TextProps) => {
  const Tag = variant === 'subText' || variant === 'btnText' ? 'p' : variant;
  const combinedClassNames = classNames(variantClassMap[variant], lineClamp && lineClampClassMap[lineClamp], className);

  if (highlightWordsFromEnd > 0 && typeof children === 'string') {
    const words = children.split(' ');
    const normalWords = words.slice(0, -highlightWordsFromEnd);
    const highlightedWords = words.slice(-highlightWordsFromEnd);

    return (
      <Tag style={style} className={combinedClassNames}>
        {normalWords.length > 0 && `${normalWords.join(' ')} `}
        <span className="text-primary-500">{highlightedWords.join(' ')}</span>
      </Tag>
    );
  }

  return (
    <Tag style={style} className={combinedClassNames}>
      {children}
    </Tag>
  );
};
