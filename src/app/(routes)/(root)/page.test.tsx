import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Home from './page';

describe('Home Page', () => {
  it('renders a text "Home Page"', async () => {
    render(await Home());
    expect(await screen.findByText('Home Page')).toBeInTheDocument();
  });
});
