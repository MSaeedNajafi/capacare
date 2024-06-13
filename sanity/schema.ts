import { type SchemaTypeDefinition } from 'sanity';
import { about } from './schemas/pages/about';
import { homepage } from './schemas/pages/homepage';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [about, homepage],
};
