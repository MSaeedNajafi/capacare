import { render, screen } from '@testing-library/react';
import { Section } from './index';
import '@testing-library/jest-dom';

describe('Section Component', () => {
  it('renders children correctly', () => {
    render(
      <Section>
        <div data-testid="child">Test Content</div>
      </Section>,
    );

    expect(screen.getByTestId('child')).toBeInTheDocument();
    expect(screen.getByTestId('child')).toHaveTextContent('Test Content');
  });

  it('renders with default props', () => {
    render(
      <Section>
        <div>Content</div>
      </Section>,
    );

    // Use getByTestId instead of getByRole since we're testing the main section element
    const section = screen.getByTestId('section');
    expect(section).toHaveClass('bg-background');
    expect(section).toHaveClass('text-background-foreground');
    expect(section).toHaveClass('py-16');
    expect(section).toHaveClass('md:py-40');
  });

  it('renders section title and subtitle correctly', () => {
    render(
      <Section
        sectionTitle="Main Title"
        sectionSubtitle="Subtitle Text"
        highlightWordsFromEnd={0} // Disable highlighting for this test
      >
        <div>Content</div>
      </Section>,
    );

    // Look for the text content within the Text component
    const titleElement = screen.getByText((content, element) => {
      return element?.tagName.toLowerCase() === 'p' && content.includes('Main Title');
    });
    const subtitleElement = screen.getByText('Subtitle Text');

    expect(titleElement).toBeInTheDocument();
    expect(subtitleElement).toBeInTheDocument();
  });

  it.each(['background', 'secondary', 'warning', 'danger'] as const)('applies correct background color class: %s', (color) => {
    render(
      <Section backgroundColor={color}>
        <div>Content</div>
      </Section>,
    );

    const section = screen.getByTestId('section');
    expect(section).toHaveClass(`bg-${color}`);
    expect(section).toHaveClass(`text-${color}-foreground`);
  });

  it('applies correct classes for top section', () => {
    render(
      <Section isTopSection sectionTitle="Top Title">
        <div>Content</div>
      </Section>,
    );

    const section = screen.getByTestId('section');
    expect(section).toHaveClass('py-2');
    expect(section).toHaveClass('md:py-16');

    const titleElement = screen.getByTestId('section-hgroup').querySelector('p');
    expect(titleElement).toBeInTheDocument();
    expect(titleElement).toHaveClass('mb-2');
    expect(titleElement).toHaveClass('lg:mb-4');
  });

  it('centers text when centerText is true', () => {
    render(
      <Section centerText sectionTitle="Centered Title">
        <div>Content</div>
      </Section>,
    );

    const hgroup = screen.getByTestId('section-hgroup');
    expect(hgroup).toHaveClass('text-center');
  });

  it('applies custom className to children wrapper', () => {
    render(
      <Section childrenClassName="custom-class">
        <div>Content</div>
      </Section>,
    );

    const childrenWrapper = screen.getByText('Content').parentElement;
    expect(childrenWrapper).toHaveClass('custom-class');
  });

  it('applies correct margin when section has title', () => {
    render(
      <Section sectionTitle="Title">
        <div>Content</div>
      </Section>,
    );

    const childrenWrapper = screen.getByText('Content').parentElement;
    expect(childrenWrapper).toHaveClass('mt-8');
    expect(childrenWrapper).toHaveClass('lg:mt-24');
  });

  it('renders with correct container classes', () => {
    render(
      <Section>
        <div>Content</div>
      </Section>,
    );

    const container = screen.getByTestId('section').firstElementChild;
    expect(container).toHaveClass('container');
    expect(container).toHaveClass('mx-auto');
    expect(container).toHaveClass('max-w-6xl');
  });
});
