import { sectionColors } from '@/components/section';

export interface CustomForm {
  _id: string;
  _type: 'form';
  title: string;
  subtitle: string;
  background: sectionColors;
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

export interface FormData {
  [key: string]: string | File;
}

export interface FormErrors {
  [key: string]: string;
}

export interface ContactFormProps {
  form: CustomForm;
}
