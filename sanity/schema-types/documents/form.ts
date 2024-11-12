import { defineType, defineField } from 'sanity';

type FieldType = 'text' | 'email' | 'textarea' | 'select' | 'checkbox' | 'file';

interface FormField {
  _type: 'formField';
  label: string;
  identifier: {
    _type: 'slug';
    current: string;
  };
  type: FieldType;
  required: boolean;
  options?: string[];
  acceptedFileTypes?: string[];
  maxFileSize?: number;
}

interface FormDocument {
  _type: 'form';
  title: string;
  fields: FormField[];
  submitButtonText: string;
}

export const form = defineType({
  name: 'form',
  title: 'Form',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Form Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'fields',
      title: 'Form Fields',
      type: 'array',
      of: [{ type: 'formField' }],
      // validation: (Rule) => Rule.required().min(1, 'Form must have at least one field')
    }),
    defineField({
      name: 'submitButtonText',
      title: 'Submit Button Text',
      type: 'string',
      initialValue: 'Submit',
      validation: (Rule) => Rule.required(),
    }),
  ],
});
