import { sponsor } from '@/sanity/schema-types/documents/sponsor';
import { accessibleImage } from '@/sanity/schema-types/fields/accessible-image';
import { callToAction } from '@/sanity/schema-types/fields/call-to-action';
import { about } from '@/sanity/schema-types/pages/about';
import { homepage } from '@/sanity/schema-types/pages/homepage';
import { heroSection } from '@/sanity/schema-types/documents/hero-section';
import { heroSectionSlide } from '@/sanity/schema-types/fields/hero-section-slide';
import { portableTextEditor } from '@/sanity/schema-types/fields/portable-text-editor';
import { news } from '@/sanity/schema-types/pages/news';
import { newsArticle } from '@/sanity/schema-types/documents/news-article';

const pages = [about, homepage, news];
const fields = [accessibleImage, callToAction, heroSectionSlide, portableTextEditor];
const documents = [sponsor, heroSection, newsArticle];

export const schemaTypes = [...pages, ...fields, ...documents];
