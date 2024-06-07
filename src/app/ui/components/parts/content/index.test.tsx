import { render } from '@testing-library/react';
import Constructor, { Props } from './index';

describe('Constructor component', () => {
  it('renders title, image, description, and content when provided', () => {
    const props: Props = {
      title: 'Test Title',
      description: 'Test Description',
      content: 'Test Content',
      imageURL: 'https://example.com/image.jpg',
    };

    const { getByText, getByAltText } = render(<Constructor {...props} />);

    // Check if the title is rendered
    expect(getByText('Test Title')).toBeInTheDocument();

    // Check if the image is rendered
    expect(getByAltText('alternative text for image')).toBeInTheDocument();
    expect(getByAltText('alternative text for image').getAttribute('src')).toBe(props.imageURL);

    // Check if the description is rendered
    expect(getByText('Test Description')).toBeInTheDocument();

    // Check if the content is rendered
    expect(getByText('Test Content')).toBeInTheDocument();
  });

  it('renders only title when other props are not provided', () => {
    const props: Props = {
      title: 'Only Title',
    };

    const { getByText, queryByAltText, queryByText } = render(<Constructor {...props} />);

    // Check if the title is rendered
    expect(getByText('Only Title')).toBeInTheDocument();

    // Check that image, description, and content are not rendered
    expect(queryByAltText('alternative text for image')).not.toBeInTheDocument();
    expect(queryByText('Test Description')).not.toBeInTheDocument();
    expect(queryByText('Test Content')).not.toBeInTheDocument();
  });

  it('renders an empty article when no props are provided', () => {
    const props: Props = {};

    const { container } = render(<Constructor {...props} />);

    // Check that the article is empty
    expect(container.querySelector('article')).toBeEmptyDOMElement();
  });
});
