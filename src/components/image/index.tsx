import Image from 'next/image';
import { useNextSanityImage, UseNextSanityImageProps } from 'next-sanity-image';
import { client } from '@/lib/sanity/client';
import React from 'react';

export interface ImageComponentProps {
  imageAsset: {
    _ref: string;
    _type: string;
  };
  imageAlt: string;
  fill?: boolean;
  width?: string;
  sizes?: string;
  height?: string;
  quality?: number;
  priority?: boolean;
}

export const ImageComponent = ({
  imageAsset,
  imageAlt = 'image_caption',
  fill = false,
  sizes = '100vw',
  width = 'auto',
  height = 'auto',
  priority = false,
  quality = 100,
}: ImageComponentProps) => {
  const imageProps = useNextSanityImage(client, imageAsset) as UseNextSanityImageProps;

  if (!imageProps) return null;

  return fill ? (
    <Image
      src={imageProps.src}
      alt={imageAlt}
      fill
      sizes={sizes}
      style={{ objectFit: 'cover', objectPosition: 'center' }}
      priority={priority}
      quality={quality}
    />
  ) : (
    <Image
      src={imageProps.src}
      width={imageProps.width}
      height={imageProps.height}
      alt={imageAlt}
      style={{ width: width, height: height }} // layout="responsive" prior to Next 13.0.0
    />
  );
};
