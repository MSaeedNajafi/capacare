'use client';

import { Masonry } from 'masonic';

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

export const EasyMasonryComponent = (props: any) => (
  <Masonry items={masonryItems} render={MasonryCard} columnWidth={300} columnGutter={16} rowGutter={16} />
);

const MasonryCard = ({ data }: { data: { id: number; url: string } }) => (
  <div key={data.id} style={cardStyle}>
    <img src={data.url} alt={`Placeholder image ${data.id}`} />
  </div>
);

const cardStyle = {
  width: '100%',
  borderRadius: '8px',
  overflow: 'hidden',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
};
