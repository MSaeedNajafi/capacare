import { SanityImageType } from '@/lib/common-types/image';

export type ContactPageContent = {
  _id: string;
  _type: 'contact';
  contactTitle: string;
  contactSubtitle: string;
  featuredImage: {
    image: SanityImageType;
    alt: string;
  };
  formSectionTitle: string;
  formSectionSubtitle: string;
  contactForm: ContactForm;
};

export interface ContactForm {
  _id: string;
  _type: 'form';
  title: string;
  fields: FormField[];
  submitButtonText: string;
}

export interface FormField {
  _key: string;
  label: string;
  identifier: string;
  type: string;
  required: boolean;
  placeholder?: string;
  options?: string[];
  maxFileSize?: number;
  acceptedFileTypes?: string[];
}
