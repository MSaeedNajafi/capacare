import { form } from '@/sanity/schema-types/documents/form';
import { galleryItem } from '@/sanity/schema-types/builder/sections/gallery/gallery-item';
import { heroSection } from '@/sanity/schema-types/documents/hero-section';
import { hero } from '@/sanity/schema-types/builder/sections/hero/hero';
import { newsArticle } from '@/sanity/schema-types/documents/news-article';
import { sponsor } from '@/sanity/schema-types/documents/sponsor';
import { accessibleImage } from '@/sanity/schema-types/fields/accessible-image';
import { callToAction } from '@/sanity/schema-types/fields/call-to-action';
import { heroSectionSlide } from '@/sanity/schema-types/fields/hero-section-slide';
import { portableTextEditor } from '@/sanity/schema-types/fields/portable-text-editor';
import { about } from '@/sanity/schema-types/pages/about';
import { gallerySection } from '@/sanity/schema-types/builder/sections/gallery/gallerySection';
import { homepage } from '@/sanity/schema-types/pages/homepage';
import { news } from '@/sanity/schema-types/pages/news';
import { contact } from '@/sanity/schema-types/pages/contact';
import { formField } from '@/sanity/schema-types/fields/form-field';
import { trainer } from '@/sanity/schema-types/pages/trainer';
import { student } from '@/sanity/schema-types/pages/student';
import { donate } from '@/sanity/schema-types/pages/donate';
import { SchemaTypeDefinition } from 'sanity';
import { bankTransferDetails } from '@/sanity/schema-types/documents/bank-transfer-details';
import { page } from '@/sanity/schema-types/builder/page';
import { newsSection } from '@/sanity/schema-types/builder/sections/news/news';
import { carousel } from '@/sanity/schema-types/builder/sections/carousel/carousel';
import { heroSlide } from '@/sanity/schema-types/builder/sections/hero/hero-slide';
import { carouselItem } from '@/sanity/schema-types/builder/sections/carousel/carousel-item';
import { home } from '@/sanity/schema-types/builder/pages/home';
import { formSection } from '@/sanity/schema-types/builder/sections/form/form';
import { navigation } from '@/sanity/schema-types/documents/navigation/navigation';
import { galleryPage } from '@/sanity/schema-types/builder/pages/gallery';
import { tabsSection } from '@/sanity/schema-types/builder/sections/tabs/tabs';
import { tabItem } from '@/sanity/schema-types/builder/sections/tabs/tabItem';
import { iconItem } from '@/sanity/schema-types/documents/icon-item';
import { informationCardSection } from '@/sanity/schema-types/builder/sections/information-cards/information-cards';
import { informationCard } from '@/sanity/schema-types/builder/sections/information-cards/information-card';

const pages = [about, homepage, news, contact, trainer, student, donate];
const documents = [heroSection, newsArticle, galleryItem, form, bankTransferDetails, sponsor];
const fields = [accessibleImage, heroSectionSlide, portableTextEditor, formField, callToAction];

const builder = [
  home,
  page,
  hero,
  heroSlide,
  carousel,
  carouselItem,
  newsSection,
  formSection,
  navigation,
  galleryPage,
  gallerySection,
  tabsSection,
  tabItem,
  iconItem,
  informationCardSection,
  informationCard,
];

export const schemaTypes: SchemaTypeDefinition[] = [...pages, ...fields, ...documents, ...builder];
