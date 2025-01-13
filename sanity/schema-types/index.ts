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
import { gallerySection } from '@/sanity/schema-types/builder/sections/gallery/gallery-section';
import { news } from '@/sanity/schema-types/pages/news';
import { SchemaTypeDefinition } from 'sanity';
import { bankTransferDetails } from '@/sanity/schema-types/documents/bank-transfer-details';
import { page as pageBuilder } from '@/sanity/schema-types/builder/page';
import { newsSection } from '@/sanity/schema-types/builder/sections/news/news';
import { carousel } from '@/sanity/schema-types/builder/sections/carousel/carousel';
import { heroSlide } from '@/sanity/schema-types/builder/sections/hero/hero-slide';
import { carouselItem } from '@/sanity/schema-types/builder/sections/carousel/carousel-item';
import { home } from '@/sanity/schema-types/pages/home';
import { formSection } from '@/sanity/schema-types/builder/sections/form/form';
import { navigation } from '@/sanity/schema-types/documents/navigation/navigation';
import { galleryPage } from '@/sanity/schema-types/pages/gallery';
import { tabsSection } from '@/sanity/schema-types/builder/sections/tabs/tabs';
import { tabItem } from '@/sanity/schema-types/builder/sections/tabs/tab-item';
import { iconItem } from '@/sanity/schema-types/documents/icon-item';
import { informationCardSection } from '@/sanity/schema-types/builder/sections/information-cards/information-cards';
import { informationCard } from '@/sanity/schema-types/builder/sections/information-cards/information-card';
import { contact } from '@/sanity/schema-types/pages/contact';
import { formField } from '@/sanity/schema-types/fields/form-field';
import { trainer } from '@/sanity/schema-types/pages/trainer';
import { student } from '@/sanity/schema-types/pages/student';
import { donate } from '@/sanity/schema-types/pages/donate';
import { reportSection } from '@/sanity/schema-types/builder/sections/report-section/report-section';
import { report } from '@/sanity/schema-types/builder/sections/report-section/report-item';
import { donateSection } from '@/sanity/schema-types/builder/sections/donate/donate';
import { countryPaymentMethod } from '@/sanity/schema-types/builder/sections/donate/country-payment-method';
import { spacingBlock } from '@/sanity/schema-types/fields/spacing-block';
import { logo } from '@/sanity/schema-types/fields/logo';
import { description } from '@/sanity/schema-types/fields/description';
import { Icons as icons } from '@/sanity/schema-types/fields/icons';
import { address } from '@/sanity/schema-types/fields/address';
import { separator } from '@/sanity/schema-types/fields/separator';
import { footerBuilder } from '@/sanity/schema-types/documents/footer/footer-builder';
import { footer } from '@/sanity/schema-types/documents/footer/footer';
import { link } from '@/sanity/schema-types/fields/link';
import { termsOfService } from '@/sanity/schema-types/pages/terms-of-service';
import { privacyPolicy } from '@/sanity/schema-types/pages/privacy-policy';
import { countryDonorboxForm } from '@/sanity/schema-types/builder/sections/donate/country-donorbox-form';
import { stripeSuccessPage } from '@/sanity/schema-types/pages/stripe-success-page';

const pages = [about, home, news, contact, trainer, student, donate, termsOfService, privacyPolicy];
const fields = [
  accessibleImage,
  heroSectionSlide,
  portableTextEditor,
  formField,
  callToAction,
  iconItem,
  logo,
  description,
  icons,
  address,
  separator,
  link,
];
const documents = [
  pageBuilder,
  heroSection,
  newsArticle,
  galleryItem,
  form,
  bankTransferDetails,
  sponsor,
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
  informationCardSection,
  informationCard,
  reportSection,
  report,
  donateSection,
  countryDonorboxForm,
  countryPaymentMethod,
  stripeSuccessPage,
  spacingBlock,
  footerBuilder,
  footer,
];

export const schemaTypes: SchemaTypeDefinition[] = [...pages, ...fields, ...documents];
