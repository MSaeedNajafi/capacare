'use client';

import { useState } from 'react';
import { Masonry } from 'masonic';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import { GalleryItem } from '@/lib/common-types/gallery-item';

const images = [
  '/placeholders/dummy-hero-5.jpg',
  '/placeholders/dummy-hero-2.jpg',
  '/placeholders/dummy-hero-6.jpg',
  '/placeholders/dummy-hero-1.jpg',
  '/placeholders/dummy-hero-4.jpg',
  '/placeholders/dummy-hero-1.jpg',
  '/placeholders/dummy-hero-3.jpg',
  '/placeholders/dummy-hero-2.jpg',
  '/placeholders/dummy-hero-3.jpg',
  '/placeholders/dummy-hero-4.jpg',
  '/placeholders/dummy-hero-6.jpg',
  '/placeholders/dummy-hero-3.jpg',
  '/placeholders/dummy-hero-1.jpg',
  '/placeholders/dummy-hero-2.jpg',
  '/placeholders/dummy-hero-5.jpg',
];

const masonryItems = images.map((url, index) => ({
  id: index,
  url: url,
  description: `Description ${index}`,
}));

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
        items={masonryItems}
        render={(props) => <MasonryCard {...props} onClick={openLightbox} />}
        columnWidth={300}
        columnGutter={16}
        rowGutter={16}
      />
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={masonryItems.map((item) => ({ src: item.url }))}
        index={currentIndex}
      />
    </>
  );
};

const MasonryCard = ({ data, onClick }: { data: { id: number; url: string; description: string }; onClick: (index: number) => void }) => (
  <div key={data.id} className="relative cursor-pointer overflow-hidden rounded-lg shadow-lg" onClick={() => onClick(data.id)}>
    <img src={data.url} alt={`Placeholder image ${data.id}`} className="w-full" />
    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-60 opacity-0 transition-opacity duration-300 hover:opacity-100 md:hover:opacity-100">
      <p className="px-4 text-center font-bold text-white">{data.description}</p>
    </div>
  </div>
);
