import { SanityImageType } from '@/lib/common-types/image';
import { CustomForm } from '@/lib/common-types/custom-form';

export type ContactPageContent = {
  contactTitle: string;
  contactSubtitle: string;
  featuredImage: {
    image: SanityImageType;
    alt: string;
  };
  formSectionTitle: string;
  formSectionSubtitle: string;
  contactForm: CustomForm;
};
