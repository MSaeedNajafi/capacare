import { groq } from 'next-sanity';
import { frontendClient } from '@/lib/sanity/frontend-client';
import { Navigation } from '@/lib/common-types/navigation';

const navigationQuery = groq`
  *[_type == "navigation"][0] {
    navItems[] {
      label,
      url,
      isEnabled,
      "children": children[]-> {
        label,
        url,
        isEnabled
      }
    }
  }
`;

export async function getNavigation(): Promise<Navigation> {
  return await frontendClient.fetch(navigationQuery);
}
