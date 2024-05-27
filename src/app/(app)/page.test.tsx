import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Root from './page';

describe('Root page', () => {
  it('renders a text "Root"', () => {
    render(<Root />);
    expect(screen.getByText('Root')).toBeInTheDocument();
  });
});
