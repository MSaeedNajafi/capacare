import { client } from '@/sanity/lib/sanity-client/client';
import { Text } from '@/ui/components/elements/Text';
import { Content } from '@/ui/components/parts/content';
import { Hero } from '@/ui/components/parts/herosection';
import { Divider } from '@nextui-org/divider';
import { Button } from '@nextui-org/react';
import { groq } from 'next-sanity';

// TODO:AP - Consider extracting query to a queries.ts file.
// TODO:AP - Look into Zod to type the responses from Sanity.
const getPageContent = async () => {
  try {
    const data = await client.fetch(groq`
      *[_type == 'homepage' && !(_id in path('drafts.**'))][0]{
        title,
        subtitle,
        heroCtas,
        heroImage,
        'sponsors': sponsors[]-> {
          sponsorName,
          sponsorDescription,
          sponsorUrl,
          sponsorLogo
        }
      }`);
    return data;
  } catch (error) {
    // TODO - Look into implementing better error handling.
    console.error('Failed to fetch page content:', error);
    return { error: 'Failed to fetch page content' };
  }
};

export default async function Home() {
  const content = await getPageContent();
  console.log('content :', content);

  const contentarray = [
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
    {
      id: 'C3',
      title: '',
      description: '',
      imageURL: '',
      content:
        '<h3>Donec sed tristique lacus?</h3> <p>Integer vitae suscipit nunc. Pellentesque porttitor leo ex, a pretium est feugiat nec. Nullam lectus augue, vestibulum id aliquam ac, posuere vel dui.</p> <h4>Aliquam</h4> <p>vestibulum consequat dignissim. Fusce tincidunt mollis risus, quis porta dui mollis id. Etiam consectetur elementum nisl sed mollis. Aenean at magna sed sem suscipit porttitor in eu metus. Morbi in est quis dolor aliquam pharetra. Quisque tristique arcu nec ornare consectetur. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Duis in auctor nisi, luctus tempus turpis. Donec consectetur pharetra tellus, nec pulvinar justo rhoncus quis. Donec eu felis feugiat, posuere enim id, scelerisque est. Proin sit amet purus sem. Proin neque elit, posuere et ante et, mattis imperdiet arcu.</p>',
    },
  ];
  // const props = { ...contentarray[0] };
  return (
    <div>
      <Text variant="h1">Home Page</Text>
      <Divider className="horizontal" />
      <Content contentProps={contentarray} />
      <Divider className="horizontal" />
      <Hero contentProps={contentarray} />
      <Divider className="horizontal" />
      <Button color="primary">primary</Button>
      <Button color="secondary">secondary</Button>
    </div>
  );
}
