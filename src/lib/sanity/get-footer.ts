import { groq } from 'next-sanity';
import { frontendClient } from '@/lib/sanity/frontend-client';

const footerQuery = groq`
  *[_type == "footer"][0] {
    columns[] {
      title,
      content[] {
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
`;

export async function getFooter() {
  return await frontendClient.fetch(footerQuery);
}
