'use client';

import { useState } from 'react';
import { Masonry } from 'masonic';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';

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
}));

export const EasyMasonryComponent = () => {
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

const MasonryCard = ({ data, onClick }: { data: { id: number; url: string }; onClick: (index: number) => void }) => (
  <div key={data.id} style={cardStyle} onClick={() => onClick(data.id)}>
    <img src={data.url} alt={`Placeholder image ${data.id}`} style={{ cursor: 'pointer' }} />
  </div>
);

const cardStyle = {
  width: '100%',
  borderRadius: '8px',
  overflow: 'hidden',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
};
