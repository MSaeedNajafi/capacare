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
  description: `Description ${index}`, // Adding description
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

const MasonryCard = ({ data, onClick }: { data: { id: number; url: string; description: string }; onClick: (index: number) => void }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      key={data.id}
      style={cardContainerStyle}
      onClick={() => onClick(data.id)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img src={data.url} alt={`Placeholder image ${data.id}`} style={{ cursor: 'pointer', width: '100%' }} />
      <div style={{ ...overlayStyle, opacity: isHovered ? 1 : 0 }}>
        <p style={overlayTextStyle}>{data.description}</p>
      </div>
    </div>
  );
};

const cardContainerStyle = {
  position: 'relative' as 'relative',
  borderRadius: '8px',
  overflow: 'hidden',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  cursor: 'pointer',
};

const overlayStyle = {
  position: 'absolute' as 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  backgroundColor: 'rgba(0, 0, 0, 0.6)',
  color: 'white',
  opacity: 0,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  transition: 'opacity 0.3s ease',
};

const overlayTextStyle = {
  fontSize: '16px',
  fontWeight: 'bold',
  textAlign: 'center' as 'center',
  padding: '0 10px',
};
