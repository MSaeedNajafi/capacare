# Working with Tabs

The tabs system provides a flexible way to organize and present related content across your website. This document will guide you through understanding, creating, and implementing tab functionality effectively in your content management system. The system has been designed with a two-tier architecture that separates individual tab items and tab sections to provide maximum flexibility while maintaining consistency.

In the frontend, tabs can be clicked to switch between different content views. When configured with icons, they provide additional visual cues for navigation.

## Usage Guidelines

### Purpose and Best Practices

Tabs sections are designed primarily for organizing and presenting information in an easily digestible format for users. While there's no technical limit to the number of tabs you can create, we recommend limiting each section to 2-3 tabs for optimal user experience. This helps maintain clarity and prevents overwhelming your visitors with too many navigation options.

### Image Handling System

The tabs system implements a hierarchical approach to image display:

1. Section-Level Images

   - When an image is set at the tabs section level, it becomes the primary visual element
   - This image remains constant regardless of which tab is active
   - Any images set in individual tab items will be ignored

2. Tab-Level Images
   - If no section-level image is specified, the system will use images from individual tab items
   - Images will dynamically change as users switch between tabs
   - This allows for more dynamic visual presentation specific to each tab's content

This flexible image handling system allows you to choose between consistent visual presentation (section-level image) or dynamic content-specific visuals (tab-level images) based on your needs.

## Understanding the Structure

Our tabs implementation uses a two-tier architecture that separates content organization and presentation concerns. This separation allows for flexible content reuse while maintaining consistent styling. The structure consists of tab items (individual content pieces) and tab sections (organized collections).

### Tab Items (First Tier)

Tab items represent the foundational content of your tabs system. Each tab item encapsulates a piece of content and its associated metadata. A tab item contains:

Required Elements:

- Preview title for CMS identification
- Tab header title displayed on the website
- Unique key generated from the title
- Content created using the portable text editor

Optional Elements:

- Material Design icon for visual enhancement
- Associated image for visual content

Tab items serve as reusable components that can be included in different tab sections across your website. They're designed to be managed independently, allowing you to maintain a library of content that can be used in various contexts.

### Tab Sections (Second Tier)

Tab sections organize collections of tab items into cohesive displays. Each tab section manages both the content selection and presentation settings for a group of tabs. A tab section requires:

Required Elements:

- Preview title for CMS identification
- Background theme selection (White or Secondary)
- Collection of tab items

Optional Elements:

- Section title displayed on the website
- Section subtitle for additional context
- Single image that overrides individual tab images

## Creating Your Tabs

### Step 1: Creating Tab Items

Begin by creating your individual tab items:

1. Navigate to Tab Items in your Sanity Studio
2. Create a new tab item:
   - Add a clear, descriptive preview title for CMS use
   - Set the public-facing tab header title
   - Let the system generate a unique key from your title
   - Create your content using the portable text editor
   - Optionally add an icon and image
3. Ensure all required metadata is complete
4. Publish your tab item

### Step 2: Configuring Tab Sections

After creating tab items, organize them into sections:

1. Navigate to Tab Sections in Sanity Studio
2. Create a new tab section:
   - Set the preview title for CMS organization
   - Configure the optional section title and subtitle
   - Choose the background theme
   - Select and arrange tab items
   - Optionally add a section-wide image
3. Review the section preview
4. Publish your tab section

### Step 3: Adding Tabs to Page

Finally, update your desired page:

1. Navigate to your desired page in Sanity Studio trough Pages (About / Become a trainer)
2. Select the page from list of available pages
3. Select the new Tabs section you just created
4. Publish your updated tabs page

## Content Organization

### Working with Tab Items

Your tab items should follow these guidelines:

Content Creation:

- Write clear, concise tab header titles
- Create engaging, focused content for each tab
- Use consistent content structure across related tabs
- Consider content length and readability

Metadata Management:

- Write descriptive preview titles for CMS organization
- Use icons consistently when implemented
- Maintain logical content relationships

### Structuring Tab Sections

Organize your sections effectively:

Content Grouping:

- Group related tab items together
- Consider user navigation patterns
- Maintain logical tab ordering

Visual Presentation:

- Choose appropriate background themes
- Consider whether to use section-wide or individual tab images
- Maintain consistent visual hierarchy

### Content Groups

The tab section uses content groups to organize fields:

General Group:

- Section title and subtitle
- Background theme selection
- General configuration options

Tabs Group:

- Tab item references
- Collection management tools

## Example Configurations

### Basic Information Tabs

```
Tab Section:
Preview Title: "Product Information Tabs"
Title: "Product Details"
Subtitle: "Everything you need to know"
Background: White
Tab Items:
  - Features
  - Specifications
  - Reviews
```

### Service Overview Section

```
Tab Section:
Preview Title: "Services Overview 2024"
Title: "Our Services"
Subtitle: "Comprehensive Solutions"
Background: Secondary

Tab Items:
  Item 1:
    Preview Title: "Consulting Services Tab"
    Tab Header: "Consulting"
    Icon: "consulting_icon"
    Content: [Consulting services description]

  Item 2:
    Preview Title: "Implementation Services Tab"
    Tab Header: "Implementation"
    Icon: "implementation_icon"
    Content: [Implementation details]
```

## Troubleshooting

### Content Management Issues

When tab items aren't appearing in sections:

- Verify item publication status
- Check reference field connections
- Confirm tab key generation
- Ensure proper content formatting in the portable text editor

When sections aren't displaying properly:

- Review background theme settings
- Check title and subtitle configuration
- Verify tab item references
- Confirm image configurations

### Technical Considerations

For optimal performance:

- Keep tab content concise and focused
- Optimize all images before upload. Try to get image size as low as possible. Larger image sizes affect the loading speed of the site. Max file size of 500kb is recommended. You can use sites such as https://www.adobe.com/express/feature/image/resize to resize you large images.
- Optimize any images used in tabs
- Consider mobile responsiveness of tab layouts
- Test tab switching behavior across devices
- Ensure accessibility of tab navigation

## Best Practices

Create maintainable tab structures by:

- Using clear, descriptive titles for both CMS and public display
- Organizing related content into logical tab groupings
- Maintaining consistent icon usage when implemented
- Considering content hierarchy within tab sections
- Planning for content reuse across different sections

Remember that this two-tier structure allows for flexible content organization while maintaining consistent presentation. Tab items can be reused across different sections, and sections can be styled independently to match your website's design requirements.
