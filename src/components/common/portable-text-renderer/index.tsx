'use client';

import { AnchorLink } from '@/components/common/anchor-link';
import { Text } from '@/components/common/text';
import { SanityImage } from '@/components/sanity-image';
import {
  PortableText,
  PortableTextComponentProps,
  PortableTextListComponent,
  PortableTextListItemComponent,
  PortableTextMarkComponentProps,
  type PortableTextBlock,
} from '@portabletext/react';

type PortableTextRendererProps = {
  value: PortableTextBlock[];
  className?: string;
};

type AccessibleImageProps = {
  value: {
    alt: string;
    caption?: string;
    image: {
      asset: {
        _ref: string;
        _type: string;
      };
    };
  };
};

interface BlockProps extends PortableTextComponentProps<PortableTextBlock> {}

const components = {
  block: {
    normal: ({ children }: BlockProps) => <Text>{children}</Text>,
    // TODO: Consider moving heading margins to the text component.
    h1: ({ children }: BlockProps) => (
      <Text className="mb-4 lg:mb-8" variant="h1">
        {children}
      </Text>
    ),
    h2: ({ children }: BlockProps) => (
      <Text className="mb-4 lg:mb-8" variant="h2">
        {children}
      </Text>
    ),
    h3: ({ children }: BlockProps) => (
      <Text className="mb-4 lg:mb-6" variant="h3">
        {children}
      </Text>
    ),
    h4: ({ children }: BlockProps) => (
      <Text className="mb-4 lg:mb-6" variant="h4">
        {children}
      </Text>
    ),
    h5: ({ children }: BlockProps) => (
      <Text className="mb-4" variant="h5">
        {children}
      </Text>
    ),
    h6: ({ children }: BlockProps) => (
      <Text className="mb-4" variant="h6">
        {children}
      </Text>
    ),
    blockquote: ({ children }: BlockProps) => <Text variant="blockquote">{children}</Text>,
  },
  marks: {
    em: ({ children }: PortableTextMarkComponentProps) => (
      <Text className="italic" variant="span">
        {children}
      </Text>
    ),
    strong: ({ children }: PortableTextMarkComponentProps) => (
      <Text className="font-bold" variant="span">
        {children}
      </Text>
    ),
    underline: ({ children }: PortableTextMarkComponentProps) => (
      <Text className="underline" variant="span">
        {children}
      </Text>
    ),
    link: ({ value, children }: PortableTextMarkComponentProps) => {
      const isExternal = (value?.href || '').startsWith('http');

      return (
        <AnchorLink href={value?.href} isExternal={isExternal}>
          {children}
        </AnchorLink>
      );
    },
  },
  list: {
    // TODO - Replace with actual list components using custom bullets. You can also extend this and add custom lists.
    bullet: ({ children }: BlockProps) => <ul className="my-6 ml-8 list-inside list-disc">{children}</ul>,
    number: ({ children }: BlockProps) => <ol className="my-6 ml-8 list-inside list-decimal">{children}</ol>,
  },
  // In case more granular control is needed, use listItem.
  // listItem: {
  //   bullet: ({ children }: BlockProps) => <li>{children}</li>,
  //   number: ({ children }: BlockProps) => <li>{children}</li>,
  // },
  types: {
    accessibleImage: ({ value }: AccessibleImageProps) => {
      return (
        <div className="relative my-6 aspect-video h-full w-full">
          <SanityImage
            imageAsset={value.image.asset}
            imageAlt={value.alt}
            fill
            className="absolute inset-0 mx-auto h-auto w-full rounded-lg object-cover object-center"
          />
        </div>
      );
    },
  },
};

export const PortableTextRenderer = ({ value }: PortableTextRendererProps) => {
  return <PortableText value={value} components={components} />;
};
