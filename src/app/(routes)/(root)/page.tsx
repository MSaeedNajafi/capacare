'use client';
import { useState, useEffect } from 'react';
import { Content } from '@/ui/components/parts/content';
import { Hero } from '@/ui/components/parts/hero-section';
import { Divider } from '@nextui-org/react';
import { getPageContent } from './get-page-content/get-page-content';
import { Button } from '@/ui/components/elements/Button';
import { Text } from '@/ui/components/elements/Text';

interface ContentProps {
  id: string;
  title: string;
  description: string;
  imageURL: string;
  content?: string;
}

export default function Home() {
  const [content, setContent] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadContent = async () => {
      setLoaded(false);
      const pageContent = await getPageContent();
      setContent(pageContent);
      setLoaded(true);
    };

    loadContent();
  }, []);

  const contentarray: ContentProps[] = [
    {
      id: 'A1',
      title: 'Cats Are The Royals',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse eleifend eu ligula nec feugiat. Proin efficitur sed purus sed fringilla. Ut sit amet sollicitudin leo. Sed libero metus, porta sed varius sit amet, eleifend a ex. Proin elementum vel elit id auctor. In sagittis commodo lorem eu condimentum. Cras turpis ante, elementum et finibus id, volutpat non ante.',
      imageURL:
        'https://cdn.britannica.com/34/235834-004-A701AB85/two-different-breeds-of-cats-side-by-side-outdoors-in-the-garden.jpg?s=1500x700&q=85',
      content:
        'Duis scelerisque euismod ipsum <a href="#">vitae</a> aliquam. Aliquam lacus felis, fermentum nec mollis aliquet, ullamcorper rhoncus nibh. Nam id lacinia libero. Etiam interdum mollis ornare. Nunc aliquam risus varius tristique congue. Interdum et malesuada fames ac ante ipsum primis in faucibus. Cras in luctus lectus. Nunc sapien nulla, aliquam vel tortor at, rhoncus convallis mauris. Mauris sit amet porttitor neque, at rutrum nulla. Aliquam dapibus eros eget mauris eleifend, in viverra mauris pellentesque. Etiam faucibus dolor non fringilla mollis. Curabitur vestibulum ipsum ut turpis pulvinar, non rutrum eros ultrices.',
    },
    {
      id: 'B2',
      title: 'Dogs Are The Loyals',
      description:
        'In ut nunc tristique, consectetur erat id, tincidunt mauris. Pellentesque efficitur ex a vehicula semper. Nullam auctor sed dui quis mattis. ',
      imageURL: 'https://cdn.britannica.com/74/252374-004-4EFDE7CC/dog-breed-height-comparison.jpg?s=1500x700&q=85',
      content:
        'Donec sed tristique lacus. Integer vitae suscipit nunc. Pellentesque porttitor leo ex, a pretium est feugiat nec. Nullam lectus augue, vestibulum id aliquam ac, posuere vel dui. Aliquam vestibulum consequat dignissim. Fusce tincidunt mollis risus, quis porta dui mollis id. Etiam consectetur elementum nisl sed mollis. Aenean at magna sed sem suscipit porttitor in eu metus. Morbi in est quis dolor aliquam pharetra. Quisque tristique arcu nec ornare consectetur. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Duis in auctor nisi, luctus tempus turpis. Donec consectetur pharetra tellus, nec pulvinar justo rhoncus quis. Donec eu felis feugiat, posuere enim id, scelerisque est. Proin sit amet purus sem. Proin neque elit, posuere et ante et, mattis imperdiet arcu.',
    },
  ];

  return (
    <div>
      <Text variant="h1">Home Page</Text>
      <Divider className="horizontal" />
      <Content contentProps={contentarray} />
      <Divider className="horizontal" />
      <Hero contentProps={contentarray} />
      <Divider className="horizontal" />

      <div className=" grid grid-cols-4 gap-4 bg-slate-400 p-5">
        <Button type={'primary'}>Primary</Button>
        <Button type={'secondary'}>Secondary</Button>
        <Button type={'tertiary'}>Tertiary</Button>
        <Button
          type={'primary'}
          onClick={() => {
            console.log('clciked on read more');
          }}
          className="items-center justify-center rounded-full border border-white bg-blue-400 px-7 py-5 font-custom text-white hover:border-green-500 hover:bg-white hover:text-green-500"
        >
          Custom
        </Button>
      </div>
      <div className="mt-5 grid grid-cols-4 gap-4 bg-slate-400 p-5">
        <Button disabled type={'primary'}>
          Primary
        </Button>

        <Button disabled type={'secondary'}>
          Secondary
        </Button>

        <Button disabled type={'tertiary'}>
          Tertiary
        </Button>

        <Button
          type={'primary'}
          onClick={() => {
            console.log('clciked on read more');
          }}
          disabled
          className="items-center justify-center rounded-full border px-7 py-5 font-custom"
        >
          Custom
        </Button>
      </div>
    </div>
  );
}
