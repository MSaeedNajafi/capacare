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
  className?: string;
  fill?: boolean;
};

// TODO: Add functionality to render a caption below the image
export const ImageComponent = ({ imageAsset, imageAlt = 'image_caption', width = 'auto', height = 'auto', ...restProps }: ImageComponentProps) => {
  const imageProps = useNextSanityImage(client, imageAsset) as UseNextSanityImageProps;

  if (!imageProps) return null;

  return (
    <Image
      src={imageProps.src}
      width={!restProps.fill ? imageProps.width : undefined}
      height={!restProps.fill ? imageProps.height : undefined}
      alt={imageAlt}
      style={!restProps.fill ? { width: width, height: height } : {}} // layout="responsive" prior to Next 13.0.0
      {...restProps}
    />
  );
};
