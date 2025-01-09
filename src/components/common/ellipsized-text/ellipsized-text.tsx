/**
 * A text component that clamps content to a specified number of lines and adds ellipsis.
 * Wraps the base Text component with webkit line clamping styles.
 * Props: children (string content), linesToClamp (number), variant (optional TextVariant)
 */

import { Text } from '@/components/common/text';
import { TextVariants } from '@/lib/common-types/text';
import { CSSProperties } from 'react';

type EllipsizedTextProps = {
  children: string;
  linesToClamp: number;
  variant?: TextVariants;
};

export const EllipsizedText = ({ children, linesToClamp, variant = 'p' }: EllipsizedTextProps) => {
  const styles: CSSProperties = {
    WebkitLineClamp: linesToClamp,
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  };

  return (
    <Text className="max-h-full overflow-hidden text-ellipsis" style={styles} variant={variant}>
      {children}
    </Text>
  );
};
