import { sponsor } from '@/sanity/schema-types/documents/sponsor';
import { accessibleImage } from '@/sanity/schema-types/objects/accessible-image';
import { callToAction } from '@/sanity/schema-types/objects/call-to-action';
import { about } from '@/sanity/schema-types/pages/about';
import { homepage } from '@/sanity/schema-types/pages/homepage';
import { heroSection } from './documents/hero-section';
import { heroSectionSlide } from './objects/hero-section-slide';
import { news } from '@/sanity/schema-types/pages/news';
import { newsArticles } from './documents/news-article';

const pages = [about, homepage, news];
const objects = [accessibleImage, callToAction, heroSectionSlide];
const documents = [sponsor, heroSection, newsArticles];

export const schemaTypes = [...pages, ...objects, ...documents];
