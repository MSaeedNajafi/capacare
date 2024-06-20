// Content.test.tsx

import React from 'react';
import { render } from '@testing-library/react';
import { Content, ContentProps } from './index'; // Adjust the import path as per your project structure

describe('Content component', () => {
  const contentProps: ContentProps[] = [
    {
      title: 'Test Title 1',
      description: 'Test Description 1',
      imageURL: 'https://example.com/image1.jpg',
      content: 'Test content 1',
    },
    {
      title: 'Test Title 2',
      description: 'Test Description 2',
      imageURL: 'https://example.com/image2.jpg',
      content: 'Test content 2',
    },
  ];

  it('renders all content items correctly', () => {
    const { getByText, getAllByAltText } = render(<Content contentProps={contentProps} />);

    // Assert that each item's content is rendered
    contentProps.forEach((item) => {
      if (item.title) {
        expect(getByText(item.title)).toBeInTheDocument();
      }
      if (item.description) {
        expect(getByText(item.description)).toBeInTheDocument();
      }
      if (item.imageURL) {
        const images = getAllByAltText('alternative text for image');
        const foundImage = images.find((img) => img.getAttribute('src') === item.imageURL);
        expect(foundImage).toBeInTheDocument();
      }
      if (item.content) {
        expect(getByText(item.content, { exact: false })).toBeInTheDocument();
      }
    });
  });
});
