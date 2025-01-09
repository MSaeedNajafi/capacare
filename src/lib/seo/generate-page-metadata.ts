/**
 * Handles metadata generation for pages, combining CMS content with fallback defaults.
 *
 * This module manages page metadata including titles, descriptions, and OpenGraph data by:
 * 1. Defining default metadata values for each page type
 * 2. Fetching dynamic metadata from Sanity CMS
 * 3. Merging CMS values with defaults using fallback logic
 *
 * The PAGE_DEFAULTS constant provides baseline metadata for all supported pages,
 * ensuring consistent and SEO-friendly content even if CMS data is unavailable.
 *
 * The generatePageMetadata function combines defaults with CMS data in order of precedence:
 * - CMS-specific sharing metadata (shareTitle, shareDesc)
 * - CMS general metadata (metaTitle, metaDesc)
 * - Default fallback values
 *
 * @param {Pages} page - The page type to generate metadata for
 * @returns {Promise<Metadata>} - The complete metadata object for the page
 */

import { Metadata } from 'next';
import { getPageContent } from '@/lib/sanity/get-page-content/get-page-content';
import { DefaultPage } from '@/lib/common-types/page-builder/default-page';

interface MetadataDefaults {
  title: string;
  description: string;
}

const PAGE_DEFAULTS: Record<Pages, MetadataDefaults> = {
  home: {
    title: 'Home | Capacare',
    description: 'Capacare provides medical education and training to increase the number of skilled staff at district hospitals',
  },
  about: {
    title: 'About | Capacare',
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
    title: 'Donate | Capacare',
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
