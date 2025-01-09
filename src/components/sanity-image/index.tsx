/**
 * SanityImage Component - A flexible image component optimized for Sanity CMS integration with Next.js
 *
 * Features:
 * - Seamless integration with Sanity CMS image assets
 * - Next.js Image component optimization
 * - Support for both fixed and responsive layouts
 * - Customizable image quality and sizes
 * - Automatic image dimension handling
 * - Fallback handling for missing images
 * - TypeScript support with proper type definitions
 *
 * @prop imageAsset - Sanity image asset object containing image metadata and URL
 * @prop imageAlt - Alternative text for accessibility (required)
 * @prop fill - Boolean to enable object-fit container filling mode
 * @prop height - Custom height override (default: 'auto')
 * @prop width - Custom width override (default: 'auto')
 * @prop priority - Boolean to enable priority loading for LCP images
 * @prop quality - Number between 1-100 for image quality (default: 100)
 * @prop sizes - Responsive size definitions for different viewports (default: '100vw')
 * @prop className - Optional CSS class name for styling
 *
 * @example
 * <SanityImage
 *   imageAsset={post.mainImage}
 *   imageAlt="Blog post hero image"
 *   fill={true}
 *   priority={true}
 *   sizes="(max-width: 768px) 100vw, 50vw"
 * />
 */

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
