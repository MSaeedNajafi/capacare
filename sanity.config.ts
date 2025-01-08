/**
 * This configuration is used to for the Sanity Studio that's mounted on the `/app/cms/[[...index]]/page.tsx` route
 */

import { visionTool } from '@sanity/vision';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';

import { schemaTypes } from '@/sanity/schema-types';
import { media } from 'sanity-plugin-media';
import { structure } from '@/sanity/structure/structure';
import { CustomNavbar } from './sanity/components/custom-navbar';
import { seoMetaFields } from 'sanity-plugin-seo';

// This function determines which document types should be protected from deletion
function isProtectedDocumentType(schemaType: string) {
  const protectedTypes = [
    'navigation',
    'home',
    'about',
    'gallery',
    'news',
    'trainer',
    'student',
    'contact',
    'donate',
    'terms-of-service',
    'privacy-policy',
    'footer',
  ];

  return protectedTypes.includes(schemaType);
}

export default defineConfig({
  basePath: '/cms',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID as string,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET as string,
  schema: {
    types: schemaTypes,
  },
  plugins: [
    seoMetaFields(),
    structureTool({
      structure,
    }),
    visionTool({ defaultApiVersion: '2024-04-02' }),
    media(),
  ],
  studio: { components: { navbar: CustomNavbar } },
  document: {
    // The actions resolver determines which actions are available for each document
    actions: (previousActions, context) => {
      const { schemaType } = context;

      // If this is a protected document type, we filter out the delete action
      if (isProtectedDocumentType(schemaType)) {
        return previousActions.filter((action) => {
          return action.action !== 'delete';
        });
      }

      return previousActions;
    },
  },
});
