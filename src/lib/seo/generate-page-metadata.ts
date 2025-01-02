import { Metadata } from 'next';
import { getPageContent } from '@/lib/sanity/get-page-content/get-page-content';
import { DefaultPage } from '@/lib/common-types/page-builder/default-page';

interface MetadataDefaults {
  title: string;
  description: string;
}

const PAGE_DEFAULTS: Record<Pages, MetadataDefaults> = {
  home: {
    title: 'Capacare | Medical Education for Healthcare in Africa',
    description: 'Capacare provides medical education and training to increase the number of skilled staff at district hospitals',
  },
  about: {
    title: 'About Capacare | Our Medical Education Mission',
    description: "Learn about Capacare's mission to transform healthcare through medical education in Africa.",
  },
  news: {
    title: 'News | Capacare',
    description: 'Stay updated with the latest news and updates from Capacare.',
  },
  galleryPage: {
    title: 'Gallery | Capacare',
    description: 'View our gallery of medical training and education programs across Africa.',
  },
  contact: {
    title: 'Contact | Capacare',
    description: 'Get in touch with Capacare to learn more about our medical education programs.',
  },
  trainer: {
    title: 'Trainers | Capacare',
    description: 'Join our team of medical trainers making a difference in African healthcare.',
  },
  student: {
    title: 'Students | Capacare',
    description: 'Learn about becoming a medical student with Capacare.',
  },
  donate: {
    title: 'Donate | Support Capacare',
    description: 'Support our mission to provide medical education across Africa.',
  },
};

export async function generatePageMetadata(page: Pages): Promise<Metadata> {
  const result = await getPageContent<DefaultPage>(page);
  const defaults = PAGE_DEFAULTS[page];

  return {
    title: result.seo?.metaTitle || defaults.title,
    description: result.seo?.metaDesc || defaults.description,
    keywords: result.seo?.keywords,
    openGraph: {
      title: result.seo?.shareTitle || result.seo?.metaTitle || defaults.title,
      description: result.seo?.shareDesc || result.seo?.metaDesc || defaults.description,
    },
  };
}
