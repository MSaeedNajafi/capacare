import type { PortableTextBlock } from '@portabletext/react';
import { SanityImageData } from '@/lib/common-types/image';

export interface InformationCard {
  key: string;
  title: string;
  icon: string;
  content: PortableTextBlock[];
  image: SanityImageData;
}
