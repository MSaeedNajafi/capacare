/**
 * A text component that applies a gradient color effect to its content.
 * Extends Text component with support for customizable gradient colors.
 * Takes a gradientColors prop as [startColor, endColor] tuple.
 */

import { CSSProperties } from 'react';
import classNames from 'classnames';
import styles from './gradient-text.module.scss';
import { Text, TextProps } from '../text';

interface GradientTextProps extends TextProps {
  gradientColors: [string, string];
}

export const GradientText = ({ children, variant = 'p', className, gradientColors, ...rest }: GradientTextProps) => {
  const gradientStyle: CSSProperties = gradientColors
    ? ({
        '--start-color': gradientColors[0],
        '--end-color': gradientColors[1],
      } as React.CSSProperties)
    : {};

  return (
    <Text
      variant={variant}
      className={classNames(styles.container, className, { [styles.gradientText]: gradientColors })}
      style={gradientStyle}
      {...rest}
    >
      {children}
    </Text>
  );
};
