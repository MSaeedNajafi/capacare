/**
 * A rich text renderer for Portable Text content from Sanity CMS.
 * Supports various block types including headings, lists, images, and custom components.
 * Features:
 * - Typography components with responsive spacing
 * - Accessible images with captions
 * - Custom gradient content wrappers
 * - Icon components with dynamic loading
 * - Internal/external link handling
 */

'use client';

import { AnchorLink } from '@/components/common/anchor-link';
import { Text } from '@/components/common/text';
import { SanityImage } from '@/components/sanity-image';
import { PortableText, PortableTextComponentProps, PortableTextMarkComponentProps, type PortableTextBlock } from '@portabletext/react';
import React from 'react';
import { extractListItems, DefaultList } from '@/components/common/portable-text-renderer/default-list';
import { GradientWrapper } from '@/components/common/portable-text-renderer/gradient-wrapper';
import { IconItem } from 'src/components/common/portable-text-renderer/icon-item';
import * as Icons from 'react-icons/md';

type IconItemBlockProps = {
  value: {
    icon: string;
    title?: string;
    description?: string;
    small?: boolean;
  };
};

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

type SpacingBlockProps = {
  value: {
    size: 'sm' | 'md' | 'lg' | 'xl';
  };
};

const spacingClasses = {
  sm: 'my-4', // 1rem spacing
  md: 'my-8', // 2rem spacing
  lg: 'my-12', // 3rem spacing
  xl: 'my-16', // 4rem spacing
};

type ContentWrapperProps = {
  value: {
    content: PortableTextBlock[];
  };
};

interface BlockProps extends PortableTextComponentProps<PortableTextBlock> {}

const components = {
  block: {
    normal: ({ children }: BlockProps) => <Text className="mb-4">{children}</Text>,
    /**
     * Allowing rendering of h1 elements risks breaking page layout and SEO
     * Hence h1 tags are renderer as h2
     */
    h1: ({ children }: BlockProps) => (
      <Text className="mb-4 lg:mb-8" variant="h2">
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
    separator: () => (
      <div className="mb-6">
        <hr className="-mt-2 border-t border-gray-200 dark:border-gray-700" />
      </div>
    ),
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
    bullet: ({ children }: BlockProps) => {
      const items = extractListItems(children);
      return <DefaultList items={items} />;
    },
    number: ({ children }: BlockProps) => <ol className="my-6 ml-8 list-inside list-decimal">{children}</ol>,
  },
  types: {
    spacing: ({ value }: SpacingBlockProps) => {
      return <div className={spacingClasses[value.size]} aria-hidden="true" />;
    },
    accessibleImage: ({ value }: AccessibleImageProps) => {
      return (
        <div className="my-6">
          <div className="relative aspect-video h-full w-full">
            <SanityImage
              imageAsset={value.image.asset}
              imageAlt={value.alt}
              fill
              className="absolute inset-0 mx-auto h-full w-full rounded-lg object-cover object-center"
            />
          </div>
          {value.caption && (
            <Text variant="span" className="mt-3 text-center text-sm text-gray-600 dark:text-gray-400">
              {value.caption}
            </Text>
          )}
        </div>
      );
    },
    contentWrapper: ({ value }: ContentWrapperProps) => {
      return (
        <GradientWrapper className="my-2">
          <PortableText value={value.content} components={components} />
        </GradientWrapper>
      );
    },
    iconItem: ({ value }: IconItemBlockProps) => {
      const IconComponent = (Icons as Record<string, React.ComponentType<{ className?: string }>>)[value.icon] || Icons.MdPreview;

      return (
        <div className="my-2">
          <IconItem icon={IconComponent} title={value.title} description={value.description} small={value.small} />
        </div>
      );
    },
  },
};

export const PortableTextRenderer = ({ value }: PortableTextRendererProps) => {
  return <PortableText value={value} components={components} />;
};
