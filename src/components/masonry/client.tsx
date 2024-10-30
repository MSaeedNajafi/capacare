'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import { GalleryItem } from '@/lib/common-types/gallery-item';
import { SanityImage } from '@/components/sanity-image';
import type { MasonryProps, RenderComponentProps } from 'masonic';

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
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={galleryItems.map((item) => ({
          src: '/placeholders/dummy-hero-5.jpg',
          alt: item.imageMedia?.alt || 'No description available',
        }))}
        index={currentIndex}
      />
    </>
  );
};
