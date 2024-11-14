import { groq } from 'next-sanity';
import { client } from '@/lib/sanity/client';
import { DonatePageContent } from '../query-types';
import { SanityFetchError } from '@/lib/common-types/fetch-error';

export const getPageContent = async (): Promise<DonatePageContent> => {
  const query = groq`
    *[_type == 'donate' && !(_id in path('drafts.**'))][0]{
      donateTitle,
      donateSubtitle,
      featuredImage{
        'image': image.asset,
         alt
      },
      stripeDonationCardTitle,
      stripeDonationButtonText,
      stripeDonationModalTitle,
      bankTransferDetailsSectionTitle,
      bankTransferDetails[]->{
        detailsTitle,
        detailsCountryCode,
        accountNumber,
        iban,
        bic
      },
    }`;

  try {
    return await client.fetch(
      query,
      {},
      {
        tag: 'donate-getPageContent',
        next: { revalidate: 60 },
      },
    );
  } catch (error: unknown) {
    throw new SanityFetchError('Failed to fetch donate page content');
  }
};
