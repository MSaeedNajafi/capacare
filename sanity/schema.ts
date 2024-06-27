import { accessibleImage } from '@/sanity/schemas/objects/accessible-image';
import { type SchemaTypeDefinition } from 'sanity';
import { sponsor } from './schemas/documents/sponsor';
import { about } from './schemas/pages/about';
import { homepage } from './schemas/pages/homepage';

const pages = [about, homepage];
const objects = [accessibleImage];
const documents = [sponsor];

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [...pages, ...objects, ...documents],
};
