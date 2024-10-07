'use client';

import { SanityImageType } from '@/lib/common-types/image';
import { client } from '@/lib/sanity/client';
import { useNextSanityImage, UseNextSanityImageProps } from 'next-sanity-image';
import Image from 'next/image';

type SanityImageProps = {
  imageAsset: SanityImageType;
  imageAlt: string;
  width?: string;
  height?: string;
  className?: string;
  fill?: boolean;
};

export const SanityImage = ({ imageAsset, imageAlt, width = 'auto', height = 'auto', ...restProps }: SanityImageProps) => {
  const imageProps = useNextSanityImage(client, imageAsset) as UseNextSanityImageProps;

  if (!imageProps) return null;

  return (
    <Image
      src={imageProps.src}
      width={!restProps.fill ? imageProps.width : undefined}
      height={!restProps.fill ? imageProps.height : undefined}
      alt={imageAlt}
      style={!restProps.fill ? { width: width, height: height } : undefined} // layout="responsive" prior to Next 13.0.0
      {...restProps}
    />
  );
};
