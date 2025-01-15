# Working with Galleries

The gallery system provides a flexible way to create and manage image collections across your website. This document will guide you through understanding, creating, and implementing gallery functionality effectively in your content management system. The system has been designed with a three-tier architecture that separates individual images, gallery sections, and page-level presentation to provide maximum flexibility while maintaining consistency.

In the frontend the gallery items can be hovered over on desktop to show the item descriptions. The items can also be clicked to image in a larger view.

In the initial design the gallery section is mainly meant to be used on the Gallery page.

## Understanding the Structure

Our gallery implementation uses a three-tier architecture that separates content, presentation, and page-level concerns. This separation allows for flexible content reuse while maintaining consistent styling and organization. The structure consists of gallery items (individual images), gallery sections (organized collections), and gallery page (complete page layout).

### Gallery Items (First Tier)

Gallery items represent the foundational content of your gallery system. Each gallery item encapsulates an individual image and its associated metadata. A gallery item contains:

Required Elements:

- Image title for identification
- Image description for context and accessibility
- Image file that meets accessibility standards

Gallery items serve as reusable components that can be included in different gallery sections across your website. They're designed to be managed independently, allowing you to maintain a library of images that can be used in various contexts.

### Gallery Sections (Second Tier)

Gallery sections organize collections of gallery items into cohesive displays. Each gallery section manages both the content selection and presentation settings for a group of images. A gallery section requires:

Required Elements:

- Preview title for CMS identification
- Section title displayed on the website
- Section subtitle for additional context
- Background theme selection (White or Secondary)
- Collection of gallery items

The gallery section allows you to:

- Group related images together
- Apply consistent styling through background themes
- Maintain independent collections that can be reused
- Create focused presentations for specific purposes

### Gallery Pages (Third Tier)

The gallery page serves as the top-level container that brings everything together. It manages page-level concerns such as SEO and overall layout. A gallery page requires:

Required Elements:

- Preview title for CMS identification
- Page builder configuration reference
- SEO metadata settings

The gallery page enables you to:

- Configure overall page presentation
- Manage SEO settings
- Integrate with your site's page building system
- Coordinate multiple gallery sections if needed

## Creating Your Gallery

### Step 1: Creating Gallery Items

Begin by creating your individual gallery items:

1. Navigate to Gallery Items in your Sanity Studio
2. Create a new gallery item:
   - Add a clear, descriptive title
   - Write a meaningful description
   - Upload and configure your image
3. Ensure all required metadata is complete
4. Publish your gallery item

### Step 2: Configuring Gallery Sections

After creating gallery items, organize them into sections:

1. Navigate to Gallery Sections in Sanity Studio
2. Create a new gallery section:
   - Set the preview title for CMS organization
   - Configure the section title and subtitle
   - Choose the background theme
   - Select and arrange gallery items
3. Review the section preview
4. Publish your gallery section

### Step 3: Updating the Gallery Page

Finally, update your gallery page:

1. Navigate to Gallery in Sanity Studio trough Pages
2. Select the Gallery page from list of available pages
3. Select the new Gallery section you just created
4. Publish your updated gallery page

## Content Organization

### Working with Gallery Items

Your gallery items should follow these guidelines:

Image Selection:

- Use high-quality, optimized images
- Maintain consistent aspect ratios when possible
- Consider file size and loading performance

Metadata Management:

- Write clear, descriptive titles
- Provide detailed, accessible descriptions
- Use consistent naming conventions

### Structuring Gallery Sections

Organize your sections effectively:

Content Grouping:

- Group related images together
- Consider user navigation and flow
- Maintain logical content ordering

Visual Presentation:

- Choose appropriate background themes
- Balance section sizes
- Consider visual hierarchy

### Content Groups

The gallery section uses content groups to organize fields:

General Group:

- Section title and subtitle
- Background theme selection
- General configuration options

Gallery Items Group:

- Gallery item references
- Collection management tools

## Example Configurations

### Basic Portfolio Section

```
Gallery Section:
Preview Title: "Main Portfolio Display"
Title: "Our Work"
Subtitle: "Exploring Our Creative Journey"
Background: White
Gallery Items:
  - Portfolio Image 1
  - Portfolio Image 2
  - Portfolio Image 3
```

### Project Showcase Page

```
Gallery Page:
Preview Title: "Project Gallery 2024"
Page Builder: Gallery Layout
SEO:
  Title: "Our Project Portfolio 2024"
  Description: "Explore our latest work"

Gallery Section 1:
  Title: "Featured Projects"
  Subtitle: "Highlight Reel"
  Background: Secondary
  Items: [Featured Project Images]

Gallery Section 2:
  Title: "Recent Work"
  Subtitle: "Latest Additions"
  Background: White
  Items: [Recent Project Images]
```

## Troubleshooting

### Content Management Issues

When gallery items aren't appearing in sections:

- Verify item publication status
- Refresh the webpage a few times for cache to update and the changes to become visible
- Check reference field connections
- Confirm item permissions and access

When sections aren't displaying properly:

- Review background theme settings
- Check title and subtitle configuration
- Verify gallery item references

### Technical Considerations

For optimal performance:

- Monitor image file sizes
- Optimize all images before upload. Try to get image size as low as possible. Larger image sizes affect the loading speed of the site. Max file size of 500kb is recommended. You can use sites such as https://www.adobe.com/express/feature/image/resize to resize you large images.
- Implement lazy loading where appropriate
- Consider mobile responsiveness
- Test across different devices and browsers

## Best Practices

Create maintainable gallery structures by:

- Using clear, consistent naming conventions
- Organizing content into logical sections
- Maintaining proper image optimization
- Considering accessibility requirements
- Planning for content reuse

Remember that this three-tier structure allows for maximum flexibility while maintaining organized content management. Gallery items can be reused across different sections, sections can be styled independently, and pages can incorporate multiple sections as needed.
