'use client';

import { PortableText, PortableTextComponentProps, type PortableTextBlock } from '@portabletext/react';
import { ImageComponent } from '@/components/image';
import { Text } from '@/components/common/text';

// TODO:AP - Make sure block quotes is styled properly in sanity editor
// TODO:AP - handle various lists: bullet, number, etc
// TODO:AP - handle links, with internal and external icon maybe
// TODO:AP - handle marks like bold, italic, underline, etc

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
    h1: ({ children }: BlockProps) => <Text variant="h1">{children}</Text>,
    h2: ({ children }: BlockProps) => <Text variant="h2">{children}</Text>,
    h3: ({ children }: BlockProps) => <Text variant="h3">{children}</Text>,
    h4: ({ children }: BlockProps) => <Text variant="h4">{children}</Text>,
    h5: ({ children }: BlockProps) => <Text variant="h5">{children}</Text>,
    h6: ({ children }: BlockProps) => <Text variant="h6">{children}</Text>,
    blockquote: ({ children }: BlockProps) => <Text variant="blockquote">{children}</Text>,
  },
  types: {
    accessibleImage: ({ value }: AccessibleImageProps) => {
      return <ImageComponent imageAsset={value.image.asset} imageAlt={value.alt} />;
    },
  },
};

export const PortableTextRenderer = ({ value, className }: PortableTextRendererProps) => {
  return <PortableText value={value} components={components} />;
};
