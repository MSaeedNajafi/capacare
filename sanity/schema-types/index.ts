import { sponsor } from '@/sanity/schema-types/documents/sponsor';
import { accessibleImage } from '@/sanity/schema-types/objects/accessible-image';
import { callToAction } from '@/sanity/schema-types/objects/call-to-action';
import { about } from '@/sanity/schema-types/pages/about';
import { homepage } from '@/sanity/schema-types/pages/homepage';

const pages = [about, homepage];
const objects = [accessibleImage, callToAction];
const documents = [sponsor];

export const schemaTypes = [...pages, ...objects, ...documents];
