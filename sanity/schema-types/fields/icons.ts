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
              validation: (Rule) => Rule.required(),
              description: 'Select a platform icon. Each platform can only be used once.',
            }),
            defineField({
              name: 'url',
              title: 'URL',
              type: 'url',
              hidden: ({ parent }) => ['FiMail', 'FiMapPin'].includes(parent?.platform),
              description: 'Add the URL for this platform.',
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'string',
              hidden: ({ parent }) => !['FiMail', 'FiMapPin'].includes(parent?.platform),
              description: 'Optional description, available for Email or Location.',
            }),
          ],
        },
      ],
      validation: (Rule) =>
        Rule.custom((platforms) => {
          if (!platforms) return true; // If no platforms, return true (valid)

          // Ensure platforms are unique
          const platformsArray = platforms as { platform: string }[];
          const platformNames = platformsArray.map((p) => p.platform);
          const duplicates = platformNames.filter((value, index, self) => self.indexOf(value) !== index);

          if (duplicates.length) {
            return `Duplicate platform selected: ${duplicates.join(', ')}`;
          }

          return true;
        }).unique(),
    }),
  ],
});

// export const Icons = defineType({
//   name: 'icons',
//   title: 'Icons',
//   type: 'object',
//   fields: [
//     defineField({
//       name: 'platforms',
//       title: 'Platforms',
//       type: 'array',
//       of: [
//         {
//           type: 'object',
//           fields: [
//             defineField({
//               name: 'platform',
//               title: 'Platform',
//               type: 'string',
//               options: {
//                 list: [
//                   { title: 'Facebook', value: 'FiFacebook' },
//                   { title: 'Instagram', value: 'FiInstagram' },
//                   { title: 'Email', value: 'FiMail' },
//                   { title: 'Location', value: 'FiMapPin' },
//                   { title: 'Twitter', value: 'FiTwitter' },
//                   { title: 'LinkedIn', value: 'FiLinkedin' },
//                   { title: 'YouTube', value: 'FiYoutube' },
//                   { title: 'Pinterest', value: 'FiPinterest' },
//                   { title: 'Snapchat', value: 'FiSnapchat' },
//                   { title: 'WhatsApp', value: 'FiWhatsapp' },
//                   { title: 'Telegram', value: 'FiSend' },
//                   { title: 'GitHub', value: 'FiGithub' },
//                   { title: 'Dribbble', value: 'FiDribbble' },
//                 ],
//               },
//               description: 'Select a platform icon.',
//             }),
//             defineField({
//               name: 'url',
//               title: 'URL',
//               type: 'url',
//               description: 'Add the URL for this platform.',
//             }),
//           ],
//         },
//       ],
//     }),
//   ],
// });
