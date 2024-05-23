import { type SchemaTypeDefinition } from 'sanity';
import { about } from './schemas/about';
import { homepage } from './schemas/homepage';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [about, homepage],
};
