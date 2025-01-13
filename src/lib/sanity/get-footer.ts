import { groq } from 'next-sanity';
import { frontendClient } from '@/lib/sanity/frontend-client';

const siteFooterQuery = groq`
  *[_type == "siteFooter"][0]{
    footer->{
      footerName,
      columns[]{
        title,
        showHeader,
        showIconWithHeader,
        content[]{
          ...,
          _type == 'navigation' => {
            navItems[] {
              label,
              url,
              isEnabled
            }
          },
          _type == 'logo' => {
            image,
            altText
          },
          _type == 'description' => {
            text,
          },
          _type == 'icons' => {
            platforms[] {
              platform,
              url,
              description
            }
          },
          _type == 'address' => {
            recipient,
            line1,
            line2,
            city,
            postalCode,
            country
          },
          _type == 'separator' => {
            style
          },
          _type == 'link' => { 
            name,
            href
          }
        }
      },
      copyright
    }
  }
`;

export async function getSiteFooter() {
  return await frontendClient.fetch(siteFooterQuery);
}
