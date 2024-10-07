import { Text } from '@/components/common/text';
import { SanityImage } from '@/components/sanity-image';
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
      <SanityImage imageAsset={imageAsset} imageAlt={imageAlt} width="800px" height="500px" />
      <br></br>
      <SanityImage imageAsset={imageAsset} imageAlt={imageAlt} width="100px" />
      <br></br>
      <SanityImage imageAsset={imageAsset} imageAlt={imageAlt} height="250px" />
      <br></br>
      <SanityImage imageAsset={imageAsset} imageAlt={imageAlt} width="500px" height="800px" />
      <br></br>
      <SanityImage imageAsset={imageAsset} imageAlt={imageAlt} width="auto" height="auto" />
      <br></br>
      <SanityImage imageAsset={imageAsset} imageAlt={imageAlt} />
      <br></br>
      <SanityImage imageAsset={imageAsset} imageAlt={imageAlt} width="100%" height="100%" />
    </div>
  );
}
