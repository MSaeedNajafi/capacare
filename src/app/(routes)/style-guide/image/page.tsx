import { Text } from '@/components/common/text';
import { ImageComponent } from '@/components/image';
import { client } from '@/lib/sanity/client';
import { groq } from 'next-sanity';

export default async function Home() {
  const query = groq`*[_type == "homepage"][0]{
    heroSection->{
          // Array projection
          heroSectionSlides[][0]{
            // Object projection
            heroImage{
              'image': image.asset,
                alt
            }
          }
        }
  }`;
  const data = await client.fetch(query);
  const imageAsset = data.heroSection.heroSectionSlides.heroImage.image;
  const imageAlt = data.heroSection.heroSectionSlides.heroImage.alt;

  return (
    <div>
      <Text variant="h1">Image Component</Text>
      <ImageComponent imageAsset={imageAsset} imageAlt={imageAlt} width="800px" height="500px" />
    </div>
  );
}
