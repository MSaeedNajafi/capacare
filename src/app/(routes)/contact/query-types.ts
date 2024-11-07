export interface FormField {
  _key: string;
  label: string;
  identifier: {
    _type: 'slug';
    current: string;
  };
  type: string;
  required: boolean;
  placeholder?: string;
  options?: string[];
}

export interface ContactForm {
  _id: string;
  _type: 'form';
  title: string;
  fields: FormField[];
  submitButtonText: string;
}

export type ContactPageContent = {
  _id: string;
  _type: 'contact';
  contactTitle: string;
  contactSubtitle: string;
  contactForm: ContactForm;
};
