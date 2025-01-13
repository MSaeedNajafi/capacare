import { render, screen } from '@testing-library/react';
import { Text } from './index';
import styles from './text.module.scss';
import '@testing-library/jest-dom';

describe('Text', () => {
  test('renders with default props', () => {
    render(<Text>Hello World</Text>);
    const element = screen.getByText('Hello World');
    expect(element.tagName).toBe('P');
    expect(element).toHaveClass(styles.p);
  });

  test('applies variant classes correctly', () => {
    const variants = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span', 'subText', 'btnText', 'blockquote'] as const;

    variants.forEach((variant) => {
      const { container } = render(<Text variant={variant}>Text</Text>);
      const expectedTag = variant === 'subText' || variant === 'btnText' ? 'P' : variant.toUpperCase();
      expect(container.firstChild?.nodeName).toBe(expectedTag);
      const expectedClass = styles[variant === 'subText' ? 'subtitle' : variant === 'btnText' ? 'button' : variant];
      expect(container.firstChild).toHaveClass(expectedClass);
    });
  });

  test('applies line clamp classes', () => {
    const { container } = render(<Text lineClamp={2}>Text</Text>);
    expect(container.firstChild).toHaveClass(styles.lineClamp2);
  });

  test('handles word highlighting', () => {
    render(<Text highlightWordsFromEnd={2}>This is some highlighted text</Text>);

    expect(screen.getByText('This is some')).toBeInTheDocument();
    const highlightedWords = screen.getByText('highlighted text');
    expect(highlightedWords).toHaveClass('text-primary-500');
  });

  test('applies custom className and style', () => {
    const customClass = 'custom-class';
    const customStyle = { color: 'red' };

    const { container } = render(
      <Text className={customClass} style={customStyle}>
        Text
      </Text>,
    );

    expect(container.firstChild).toHaveClass(customClass);
    expect(container.firstChild).toHaveStyle(customStyle);
  });

  test('handles non-string children without highlighting', () => {
    const { container } = render(
      <Text highlightWordsFromEnd={2}>
        <span>Child element</span>
      </Text>,
    );

    expect(container.querySelector('span')).toBeInTheDocument();
    expect(container.querySelector('.text-primary-500')).not.toBeInTheDocument();
  });

  test('handles empty string for text content', () => {
    const { container } = render(<Text highlightWordsFromEnd={2}>{''}</Text>);
    expect(container.textContent).toBe('');
  });
});
