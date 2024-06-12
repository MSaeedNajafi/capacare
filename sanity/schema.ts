import { type SchemaTypeDefinition } from 'sanity';
import { about } from './schemas/pages/about';
import { homepage } from './schemas/pages/homepage';
import { accessibleImage } from '@/sanity/schemas/objects/accessible-image';

const pages = [about, homepage];
const objects = [accessibleImage];

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [...pages, ...objects],
};
