import { sponsor } from '@/sanity/schema-types/documents/sponsor';
import { accessibleImage } from '@/sanity/schema-types/objects/accessible-image';
import { callToAction } from '@/sanity/schema-types/objects/call-to-action';
import { about } from '@/sanity/schema-types/pages/about';
import { home } from '@/sanity/schema-types/pages/home';
import { heroSection } from './documents/hero-section';
import { galleryItem } from './documents/gallery-item';
import { heroSectionSlide } from './objects/hero-section-slide';
import { news } from '@/sanity/schema-types/pages/news';
import { newsArticle } from './documents/news-article';
import { gallery } from '@/sanity/schema-types/pages/gallery';

const pages = [about, home, news, gallery];
const objects = [accessibleImage, callToAction, heroSectionSlide, galleryItem];
const documents = [sponsor, heroSection, newsArticle];

export const schemaTypes = [...pages, ...objects, ...documents];
