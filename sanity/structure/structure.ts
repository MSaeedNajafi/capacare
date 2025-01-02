import { addDocumentTypeListItem } from '@/sanity-utils/add-document-type-list-item';
import { pagesStructureItems } from '@/sanity/structure/pages/pages-structure-items';
import {
  BsFileRichtext,
  BsLayoutTextWindowReverse,
  BsImage,
  BsNewspaper,
  BsList,
  BsCardHeading,
  BsFileText,
  BsPalette,
  BsViewList,
  BsHeart,
  BsBank,
  BsCollectionPlay,
  BsGrid,
} from 'react-icons/bs';
import { StructureBuilder } from 'sanity/structure';

export const structure = (S: StructureBuilder) =>
  S.list()
    .title('Content')
    .items([
      pagesStructureItems(S),
      addDocumentTypeListItem(S, 'page', 'Page builder', BsFileRichtext),

      addDocumentTypeListItem(S, 'hero', 'Hero Sections', BsLayoutTextWindowReverse),
      addDocumentTypeListItem(S, 'heroSlide', 'Hero Items', BsImage),

      addDocumentTypeListItem(S, 'carousel', 'Carousel Sections', BsCollectionPlay),
      addDocumentTypeListItem(S, 'carouselItem', 'Carousel Items', BsImage),

      addDocumentTypeListItem(S, 'newsSection', 'News Sections', BsNewspaper),
      addDocumentTypeListItem(S, 'newsArticle', 'News Items', BsImage),

      addDocumentTypeListItem(S, 'formSection', 'Form Sections', BsFileText),

      addDocumentTypeListItem(S, 'gallerySection', 'Gallery Sections', BsPalette),
      addDocumentTypeListItem(S, 'galleryItem', 'Gallery Items', BsImage),

      addDocumentTypeListItem(S, 'tabsSection', 'Tabs Sections', BsViewList),
      addDocumentTypeListItem(S, 'tabItem', 'Tab Items', BsImage),

      addDocumentTypeListItem(S, 'informationCardSection', 'Information Cards Section', BsCardHeading),
      addDocumentTypeListItem(S, 'informationCard', 'Information Card Items', BsImage),

      addDocumentTypeListItem(S, 'donateSection', 'Donate Sections', BsHeart),

      addDocumentTypeListItem(S, 'countryPaymentMethod', 'Country specific payment methods', BsBank),
      addDocumentTypeListItem(S, 'bankTransferDetails', 'Bank Transfer Details', BsBank),

      addDocumentTypeListItem(S, 'reportSection', 'Report Sections', BsList),
      addDocumentTypeListItem(S, 'report', 'Report items', BsList),

      addDocumentTypeListItem(S, 'footerBuilder', 'Footers', BsGrid),
    ]);
