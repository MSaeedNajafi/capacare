# Working with Information Cards

The Information Cards system provides a flexible way to create and organize content cards across your website. This document will guide you through understanding, creating, and implementing information card functionality in your content management system. The system has been designed with a two-tier architecture that separates individual information cards from card sections, providing maximum flexibility while maintaining consistency.

The primary purpose of information cards is to present users with easily digestible chunks of information. When implemented on a page, the system creates a visually balanced layout where an optional featured image is displayed to the left of the information cards. This image automatically stretches vertically to match the height of the adjacent cards, creating a cohesive and professional appearance.

## Understanding the Structure

Our Information Cards implementation uses a two-tier architecture that separates content creation from presentation concerns. This separation allows for flexible content reuse while maintaining consistent styling. The structure consists of information card items (individual content pieces) and information card sections (organized collections).

### Information Card Items (First Tier)

Information card items represent the foundational content of your system. Each card item encapsulates a piece of content and its associated metadata. An information card item contains:

Required Elements:

- Preview title for CMS identification
- Information card header title displayed on the website
- Content created using the portable text editor

Optional Elements:

- Material Design icon for visual enhancement in the card header

Information card items serve as reusable components that can be included in different card sections across your website. They're designed to be managed independently, allowing you to maintain a library of content that can be used in various contexts.

### Information Card Sections (Second Tier)

Information card sections organize collections of card items into cohesive displays. Each section manages both the content selection and presentation settings for a group of cards. An information card section requires:

Required Elements:

- Preview title for CMS identification
- Background theme selection (White or Secondary)

Optional Elements:

- Section title displayed on the website
- Section subtitle for additional context
- Associated image to accompany the cards
- Collection of information card items

## Creating Your Information Cards

### Step 1: Creating Information Card Items

Begin by creating your individual information card items:

1. Navigate to Information Card Items in your Sanity Studio
2. Create a new information card item:
   - Add a clear, descriptive preview title for CMS use (this won't be shown on the website)
   - Set the public-facing card header title that will appear above the content
   - Create your content using the portable text editor
   - Optionally add a Material Design icon to enhance the card header
3. Ensure all required metadata is complete
4. Publish your information card item

### Step 2: Configuring Information Card Sections

After creating card items, organize them into sections:

1. Navigate to Information Card Sections in Sanity Studio
2. Create a new information card section:
   - Set the preview title for CMS organization
   - Configure the optional section title and subtitle
   - Choose the background theme (White or Secondary)
   - Select and arrange information card items
   - Optionally add an image to accompany the cards
3. Review the section preview
4. Publish your information card section

### Step 3: Adding Information Cards to Pages

Finally, implement your information cards on the desired page:

1. Navigate to your desired page in Sanity Studio through Pages
2. Select the page from the list of available pages
3. Add the new Information Card section you created
4. Publish your updated page

## Content Organization

The information card section uses content groups to organize fields:

### General Group

Fields in this group control the overall section presentation:

- Section title
- Section subtitle
- Background theme selection (White or Secondary)
- Section image

### Information Cards Group

This group manages the collection of card items:

- Array of references to information card items

## Content Management Guidelines

### Working with Information Card Items

Your information card items should follow these guidelines:

Content Creation:

- Write clear, descriptive preview titles for CMS organization
- Create engaging, focused content for each card
- Use consistent content structure across related cards
- Consider content length and readability

Icon Usage:

- Use Material Design icons consistently when implemented
- Choose icons that clearly represent the card's content
- Maintain visual consistency across related cards

### Structuring Information Card Sections

Organize your sections effectively:

Content Grouping:

- Group related information card items together
- Consider user reading patterns
- Maintain logical card ordering

Visual Presentation:

- Choose appropriate background themes
- Consider whether to include section images
- Maintain consistent visual hierarchy

## Best Practices

Create maintainable information card structures by:

- Using clear, descriptive titles for both CMS and public display
- Organizing related content into logical card groupings
- Maintaining consistent icon usage when implemented
- Considering content hierarchy within card sections
- Planning for content reuse across different sections

Remember that this two-tier structure allows for flexible content organization while maintaining consistent presentation. Information card items can be reused across different sections, and sections can be styled independently to match your website's design requirements.

## Troubleshooting

### Common Issues and Solutions

When card items aren't appearing in sections:

- Verify item publication status
- Check reference field connections
- Ensure proper content formatting in the portable text editor

When sections aren't displaying properly:

- Review background theme settings
- Check title and subtitle configuration
- Verify card item references
- Confirm image configurations

### Technical Considerations

For optimal performance:

- Keep card content concise and focused
- Use appropriate heading levels within card content
- Ensure accessibility of card navigation
- Test card layouts across different device sizes
- Optimize all images before upload. Try to get image size as low as possible. Larger image sizes affect the loading speed of the site. Max file size of 500kb is recommended. You can use sites such as https://www.adobe.com/express/feature/image/resize to resize you large images.
