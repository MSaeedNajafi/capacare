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
