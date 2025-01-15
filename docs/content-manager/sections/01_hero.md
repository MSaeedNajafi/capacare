# Working with Hero Sections

The hero section serves as your website's primary visual storyteller, occupying the prominent space at the top of your web pages. This document will guide you through understanding, creating, and implementing hero sections effectively in your content management system. The hero section has been originally designed to be used as the top section on the homepage of the website.

## Understanding the Structure

Our hero section implementation uses a two-tier structure that provides both flexibility and control. At its foundation, we have individual hero slides that contain specific content elements. These slides are then organized within a hero container, which manages how the slides work together to create a cohesive presentation.

### The Hero Container

Think of the hero container as a playlist for your slides. It determines which slides appear and in what order they're shown. Every hero container requires:

- A preview title that helps you identify it in the CMS
- At least one hero slide
- Optional descriptive title for additional organization

The container allows you to:

- Arrange slides through drag-and-drop functionality
- Add or remove slides as needed
- Maintain multiple versions of hero sections for different purposes

### Individual Hero Slides

Each hero slide represents a single moment in your hero section's story. A complete hero slide combines:

Required Elements:

- Main title: Your primary message
- Subtitle: Supporting text that expands on your main message
- Call-to-action buttons: One or two interactive elements
- Background image: The visual foundation of your slide

Optional Elements:

- Top title: Additional context or categorization above the main title

## Creating Your Hero Section

### Creating Individual Slides

1. Start in the Content tab of your Sanity Studio
2. Choose "Hero items" from the available document types
3. Select the "+" button to initiate document creation
4. Complete the essential fields:
   ```
   Main Title: Enter your primary message
   Subtitle: Add supporting text to enhance your message
   CTA Buttons: Configure at least one call-to-action
   Background Image: Upload or select your visual
   ```
5. Consider adding a top title if additional context would be beneficial
6. Save your work by clicking "Publish"

### Setting Up the Hero Container

1. Start in the Content tab of your Sanity Studio
2. Choose "Hero sections" from the available document types
3. Configure the identification details:
   ```
   Preview Title: Add a clear, identifiable name (required)
   Title: Include additional identifying information (optional)
   ```
4. Build your slide collection:
   ```
   Click "Add Item" in Hero Slides
   Select your previously created slides
   Use drag-and-drop to arrange your slides
   ```
5. Publish your completed hero container

## Implementation in Page Builder

### Adding a Hero Section to Pages

1. Open your desired Page Builder document
2. Locate where you want the hero section to appear
3. Click "Add Item", "Reference to Hero"
4. Choose your new hero container from the reference field
5. Complete the process by publishing the page builder

### Modifying Existing Hero Sections

To replace an entire hero section:

```
1. Find the hero section in your page builder
2. Click the three dots menu
3. Select "Replace"
4. Choose a different hero container
```

To modify individual slides:

```
1. Navigate to the hero container document
2. Add, remove, or reorder slides as needed
3. Publish your changes
```

## Content Guidelines

### Creating Effective Text Content

Your text hierarchy should flow naturally:

The top title (optional) should:

- Provide immediate context
- Remain brief and categorical
- Complement rather than compete with the main title

The main title should:

- Deliver your primary message clearly
- Remain concise and impactful
- Be instantly readable against your background image

The subtitle should:

- Expand on your main message
- Provide valuable supporting information
- Maintain clarity and brevity

### Configuring Call-to-Action Buttons

Your hero slides require at least one call-to-action (CTA) button to guide users toward meaningful interactions. Each CTA consists of three key components that work together to create effective user engagement.

The Label defines the text shown on your button. When writing labels:

- Use action-oriented text that clearly describes the outcome
- Keep the text concise but descriptive
- Consider the user's perspective and motivation
- Ensure the language matches your overall tone

The URL or Path determines where users go when they click the button. You have four linking options:

1. Internal website pages:

   ```
   Start with a forward slash
   Example: /about (links to About page)
   Example: /services/consulting (links to Consulting service page)
   ```

2. External websites:

   ```
   Start with https://
   Example: https://example.com
   Example: https://partner-website.com/special-offer
   ```

3. Email addresses:

   ```
   Start with mailto:
   Example: mailto:contact@example.com
   Example: mailto:sales@example.com?subject=Inquiry
   ```

4. Phone numbers:
   ```
   Start with tel:
   Example: tel:+1234567890
   Example: tel:+442012345678
   ```

The Button Type determines the visual style of your CTA. You can choose from three predefined styles:

1. Primary (btn-primary):

   - Use for your main, most important actions
   - Default choice when no other style is selected
   - Typically the most visually prominent option

2. Secondary (btn-secondary):

   - Use for alternative but still important actions
   - Complements the primary button when using two CTAs
   - Provides visual hierarchy in your design

3. Tertiary (btn-tertiary):
   - Use for supporting actions
   - Most subtle of the three options
   - Perfect for less emphasized choices

When using multiple CTAs on a single slide:

- Limit yourself to a maximum of two buttons
- Create a clear visual hierarchy using different button types
- Ensure the actions are complementary rather than competing
- Consider the user's journey and which action should be emphasized

### Working with Visual Elements

Background images require careful consideration:

- Choose high-quality images that support your message
- Try to get image size as low as possible. Larger image sizes affect the loading speed of the site. Max file size of 500kb is recommended. You can use sites such as https://www.adobe.com/express/feature/image/resize to resize you large images.
- Ensure text remains readable when overlaid
- Consider how images will appear across different devices
- Maintain consistent visual style throughout your slides

Call-to-action buttons should:

- Use clear, action-oriented text
- Follow a consistent visual hierarchy
- Link to appropriate destinations
- Complement your overall design

## Technical Considerations

### Image Requirements

For optimal performance:

```
Recommended dimensions: [Your specific dimensions]
Maximum file size: [Your size limit]
Supported formats: JPG, PNG
```

### Performance Optimization

To maintain fast loading times:

- Optimize image files before upload
- Limit the number of slides in a single hero section
- Remove unused slides and hero containers
- Regularly audit your content for outdated materials

### Mobile Responsiveness

Your hero sections should work flawlessly across devices:

- Test your hero sections on various screen sizes
- Ensure text remains readable on smaller screens
- Verify that CTAs are easily tappable on mobile devices

## Troubleshooting Common Issues

When changes aren't visible:

1. Ensure all changes are published
2. Refresh the webpage a few times for cache to update and the changes to become visible
3. Perform a hard refresh (Ctrl/Cmd + Shift + R)
4. Verify the correct hero container is referenced

For visual inconsistencies:

1. Check image dimensions and formatting
2. Verify text contrast against backgrounds
3. Confirm all required fields are properly filled

## Example Configurations

### Single-Focus Hero

Perfect for:

- Product launches
- Specific campaigns
- Clear, single-message communication

Structure example:

```
Top Title: "New Release"
Main Title: "Introducing Our Latest Innovation"
Subtitle: "Discover how our new product transforms your experience"
CTAs: "Learn More" and "Pre-order Now"
```

### Multi-Slide Story

Ideal for:

- Brand storytelling
- Multiple product features
- Progressive information delivery

Structure example:

```
Slide 1: Introduction to concept
Slide 2: Feature highlights
Slide 3: Call to action
```

Remember to reference the example page builders provided in your CMS for additional guidance and inspiration. These examples demonstrate the intended design patterns and can serve as valuable templates for your own hero sections.
