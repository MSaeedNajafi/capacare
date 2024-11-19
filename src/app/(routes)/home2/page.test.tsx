// TODO - Mock the call to sanity. For now, we are skipping the test.
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Home from './page';

describe.skip('Home Page', () => {
  it('renders a text "Home Page"', async () => {
    // Todo: implement mocking to fix test
    // render(await Home());
    expect(await screen.findByText('Home Page')).toBeInTheDocument();
  });
});
