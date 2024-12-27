import { groq } from 'next-sanity';

export const annualReportFragment = groq`
  "aboutData": @->{
    _id,
    _type,
    title,
    subtitle,
    AnnualReportsSectionTitle,
    AnnualReportsSectionSubtitle,
    background,
    annualReports[]->{
      _id,
      pdfTitle,
       pdfFile{
        asset->{
          url
        }
      },
       thumbnail{
         asset->{
          url
        }
      }
    }
  }
`;
