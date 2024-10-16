'use client';

import { useState } from 'react';
import { Masonry } from 'masonic';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import { GalleryItem } from '@/lib/common-types/gallery-item';
import { SanityImage } from '@/components/sanity-image';

interface MasonryComponentProps {
  galleryItems: GalleryItem[];
}

export const MasonryComponent = ({ galleryItems }: MasonryComponentProps) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <Masonry
        items={galleryItems}
        render={(props) => <MasonryCard {...props} onClick={() => openLightbox(props.index)} />}
        columnWidth={300}
        columnGutter={16}
        rowGutter={16}
      />
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={galleryItems.map((item) => ({
          // Todo: Make sanity images work with lightbox
          src: '/placeholders/dummy-hero-5.jpg',
          alt: item.imageMedia?.alt || 'No description available',
        }))}
        index={currentIndex}
      />
    </>
  );
};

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
