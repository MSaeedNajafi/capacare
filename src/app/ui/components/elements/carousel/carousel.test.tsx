import { Carousel } from './carousel';
import { render } from '@testing-library/react';

fdescribe('Carousel', () => {
  it('should have no slides if none are provided', () => {
    const { getByTestId } = render(<Carousel slides={[]} />);
  });
});
