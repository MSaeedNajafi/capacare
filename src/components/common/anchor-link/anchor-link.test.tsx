import { render, screen } from '@testing-library/react';
import { AnchorLink } from './index';

jest.mock('next/link', () => {
  // eslint-disable-next-line react/display-name
  return ({ children, ...props }: any) => {
    return <a {...props}>{children}</a>;
  };
});

describe('AnchorLink Component', () => {
  // Test basic internal link rendering
  describe('Internal Links', () => {
    it('renders an internal link with correct base properties', () => {
      render(
        <AnchorLink href="/about" isExternal={false}>
          About Page
        </AnchorLink>,
      );

      const link = screen.getByText('About Page');

      // Verify link properties
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', '/about');
      expect(link).toHaveAttribute('target', '_self');
      expect(link).not.toHaveAttribute('rel');
    });

    it('applies default styling classes to internal links', () => {
      render(
        <AnchorLink href="/contact" isExternal={false}>
          Contact Us
        </AnchorLink>,
      );

      const link = screen.getByText('Contact Us');

      // Verify base styling classes
      expect(link).toHaveClass('inline-flex', 'underline', 'text-success-600', 'hover:no-underline', 'hover:text-success-700', 'transition-all');
    });

    it('accepts and applies additional custom classes', () => {
      const customClass = 'custom-test-class';

      render(
        <AnchorLink href="/products" isExternal={false} className={customClass}>
          Products
        </AnchorLink>,
      );

      const link = screen.getByText('Products');
      expect(link).toHaveClass(customClass);
    });
  });

  // Test external link features
  describe('External Links', () => {
    it('renders an external link with correct security attributes', () => {
      render(
        <AnchorLink href="https://example.com" isExternal={true}>
          External Site
        </AnchorLink>,
      );

      const link = screen.getByText('External Site');

      // Verify external link security attributes
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    it('applies correct alignment class for external links', () => {
      render(
        <AnchorLink href="https://example.com" isExternal={true}>
          External Link
        </AnchorLink>,
      );

      const link = screen.getByText('External Link');
      expect(link).toHaveClass('items-center');
    });
  });

  // Test content editability
  describe('Content Editability', () => {
    it('supports contentEditable property when specified', () => {
      render(
        <AnchorLink href="/editable" isExternal={false} contentEditable={true}>
          Editable Content
        </AnchorLink>,
      );

      const link = screen.getByText('Editable Content');
      expect(link).toHaveAttribute('contentEditable', 'true');
    });
  });

  // Test edge cases
  describe('Edge Cases', () => {
    it('handles empty children gracefully', () => {
      render(
        <AnchorLink href="/empty" isExternal={false}>
          {''}
        </AnchorLink>,
      );

      // Verify link exists even with empty content
      const link = document.querySelector('a');
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', '/empty');
    });

    it('handles undefined className properly', () => {
      render(
        <AnchorLink href="/test" isExternal={false}>
          Test Link
        </AnchorLink>,
      );

      const link = screen.getByText('Test Link');
      expect(link).toHaveClass('inline-flex'); // Should still have base classes
    });
  });
});
