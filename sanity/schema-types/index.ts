import { galleryItem } from '@/sanity/schema-types/documents/gallery-item';
import { heroSection } from '@/sanity/schema-types/documents/hero-section';
import { newsArticle } from '@/sanity/schema-types/documents/news-article';
import { sponsor } from '@/sanity/schema-types/documents/sponsor';
import { accessibleImage } from '@/sanity/schema-types/fields/accessible-image';
import { callToAction } from '@/sanity/schema-types/fields/call-to-action';
import { heroSectionSlide } from '@/sanity/schema-types/fields/hero-section-slide';
import { portableTextEditor } from '@/sanity/schema-types/fields/portable-text-editor';
import { about } from '@/sanity/schema-types/pages/about';
import { gallery } from '@/sanity/schema-types/pages/gallery';
import { home } from '@/sanity/schema-types/pages/home';
import { news } from '@/sanity/schema-types/pages/news';
import { SchemaTypeDefinition } from 'sanity';
import { annualReport } from '@/sanity/schema-types/documents/annual-report';

const pages = [about, home, news, gallery];
const fields = [accessibleImage, callToAction, heroSectionSlide, portableTextEditor];
const documents = [sponsor, heroSection, newsArticle, galleryItem, annualReport];

export const schemaTypes: SchemaTypeDefinition[] = [...pages, ...fields, ...documents];
