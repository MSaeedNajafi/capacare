# Working with News Articles

The news articles section serves as a dynamic way to publish and manage news content on your website. This document will guide you through understanding, creating, and implementing news articles and news sections effectively in your content management system. The news system has been designed to present both featured articles and chronological news content.

Originally the news section component is being used on two pages. The homepage and the news page. On homepage only the three featured articles are shown, since the "Show more articles" toggle is switched to off. Another version of the same news section is used on the News page, but the "Show more articles" toggle is switched ON. This means that below the three featured articles we also load older articles.

## Understanding the Structure

Our news implementation uses a two-tier structure that provides both flexibility and control. At its foundation, we have individual news articles that contain specific content elements. These articles are then organized within a news section, which manages how the articles are presented to create a cohesive news experience.

### The News Section

Think of the news section as an organized collection of your articles. It determines not only which articles appear but also how they're presented through visual styling and organization. Every news section requires:

- A preview title that helps you identify it in the CMS (required)
- A section title and subtitle (required)
- A background theme selection (required)
- Exactly three featured news articles (required)
- Optional "More Articles" section for additional content

The news section allows you to:

- Feature specific articles through drag-and-drop functionality
- Choose between different background themes (White or Secondary)
- Enable an additional articles section for comprehensive coverage
- Maintain consistent presentation across your news content

### Individual News Articles

Each news article represents a complete piece of content. A complete news article combines:

Required Elements:

- Article Title
- Article Subtitle
- Description (120-180 characters)
- Featured Image (must be accessible)
- Author Name (defaults to "Capacare")
- Publication Date and Time
- URL Slug
- Article Content (using the portable text editor)

Optional Elements:

- Author Avatar (defaults to a standard icon if not provided)

## Creating Your News Content

### Creating Individual Articles

1. Start in the Content tab of your Sanity Studio
2. Choose "News Article" from the available document types
3. Select the "+" button to initiate document creation
4. Complete the essential fields:
   - Title: Enter your article title
   - Subtitle: Add a supporting subtitle
   - Description: Provide a brief overview (120-180 characters)
   - Featured Image: Upload an accessible image
   - Author Details: Add name and optional avatar
   - Publication Date: Set the release timing
   - Slug: Generate or customize your URL path
5. Create your article content using the portable text editor
6. Save your work by clicking "Publish"

### Setting Up the News Section

1. Start in the Content tab of your Sanity Studio
2. Choose "News Section" from the available document types
3. Configure the identification details:
   - Preview Title: Add a clear, identifiable name (required)
   - Title: Include section title (required)
   - Subtitle: Add supporting text (required)
4. Select the background theme:
   - White (background)
   - Secondary
5. Build your featured articles collection:
   - Add exactly three published articles
   - Use drag-and-drop to arrange their order
6. Configure the "More Articles" section (optional):
   - Enable the feature through the toggle
   - Add a title for the additional articles section
7. Publish your completed news section

### Adding News to Pages

After creating your news section, you'll need to add it into your website's pages.

1. Navigate to Pages in your Sanity Studio
2. Select the appropriate page from the list of available pages (News)
3. Within the page builder configuration, select your newly created news section
4. Publish your updated page

## Content Guidelines

### Creating Effective Text Content

Your text hierarchy should flow naturally across different elements:

The Article Title should:

- Be clear and engaging
- Accurately reflect the content
- Follow headline writing best practices

The Article Subtitle should:

- Expand on the title
- Provide additional context
- Maintain reader interest

The Description should:

- Summarize the key points
- Stay within the 120-180 character limit
- Work effectively as a standalone excerpt
- Engage readers to click through

Article Content should:

- Use the portable text editor effectively
- Maintain consistent formatting
- Include appropriate subheadings
- Break content into digestible paragraphs

### Working with Visual Elements

Featured Images require careful consideration:

- Choose high-quality, accessible images
- Maintain consistent aspect ratios
- Ensure images are optimized for web performance
- Include meaningful alt text for accessibility

Author Avatars should:

- Be professional and appropriate
- Maintain consistent dimensions
- Be optimized for web delivery

## Technical Considerations

### Image Requirements

For optimal performance and accessibility:

- Featured images must implement the accessibleImage type
- Maintain consistent aspect ratios
- Optimize file sizes for web delivery
- Include descriptive alt text

### Performance Optimization

To maintain optimal site performance:

- Optimize all images before upload. Try to get image size as low as possible. Larger image sizes affect the loading speed of the site. Max file size of 500kb is recommended. You can use sites such as https://www.adobe.com/express/feature/image/resize to resize you large images.
- Use appropriate image formats
- Consider lazy loading for additional articles
- Regularly audit your content for outdated materials

### Mobile Responsiveness

Your news content should work flawlessly across devices:

- Test articles on various screen sizes
- Ensure text remains readable on smaller screens
- Verify that images scale appropriately
- Consider load times on slower connections

## Troubleshooting Common Issues

When articles aren't visible:

- Ensure all changes are published
- Refresh the webpage a few times for cache to update and the changes to become visible
- Verify the article is referenced in the news section
- Check that the publication date is correct
- Confirm all required fields are properly filled

For visual inconsistencies:

- Verify image dimensions and formatting
- Check description length limits
- Confirm background theme selection is appropriate

## Example Configurations

### Standard News Section

Perfect for:

- Regular news updates
- Organization announcements
- Industry insights

Structure example:

```
Title: "Latest News"
Subtitle: "Stay updated with our latest developments"
Background: White
Featured Articles: 3 selected articles
More Articles: Enabled with chronological listing
```

### Event Coverage Section

Ideal for:

- Conference coverage
- Multi-day events
- Special announcements

Structure example:

```
Title: "Event Coverage"
Subtitle: "Complete coverage of our annual conference"
Background: Secondary
Featured Articles: 3 key event stories
More Articles: Enabled for comprehensive coverage
```

Remember to reference the example news sections provided in your CMS for additional guidance and inspiration. These examples demonstrate the intended design patterns and can serve as valuable templates for your own news content.
