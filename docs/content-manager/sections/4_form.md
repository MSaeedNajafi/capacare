# Working with Forms

The forms section provides a flexible way to create and manage interactive forms across your website. This document will guide you through understanding, creating, and implementing form sections effectively in your content management system. The forms system has been designed to accommodate various input types while maintaining consistency and user accessibility.

The forms section is used in initial design on "Contact" page and on "Become a trainer" page.

When a website user submits a form Google Recaptcha v3 is used to check that user is used to check that the user is a human. Read more about this at [Recaptcha Configuration Guide](../../integrations/4_recaptcha.md). The filled form is then emailed by configured mailer Gmail account to configured contact email. To find out more about email configurations check Gmail Email Configuration at [Gmail Email Configuration Guide](../../integrations/3_gmail.md).

## Understanding the Structure

Our forms implementation uses a two-tier structure that provides both flexibility and control. At its foundation, we have individual form fields that contain specific input elements. These fields are then organized within a form section, which manages how the fields are presented to create a cohesive form experience.

### The Form Section

Think of the form section as an organized collection of your input fields. It determines not only which fields appear but also how they're presented through visual styling and organization. Every form section requires:

- A preview title that helps you identify it in the CMS (required)
- A section title and subtitle (optional for context)
- A background theme selection (required)
- At least one form field
- Submit button text (defaults to "Submit")

The form section allows you to:

- Add and arrange form fields through drag-and-drop functionality
- Choose between different background themes (White or Secondary)
- Customize the submission button text
- Maintain consistent presentation across your forms

### Individual Form Fields

Each form field represents a specific input type. A complete form field combines:

Required Elements:

- Field Label (what the user sees)
- Field Identifier (automatically generated from label)
- Field Type (Text, Email, Textarea, Select, or File Upload)

Optional Elements:

- Required field flag (defaults to false)
- Select options (for dropdown fields)
- File upload constraints (for file upload fields):
  - Accepted file types (defaults to images and PDFs)
  - Maximum file size (defaults to 5MB)

## Creating Your Forms

### Creating Form Fields

1. Start by planning your form structure
2. For each field, determine:
   - The appropriate field type
   - Whether it's required
   - Any specific constraints
3. When adding fields, consider:
   - Clear, descriptive labels
   - Logical field order
   - Appropriate field types for the data
   - Validation requirements

### Setting Up the Form Section

1. Start in the Content tab of your Sanity Studio
2. Choose "Form" from the available document types
3. Configure the identification details:
   - Preview Title: Add a clear, identifiable name (required)
   - Title: Include form section title (optional)
   - Subtitle: Add supporting text (optional)
4. Select the background theme:
   - White (background)
   - Secondary
5. Build your form fields collection:
   - Add your planned fields
   - Use drag-and-drop to arrange their order
6. Customize the submit button text if needed
7. Publish your completed form section

### Adding Forms to Pages

After creating your form section, you'll need to add it into your website's pages.

1. Navigate to Pages in your Sanity Studio
2. Select the appropriate page from the list of available pages (such as Contact or Become a Trainer)
3. Within the page builder configuration, select your newly created form section
4. Publish your updated page

```
Contact Page:
Preview Title: "Main Contact Page"
Page Builder: Form Layout
SEO:
  Title: "Contact Us | Your Company Name"
  Description: "Get in touch with our team"

Form Section:
  Title: "Contact Us"
  Subtitle: "We'd love to hear from you"
  Background: White
  Fields: [Contact Form Fields]
```

## Content Guidelines

### Creating Effective Form Fields

Your form structure should flow logically and be user-friendly:

Field Labels should:

- Be clear and concise
- Accurately describe the expected input
- Use consistent terminology
- Follow form design best practices

Field Types should be chosen based on the data you're collecting:

- Text Input: For single-line text entries
- Email: For email addresses (includes validation)
- Textarea: For longer text responses
- Select: For choosing from predefined options
- File Upload: For document or image submissions

### Working with Special Field Types

Select Fields require:

- Clear option labels
- Logical option ordering
- Comprehensive but concise choices

File Upload Fields need:

- Appropriate file type restrictions
- Reasonable size limits (default 5MB, max 100MB)
- Clear upload instructions

## Technical Considerations

### Field Type Requirements

Text and Email fields:

- Support standard text input
- Email includes basic validation

Textarea fields:

- Support multi-line input
- Appropriate for longer responses

Select fields:

- Require at least one option
- Support multiple options
- Options should be strings

File Upload fields:

- Must specify accepted file types
- Require maximum file size setting
- Support multiple file type definitions

### Performance Optimization

To maintain optimal form performance:

- Keep file upload size limits reasonable
- Use appropriate field types for validation
- Consider form length and complexity
- Test form submission under various conditions

### Mobile Responsiveness

Your forms should work flawlessly across devices:

- Test fields on various screen sizes
- Ensure inputs are touch-friendly
- Verify that file uploads work on mobile
- Consider connection speeds for file uploads

## Troubleshooting Common Issues

When fields aren't appearing:

- Ensure all changes are published
- Refresh the webpage a few times for cache to update and the changes to become visible
- Verify field identifiers are unique
- Check that required properties are set
- Confirm field types are properly selected

For validation issues:

- Verify required field settings
- Check file upload constraints
- Confirm select field options are properly defined
- Test email field validation

## Example Configurations

### Contact Form

Perfect for:

- General inquiries
- Customer feedback
- Support requests

Structure example:

```
Title: "Contact Us"
Subtitle: "We'd love to hear from you"
Background: White
Fields:
- Name (Text, Required)
- Email (Email, Required)
- Subject (Text, Required)
- Message (Textarea, Required)
Submit Button: "Send Message"
```

### File Upload Form

Ideal for:

- Document submissions
- Application forms
- Media uploads

Structure example:

```
Title: "Submit Documents"
Subtitle: "Upload your application materials"
Background: Secondary
Fields:
- Full Name (Text, Required)
- Email (Email, Required)
- Resume (File, Required, PDF only, 5MB limit)
- Cover Letter (File, Required, PDF only, 5MB limit)
Submit Button: "Submit Application"
```

Remember to reference the example forms provided in your CMS for additional guidance and inspiration. These examples demonstrate the intended design patterns and can serve as valuable templates for your own form implementations.
