import { client } from '@/sanity/lib/sanity-client/client';
import { Content } from '@/ui/components/parts/content';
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

  return (
    <div>
      <Content
        title="Cats Rule The World"
        description="
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse eleifend eu ligula nec feugiat. Proin efficitur sed purus sed fringilla.
        Ut sit amet sollicitudin leo. Sed libero metus, porta sed varius sit amet, eleifend a ex. Proin elementum vel elit id auctor. In sagittis
        commodo lorem eu condimentum. Cras turpis ante, elementum et finibus id, volutpat non ante. Proin ultrices bibendum ullamcorper.
  "
        content=" Duis scelerisque euismod ipsum vitae aliquam. Aliquam lacus felis, fermentum nec mollis aliquet, ullamcorper rhoncus nibh. Nam id lacinia
  libero. Etiam interdum mollis ornare. Nunc aliquam risus varius tristique congue. Interdum et malesuada fames ac ante ipsum primis in
  faucibus. Cras in luctus lectus. Nunc sapien nulla, aliquam vel tortor at, rhoncus convallis mauris. Mauris sit amet porttitor neque, at
  rutrum nulla. Aliquam dapibus eros eget mauris eleifend, in viverra mauris pellentesque. Etiam faucibus dolor non fringilla mollis. Curabitur
  vestibulum ipsum ut turpis pulvinar, non rutrum eros ultrices."
        imageURL="https://cdn.britannica.com/34/235834-004-A701AB85/two-different-breeds-of-cats-side-by-side-outdoors-in-the-garden.jpg?s=1500x700&q=85"
      />
    </div>
  );
}
