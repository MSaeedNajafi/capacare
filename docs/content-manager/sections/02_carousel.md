# Working with Carousel Sections

The carousel section serves as a dynamic way to showcase multiple items in a rotating presentation format on your website. This document will guide you through understanding, creating, and implementing carousel sections effectively in your content management system. The carousel has been originally designed to present Capacare partners or "sponsors" on the homepage of the site.

## Understanding the Structure

Our carousel implementation uses a two-tier structure that provides both flexibility and control. At its foundation, we have individual carousel items that contain specific content elements. These items are then organized within a carousel container, which manages how the items work together to create a cohesive presentation.

### The Carousel Container

Think of the carousel container as an organized collection of your items. It determines not only which items appear but also how they're presented through visual styling and organization. Every carousel container requires:

- A preview title that helps you identify it in the CMS (required)
- At least one carousel item (required)
- A background theme selection (required)
- Optional title and subtitle for the overall section

The container allows you to:

- Arrange items through drag-and-drop functionality
- Add or remove items as needed
- Choose between different background themes (White or Secondary)
- Maintain multiple versions of carousel sections for different purposes

### Individual Carousel Items

Each carousel item represents a single entity in your carousel presentation. A complete carousel item combines:

Required Elements:

- Name (maximum 40 characters)
- Location (maximum 40 characters)
- Description (maximum 260 characters)
- Image (must be accessible)

Optional Elements:

- URL linking to additional content or external website

## Creating Your Carousel Section

### Creating Individual Items

1. Start in the Content tab of your Sanity Studio
2. Choose "Carousel Item" from the available document types
3. Select the "+" button to initiate document creation
4. Complete the essential fields:
   - Name: Enter your item title (max 40 characters)
   - Location: Add the relevant location (max 40 characters)
   - Description: Provide a brief description (max 260 characters)
   - Image: Upload an accessible image
5. Optionally add a URL if the item should link somewhere
6. Save your work by clicking "Publish"

### Setting Up the Carousel Container

1. Start in the Content tab of your Sanity Studio
2. Choose "Carousel" from the available document types
3. Configure the identification details:
   - Preview Title: Add a clear, identifiable name (required)
   - Title: Include section title if desired
   - Subtitle: Add supporting text if needed
4. Select the background theme:
   - White (background)
   - Secondary
5. Build your item collection:
   - Click "Add Item" in the Carousel Items group
   - Select your previously created items
   - Use drag-and-drop to arrange your items
6. Publish your completed carousel container

### Adding Carousel to Pages

After creating your carousel section, you'll need to add it into your website's pages.

1. Navigate to Pages in your Sanity Studio
2. Select the appropriate page from the list of available pages (Home in initial design)
3. Within the page builder configuration, select your newly created carousel section
4. Publish your updated page

## Content Guidelines

### Creating Effective Text Content

Your text hierarchy should flow naturally across different elements:

The Section Title (optional) should:

- Provide context for the entire carousel section
- Be concise and descriptive
- Set expectations for the content that follows

The Section Subtitle (optional) should:

- Expand on the section title
- Provide valuable supporting information
- Maintain clarity and brevity

Individual Item Content:

Names should:

- Be immediately recognizable
- Stay within the 40-character limit
- Be distinct from other items

Locations should:

- Be specific and accurate
- Stay within the 40-character limit
- Follow consistent formatting

Descriptions should:

- Be informative yet concise
- Stay within the 260-character limit
- Provide valuable context
- Maintain a consistent tone across items

### Working with Visual Elements

Images require careful consideration:

- Choose high-quality, accessible images that represent your content
- Maintain consistent dimensions across carousel items
- Ensure images are optimized for web performance
- Consider how images will appear in different carousel positions

URLs should:

- Link to relevant and maintained destinations
- Follow a consistent pattern (e.g., all external or all internal)
- Be regularly checked for validity

## Technical Considerations

### Image Requirements

For optimal performance and accessibility:

- Images must implement the accessibleImage type
- Maintain consistent aspect ratios across items
- Optimize file sizes for web delivery
- Include appropriate alt text for accessibility

### Performance Optimization

To maintain smooth carousel operation:

- Optimize all images before upload. Try to get image size as low as possible. Larger image sizes affect the loading speed of the site. Max file size of 500kb is recommended. You can use sites such as https://www.adobe.com/express/feature/image/resize to resize you large images.
- Consider lazy loading for items not immediately visible
- Remove unused items and carousel containers
- Regularly audit your content for outdated materials

### Mobile Responsiveness

Your carousel sections should work flawlessly across devices:

- Test your carousels on various screen sizes
- Ensure text remains readable on smaller screens
- Verify that touch interactions work properly on mobile devices
- Consider load times on slower connections

## Troubleshooting Common Issues

When changes aren't visible:

- Ensure all changes are published
- Refresh the webpage a few times for cache to update
- Verify the correct carousel container is referenced
- Check that items are properly linked in the container

For visual inconsistencies:

- Verify image dimensions and formatting
- Check text length limits aren't exceeded
- Confirm background theme selection is appropriate
- Ensure all required fields are properly filled

## Example Configurations

### Product Showcase Carousel

Perfect for:

- Featured products
- Service offerings
- Team member profiles

Structure example:

```
Title: "Our Featured Products"
Subtitle: "Discover our most popular solutions"
Background: White
Items:
  - Product A (with image, location, description)
  - Product B (with image, location, description)
  - Product C (with image, location, description)
```

### Testimonial Carousel

Ideal for:

- Client feedback
- Success stories
- Case studies

Structure example:

```
Title: "Client Success Stories"
Subtitle: "See what our clients have to say"
Background: Secondary
Items:
  - Testimonial 1 (with client image, location, quote)
  - Testimonial 2 (with client image, location, quote)
  - Testimonial 3 (with client image, location, quote)
```

Remember to reference the example carousels provided in your CMS for additional guidance and inspiration. These examples demonstrate the intended design patterns and can serve as valuable templates for your own carousel sections.
