import { TbReport } from 'react-icons/tb';
import { defineField, defineType } from 'sanity';
import PdfUpload from '../../../src/components/PdfUpload';

// TODO: change name to pdf report section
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
    // add optional custom thumbnail here.
    defineField({
      name: 'thumbnail',
      type: 'image',
      title: 'PDF Thumbnail',
      description:
        'Upload a thumbnail image for this PDF. If a thumbnail is uploaded, it will be displayed as the thumbnail for the PDF. If no thumbnail is provided, the first page of the PDF will be used as the thumbnail image.',
      options: {
        hotspot: true, // Allows cropping and focus adjustment
      },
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
