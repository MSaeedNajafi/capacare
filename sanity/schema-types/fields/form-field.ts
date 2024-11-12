import { defineField, defineType, ValidationContext } from 'sanity';

interface FormFieldOption {
  title: string;
  value: string;
}

interface FormFieldParent {
  type: string;
  [key: string]: unknown;
}

const fieldTypeOptions: FormFieldOption[] = [
  { title: 'Text Input', value: 'text' },
  { title: 'Email', value: 'email' },
  { title: 'Textarea', value: 'textarea' },
  { title: 'Select', value: 'select' },
  { title: 'Checkbox', value: 'checkbox' },
  { title: 'File Upload', value: 'file' },
];

export const formField = defineType({
  name: 'formField',
  title: 'Form Field',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Field Label',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'identifier',
      title: 'Field Identifier',
      type: 'slug',
      options: {
        source: 'label',
        maxLength: 200,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'type',
      title: 'Field Type',
      type: 'string',
      options: {
        list: fieldTypeOptions,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'required',
      title: 'Required Field',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'options',
      title: 'Options',
      type: 'array',
      of: [{ type: 'string' }],
      hidden: ({ parent }) => (parent as FormFieldParent)?.type !== 'select',
    }),
    defineField({
      name: 'acceptedFileTypes',
      title: 'Accepted File Types',
      type: 'array',
      of: [{ type: 'string' }],
      initialValue: ['image/*', 'application/pdf'],
      hidden: ({ parent }) => (parent as FormFieldParent)?.type !== 'file',
      description: 'Enter MIME types (e.g., image/*, application/pdf, etc.)',
      validation: (Rule) =>
        Rule.custom((fileTypes, context: ValidationContext) => {
          const parent = context.parent as FormFieldParent;
          if (parent?.type === 'file' && (!fileTypes || fileTypes.length === 0)) {
            return 'File upload fields must specify at least one accepted file type';
          }
          return true;
        }),
    }),
    defineField({
      name: 'maxFileSize',
      title: 'Maximum File Size (in MB)',
      type: 'number',
      initialValue: 5,
      hidden: ({ parent }) => (parent as FormFieldParent)?.type !== 'file',
      validation: (Rule) =>
        Rule.custom((maxSize, context: ValidationContext) => {
          const parent = context.parent as FormFieldParent;
          if (parent?.type === 'file') {
            if (!maxSize) return 'Maximum file size is required';
            if (maxSize <= 0) return 'Maximum file size must be greater than 0';
            if (maxSize > 100) return 'Maximum file size cannot exceed 100MB';
          }
          return true;
        }),
    }),
  ],
});
