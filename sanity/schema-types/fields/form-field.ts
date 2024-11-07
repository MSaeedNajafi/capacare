import { defineField, defineType } from 'sanity';

interface FormFieldOption {
  title: string;
  value: string;
}

const fieldTypeOptions: FormFieldOption[] = [
  { title: 'Text Input', value: 'text' },
  { title: 'Email', value: 'email' },
  { title: 'Textarea', value: 'textarea' },
  { title: 'Select', value: 'select' },
  { title: 'Checkbox', value: 'checkbox' },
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
      hidden: ({ parent }) => parent?.type !== 'select',
      // validation: (Rule) =>
      //   Rule.custom((options, context) => {
      //     if (context.parent?.type === 'select' && (!options || options.length === 0)) {
      //       return 'Select fields must have at least one option';
      //     }
      //     return true;
      //   })
    }),
  ],
});
