import { render } from '@testing-library/react';
import { GradientText } from './index';

jest.mock('../text', () => ({
  Text: ({ children, className, style, variant, ...rest }: any) => (
    <div data-testid="text" data-variant={variant} className={className} style={style} {...rest}>
      {children}
    </div>
  ),
}));

describe('GradientText', () => {
  test('applies gradient colors as CSS variables', () => {
    const { getByTestId } = render(<GradientText gradientColors={['#ff0000', '#0000ff']}>Test</GradientText>);

    const text = getByTestId('text');
    expect(text.style.getPropertyValue('--start-color')).toBe('#ff0000');
    expect(text.style.getPropertyValue('--end-color')).toBe('#0000ff');
  });

  test('combines custom className with gradient styles', () => {
    const { getByTestId } = render(
      <GradientText gradientColors={['#ff0000', '#0000ff']} className="custom-class">
        Test
      </GradientText>,
    );

    const text = getByTestId('text');
    expect(text.className).toContain('custom-class');
    expect(text.className).toContain('gradientText');
  });

  test('passes through additional props to Text component', () => {
    const { getByTestId } = render(
      <GradientText gradientColors={['#ff0000', '#0000ff']} data-custom="test">
        Test
      </GradientText>,
    );

    expect(getByTestId('text')).toHaveAttribute('data-custom', 'test');
  });
});
