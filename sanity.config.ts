/**
 * This configuration is used to for the Sanity Studio that’s mounted on the `/app/cms/[[...index]]/page.tsx` route
 */

import { visionTool } from '@sanity/vision';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';

import { schemaTypes } from '@/sanity/schema-types';
import { media } from 'sanity-plugin-media';
import { structure } from '@/sanity/structure/structure';
import { CustomNavbar } from './sanity/components/custom-navbar';
import { seoMetaFields } from 'sanity-plugin-seo';

export default defineConfig({
  basePath: '/cms',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID as string,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET as string,
  // Add and edit the content schema in the './sanity/schema' folder
  schema: {
    types: schemaTypes,
  },
  plugins: [
    seoMetaFields(),
    structureTool({
      structure,
    }),
    // Vision is a tool that lets you query your content with GROQ in the studio
    // https://www.sanity.io/docs/the-vision-plugin
    visionTool({ defaultApiVersion: '2024-04-02' }),
    media(),
  ],
  studio: { components: { navbar: CustomNavbar } },
  document: {},
});
