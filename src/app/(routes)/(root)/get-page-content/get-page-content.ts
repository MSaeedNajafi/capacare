import { client } from '../../../../lib/sanity/client';
import { groq } from 'next-sanity';

// TODO:AP - Consider extracting query to a queries.ts file.
// TODO:AP - Look into Zod to type the responses from Sanity.
export const getPageContent = async () => {
  const query = groq`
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
    }`;

  try {
    const data = await client.fetch(query, {}, { tag: 'homepage-getPageContent' });

    return data;
  } catch (error) {
    // TODO - Look into implementing better error handling.
    console.error('Failed to fetch page content:', error);
    return { error: 'Failed to fetch page content' };
  }
};
