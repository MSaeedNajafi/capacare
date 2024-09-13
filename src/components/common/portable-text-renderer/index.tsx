'use client';

import { PortableText, type PortableTextBlock } from '@portabletext/react';
import urlBuilder from '@sanity/image-url';
import { getImageDimensions } from '@sanity/asset-utils';
import Image from 'next/image';

type PortableTextRendererProps = {
  value: PortableTextBlock[];
  className?: string;
};

const components = {
  types: {
    accessibleImage: ({ value, isInline }) => {
      console.log('isInline :', isInline);
      console.log('value: ', value);
      const { width, height } = getImageDimensions(value.image);
      console.log('height :', height);
      console.log('width :', width);
      return <Image src={urlBuilder().image(value.image).width(width).height(height).fit('max').auto('format').url()} alt={value.alt} fill />;
    },
  },
};

export const PortableTextRenderer = ({ value, className }: PortableTextRendererProps) => {
  return <PortableText value={value} components={components} />;
};
