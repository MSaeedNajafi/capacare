import { render } from '@testing-library/react';
import { EllipsizedText } from './ellipsized-text';

jest.mock('@/components/common/text', () => ({
  Text: ({ children, style, className, variant }: any) => (
    <div data-testid="text" data-variant={variant} className={className} style={style}>
      {children}
    </div>
  ),
}));

describe('EllipsizedText', () => {
  test('applies correct clamping styles', () => {
    const { getByTestId } = render(<EllipsizedText linesToClamp={2}>Test content</EllipsizedText>);

    const text = getByTestId('text');
    const expectedStyles = {
      WebkitLineClamp: 2,
      display: '-webkit-box',
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden',
    };

    Object.entries(expectedStyles).forEach(([property, value]) => {
      expect(text.style[property as any]).toBe(String(value));
    });
  });

  test('passes variant prop', () => {
    const { getByTestId } = render(
      <EllipsizedText linesToClamp={2} variant="h1">
        Test content
      </EllipsizedText>,
    );
    expect(getByTestId('text')).toHaveAttribute('data-variant', 'h1');
  });

  test('uses default variant', () => {
    const { getByTestId } = render(<EllipsizedText linesToClamp={2}>Test content</EllipsizedText>);
    expect(getByTestId('text')).toHaveAttribute('data-variant', 'p');
  });
});
