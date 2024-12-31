import { TbReport } from 'react-icons/tb';
import { defineField, defineType, FileValue, ObjectInputProps } from 'sanity';
import { PdfUploadWrapper } from '../../../../components/pdf-uploads/pdf-upload-wrapper';

export const report = defineType({
  name: 'report',
  type: 'document',
  description: 'Use this functionality to add a single report PDF for display on the website.',
  icon: TbReport,
  fields: [
    defineField({
      name: 'pdfTitle',
      type: 'string',
      title: 'PDF Title',
      description: 'The title of the PDF.',
    }),
    defineField({
      name: 'pdfFile',
      type: 'file',
      title: 'PDF File',
      description: 'Upload the PDF file for the report.',
      options: {
        accept: '.pdf',
        storeOriginalFilename: true,
      },
      validation: (Rule) => Rule.required(),
      components: {
        input: PdfUploadWrapper as React.ComponentType<ObjectInputProps<FileValue>>,
      },
    }),
    defineField({
      name: 'thumbnail',
      type: 'image',
      title: 'PDF Thumbnail',
      description: 'Upload a thumbnail image for this PDF.',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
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
