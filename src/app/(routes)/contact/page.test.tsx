import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Contact from './page';

describe('Contact Page', () => {
  it('renders a text "Contact Page"', () => {
    render(<Contact />);
    expect(screen.getByText('Contact Page')).toBeInTheDocument();
  });
});
