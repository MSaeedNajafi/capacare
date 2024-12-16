import { TbReport } from 'react-icons/tb';
import { defineField, defineType } from 'sanity';
import PdfUpload from '../../../src/components/PdfUpload';

export const annualReport = defineType({
  name: 'annualReport',
  type: 'document',
  description:
    'Use this functionality to add a single annual report PDF for display on the website. The uploaded PDF will appear in the Annual Report section, allowing users to view or download it.',
  icon: TbReport,
  fields: [
    defineField({
      name: 'pdfTitle',
      type: 'string',
      title: 'PDF Title',
      description: 'The title of the PDF.',
    }),
    //
    defineField({
      name: 'pdfFile',
      type: 'file',
      title: 'PDF File',
      description: 'Upload the PDF file for the annual report.',
      options: {
        accept: '.pdf',
      },
      validation: (Rule) => Rule.required(),
      components: {
        input: PdfUpload,
      },
    }),
    // defineField({
    //   name: 'thumbnail',
    //   type: 'image',
    //   title: 'Thumbnail',
    //   description: 'Upload a thumbnail image for this PDF.',
    //   options: {
    //     hotspot: true, // Allows cropping and focus adjustment
    //   },
    //   validation: (Rule) => Rule.required(),
    // }),
    //
    // {
    //   name: 'title',
    //   title: 'PDF File',
    //   type: 'string',
    //   description: 'Upload the PDF file for the annual report.',
    //   components: {
    //     input: PdfUpload,
    //   },
    //   validation: (Rule) => Rule.required(),
    // },
  ],
  preview: {
    select: {
      title: 'pdfTitle',
      media: 'thumbnail',
    },
    prepare({ title, media }) {
      return {
        title,
        media,
      };
    },
  },
});
