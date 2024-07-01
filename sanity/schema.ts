import { accessibleImage } from '@/sanity/schemas/objects/accessible-image';
import { type SchemaTypeDefinition } from 'sanity';
import { sponsor } from './schemas/documents/sponsor';
import { callToAction } from './schemas/objects/call-to-action';
import { about } from './schemas/pages/about';
import { homepage } from './schemas/pages/homepage';

const pages = [about, homepage];
const objects = [accessibleImage, callToAction];
const documents = [sponsor];

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [...pages, ...objects, ...documents],
};
