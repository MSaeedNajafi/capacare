import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import News from './page';

describe('News Page', () => {
  it('renders a text "News Page"', () => {
    render(<News />);
    expect(screen.getByText('News Page')).toBeInTheDocument();
  });
});
