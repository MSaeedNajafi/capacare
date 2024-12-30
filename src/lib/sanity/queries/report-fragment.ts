import { groq } from 'next-sanity';

export const reportFragment = groq`
  "aboutData": @->{
    _id,
    _type,
    title,
    subtitle,
    reportsSectionTitle,
    reportsSectionSubtitle,
    background,
    reports[]->{
      _id,
      pdfTitle,
       pdfFile{
        asset->{
          url
        }
      },
      thumbnail{
        asset->{
          url,
          metadata {
            dimensions {
              width,
              height
            }
          }
        }
      }
    }
  }
`;
