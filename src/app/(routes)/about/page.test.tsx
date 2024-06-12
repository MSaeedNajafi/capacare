import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import About from './page';

describe('Root page', () => {
  it('renders a text "About"', () => {
    render(<About />);
    expect(screen.getByText('About...')).toBeInTheDocument();
  });
});
