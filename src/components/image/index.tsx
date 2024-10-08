'use client';
import Image from 'next/image';
import { useNextSanityImage, UseNextSanityImageProps } from 'next-sanity-image';
import { client } from '@/lib/sanity/client';

type ImageComponentProps = {
  imageAsset: {
    _ref: string;
    _type: string;
  };
  imageAlt: string;
  width?: string;
  height?: string;
};

export const ImageComponent = ({ imageAsset, imageAlt = 'image_caption', width = 'auto', height = 'auto' }: ImageComponentProps) => {
  const imageProps = useNextSanityImage(client, imageAsset) as UseNextSanityImageProps;

  if (!imageProps) return null;

  return (
    <Image
      src={imageProps.src}
      width={imageProps.width}
      height={imageProps.height}
      alt={imageAlt}
      style={{ width: width, height: height }} // layout="responsive" prior to Next 13.0.0
    />
  );
};
