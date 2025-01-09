/**
 * Handles fetching and constructing page content from Sanity CMS using GROQ queries.
 *
 * This module provides a generic function to fetch complete page content including:
 * - Page metadata and SEO information
 * - Dynamic page builder sections (hero, carousel, news, forms, etc.)
 * - Associated media and relational content
 *
 * The query constructs the full page content by:
 * 1. Matching the requested page type
 * 2. Excluding draft content
 * 3. Assembling core page data (title, SEO)
 * 4. Building a dynamic pageBuilder array that incorporates different section types
 *    using imported fragment queries for each section
 *
 * Error handling is implemented to catch and wrap Sanity fetch failures with a custom error type.
 * Content is cached and revalidated every 60 seconds using Next.js revalidation.
 *
 * @param {Pages} page - The page type to fetch content for
 * @returns {Promise<T>} - The fully constructed page content typed as T
 * @throws {SanityFetchError} - When content fetch fails
 */

import { groq } from 'next-sanity';
import { frontendClient } from '@/lib/sanity/frontend-client';
import { SanityFetchError } from '@/lib/common-types/fetch-error';
import { heroFragment } from '@/lib/sanity/queries/hero-fragment';
import { carouselFragment } from '@/lib/sanity/queries/carousel-fragment';
import { newsFragment } from '@/lib/sanity/queries/news-fragment';
import { formFragment } from '@/lib/sanity/queries/form-fragment';
import { galleryFragment } from '@/lib/sanity/queries/gallery-fragment';
import { tabsFragment } from '@/lib/sanity/queries/tabs-fragment';
import { informationCardsFragment } from '@/lib/sanity/queries/information-cards-fragment';
import { donateFragment } from '@/lib/sanity/queries/donate-fragment';
import { reportFragment } from '@/lib/sanity/queries/report-fragment';

export const getPageContent = async <T>(page: Pages): Promise<T> => {
  const query = groq`
    *[_type == '${page}' && !(_id in path("drafts.**"))][0]{
      title,
      seo {
        metaTitle,
        metaDesc,
        shareTitle,
        shareDesc,
        shareGraphic {
          asset->{
            url,
            metadata {
              dimensions {
                width,
                height
              }
            }
          },
          alt
        },
        keywords
      },
      "pageBuilder": pageBuilder->.pageBuilder[]{
        _type,
        _key,
        _type == "hero" => {
          ...,
          ${heroFragment}
        },
        _type == "carousel" => {
          ...,
          ${carouselFragment}
        },
        _type == "newsSection" => {
          ...,
          ${newsFragment}
        },
        _type == "formSection" => {
          ...,
          ${formFragment}
        },
        _type == "gallerySection" => {
          ...,
          ${galleryFragment}
        },
        _type == "tabsSection" => {
          ...,
          ${tabsFragment}
        },
        _type == "informationCardSection" => {
          ...,
          ${informationCardsFragment}
        },
        _type == "reportSection" => {
          ...,
          ${reportFragment}
        },
        _type == "donateSection" => {
          ...,
          ${donateFragment}
        },
      }
    }
  `;

  try {
    return await frontendClient.fetch(
      query,
      {},
      {
        tag: `${page}-getPageContent`,
        next: { revalidate: 60 },
      },
    );
  } catch (error: unknown) {
    console.error(`Failed to fetch ${page} content:`, error);
    throw new SanityFetchError(`Failed to fetch ${page} content`);
  }
};
