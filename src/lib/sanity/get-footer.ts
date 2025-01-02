import { groq } from 'next-sanity';
import { frontendClient } from '@/lib/sanity/frontend-client';

const siteFooterQuery = groq`
  *[_type == "siteFooter"][0]{
    footer->{
      footerName,
      columns[]{
        title,
        showHeader,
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
            icon
          },
          _type == 'socialIcons' => {
            platforms[] {
              platform,
              url,
              icon
            }
          },
          _type == 'address' => {
            addressLine,
            icon
          },
          _type == 'separator' => {
            style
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
