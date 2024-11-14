import { form } from '@/sanity/schema-types/documents/form';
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
import { contact } from '@/sanity/schema-types/pages/contact';
import { formField } from '@/sanity/schema-types/fields/form-field';
import { trainer } from '@/sanity/schema-types/pages/trainer';
import { student } from '@/sanity/schema-types/pages/student';
import { donate } from '@/sanity/schema-types/pages/donate';
import { SchemaTypeDefinition } from 'sanity';
import { bankTransferDetails } from '@/sanity/schema-types/documents/bank-transfer-details';

const pages = [about, home, news, gallery, contact, trainer, student, donate];
const documents = [sponsor, heroSection, newsArticle, galleryItem, form, bankTransferDetails];
const fields = [accessibleImage, callToAction, heroSectionSlide, portableTextEditor, formField];

export const schemaTypes: SchemaTypeDefinition[] = [...pages, ...fields, ...documents];
