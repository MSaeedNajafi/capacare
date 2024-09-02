import { ReactNode, CSSProperties } from 'react';
import classNames from 'classnames';
import styles from './index.module.scss';
import { Text, TextProps } from '../../elements/Text';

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
