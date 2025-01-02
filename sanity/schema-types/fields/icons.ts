import { defineField, defineType } from 'sanity';

export const Icons = defineType({
  name: 'icons',
  title: 'Icons',
  type: 'object',
  fields: [
    defineField({
      name: 'platforms',
      title: 'Platforms',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'platform',
              title: 'Platform',
              type: 'string',
              options: {
                list: [
                  { title: 'Facebook', value: 'FiFacebook' },
                  { title: 'Instagram', value: 'FiInstagram' },
                  { title: 'Email', value: 'FiMail' },
                  { title: 'Location', value: 'FiMapPin' },
                  { title: 'Twitter', value: 'FiTwitter' },
                  { title: 'LinkedIn', value: 'FiLinkedin' },
                  { title: 'YouTube', value: 'FiYoutube' },
                  { title: 'Pinterest', value: 'FiPinterest' },
                  { title: 'Snapchat', value: 'FiSnapchat' },
                  { title: 'WhatsApp', value: 'FiWhatsapp' },
                  { title: 'Telegram', value: 'FiSend' },
                  { title: 'GitHub', value: 'FiGithub' },
                  { title: 'Dribbble', value: 'FiDribbble' },
                ],
              },
              description: 'Select a platform icon.',
            }),
            defineField({
              name: 'url',
              title: 'URL',
              type: 'url',
              description: 'Add the URL for this platform.',
            }),
          ],
        },
      ],
    }),
  ],
});
