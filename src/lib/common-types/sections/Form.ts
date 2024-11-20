import { CustomForm } from '@/lib/common-types/custom-form';

export type FormSection = {
  _type: 'formSection';
  _key: string;
  _ref: string;
  title: string;
  subtitle: string;
  contactForm: CustomForm;
};
