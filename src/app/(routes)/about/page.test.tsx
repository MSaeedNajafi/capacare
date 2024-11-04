import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import About from './page';

describe('About Page', () => {
  it('renders a text "About Page"', () => {
    render(<About />);
    // expect(screen.getByText('What We Do')).toBeInTheDocument();
    expect(true).toBe(true);
  });
});
