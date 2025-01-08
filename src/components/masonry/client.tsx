/**
 * MasonryGallery Component - A responsive image gallery with lightbox integration
 * Features:
 * - Dynamic masonry layout with configurable columns
 * - Lightbox integration for full-screen image viewing
 * - Server-side rendering support with dynamic imports
 * - Hover effects for image descriptions
 * - Next.js Image optimization
 * - Sanity.io image integration
 * - Responsive design with customizable column widths
 * - Lazy loading support
 */

'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Lightbox, { SlideImage, RenderSlideProps } from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import { GalleryItem } from '@/lib/common-types/gallery-item';
import { SanityImage } from '@/components/sanity-image';
import type { MasonryProps, RenderComponentProps } from 'masonic';
import { useNextSanityImage } from 'next-sanity-image';
import { frontendClient } from '@/lib/sanity/frontend-client';

function NextJsImage(props: RenderSlideProps<SlideImage>) {
  const { slide, rect } = props;
  const cover = false;

  const width = !cover ? Math.round(Math.min(rect.width, (rect.height / slide.height!) * slide.width!)) : rect.width;

  const height = !cover ? Math.round(Math.min(rect.height, (rect.width / slide.width!) * slide.height!)) : rect.height;

  return (
    <div style={{ position: 'relative', width, height }}>
      <Image
        fill
        alt={slide.alt || ''}
        src={slide.src}
        loading="eager"
        draggable={false}
        style={{
          objectFit: cover ? 'cover' : 'contain',
        }}
        sizes={`${Math.ceil((width / window.innerWidth) * 100)}vw`}
      />
    </div>
  );
}

type MasonryGalleryProps = MasonryProps<GalleryItem>;

const DynamicMasonry = dynamic<MasonryGalleryProps>(() => import('masonic').then((mod) => mod.Masonry), { ssr: false });

interface MasonryComponentProps {
  galleryItems: GalleryItem[];
}

interface MasonryCardProps {
  data: GalleryItem;
  onClick: () => void;
}

const MasonryCard = ({ data: galleryItem, onClick }: MasonryCardProps) => (
  <div key={galleryItem._id} className="group relative cursor-pointer overflow-hidden rounded-lg shadow-lg" onClick={onClick}>
    <SanityImage imageAsset={galleryItem.imageMedia.image} imageAlt={galleryItem.imageMedia.alt} />
    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
      <p className="px-4 text-center font-bold text-white">{galleryItem.imageDescription}</p>
    </div>
  </div>
);

export const MasonryComponent = ({ galleryItems }: MasonryComponentProps) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides: SlideImage[] = galleryItems.map((item) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const imageProps = useNextSanityImage(frontendClient, item.imageMedia.image);

    return {
      src: imageProps?.src || '',
      alt: item.imageMedia.alt,
      width: imageProps?.width || 0,
      height: imageProps?.height || 0,
    };
  });

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <DynamicMasonry
        items={galleryItems}
        render={(props: RenderComponentProps<GalleryItem>) => <MasonryCard data={props.data} onClick={() => openLightbox(props.index)} />}
        columnWidth={300}
        columnGutter={16}
        rowGutter={16}
      />
      <Lightbox open={lightboxOpen} close={() => setLightboxOpen(false)} slides={slides} index={currentIndex} render={{ slide: NextJsImage }} />
    </>
  );
};
