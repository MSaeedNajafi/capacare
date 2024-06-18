import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Join from './page';

describe('Join us Page', () => {
  it('renders a text "Join us Page"', () => {
    render(<Join />);
    expect(screen.getByText('Join us Page')).toBeInTheDocument();
  });
});
