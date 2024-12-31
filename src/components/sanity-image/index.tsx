'use client';

import { SanityImageType } from '@/lib/common-types/image';
import { frontendClient } from '@/lib/sanity/frontend-client';
import { useNextSanityImage, UseNextSanityImageProps } from 'next-sanity-image';
import Image from 'next/image';

type SanityImageProps = {
  imageAsset: SanityImageType;
  imageAlt: string;
  fill?: boolean;
  height?: string;
  priority?: boolean;
  quality?: number;
  sizes?: string;
  width?: string;
  className?: string;
};

export const SanityImage = ({
  imageAsset,
  imageAlt,
  width = 'auto',
  height = 'auto',
  sizes = '100vw',
  quality = 100,
  ...restProps
}: SanityImageProps) => {
  const imageProps = useNextSanityImage(frontendClient, imageAsset) as UseNextSanityImageProps;

  if (!imageProps) return null;

  return (
    <Image
      src={imageProps.src}
      width={!restProps.fill ? imageProps.width : undefined}
      height={!restProps.fill ? imageProps.height : undefined}
      alt={imageAlt}
      style={!restProps.fill ? { width: width, height: height } : undefined} // layout="responsive" prior to Next 13.0.0
      sizes={sizes}
      quality={quality}
      {...restProps}
    />
  );
};
