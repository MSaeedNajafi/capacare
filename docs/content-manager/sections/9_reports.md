# Working with Reports

The Reports system provides a structured way to manage and present your organization's yearly reports on your website. This document will guide you through understanding, creating, and implementing report functionality in your content management system. The system uses a two-tier architecture that separates individual reports from report sections, allowing for organized presentation while maintaining easy content management.

The primary purpose of the Reports system is to make your organization's yearly reports easily accessible to stakeholders. When implemented on the About page, the system creates a professional layout where reports are presented with thumbnails and clear titles, allowing visitors to quickly find and access the reports they need. Clicking on the report thumbnail in the frontend will take the user to the full report pdf.

When report pdfs are uploaded to the Sanity content management system a thumbnail is automatically generated to be used on the website. This thumbnail can also be changed to another image if you so wish.

## Understanding the Structure

Our Reports implementation uses a two-tier architecture that separates individual reports from their presentation context. This separation allows for organized content management while maintaining consistent styling across your website. The structure consists of report items (individual PDF documents) and report sections (organized collections).

### Report Items (First Tier)

Report items represent the individual PDF documents in your system. Each report item contains the actual PDF file and its associated metadata. A report item contains:

Required Elements:

- PDF Title for website display
- PDF File (the actual document)
- Thumbnail image for visual representation

The PDF upload system is configured to preserve original filenames and restrict uploads to PDF format only, ensuring consistency in document handling. Each thumbnail includes hotspot functionality, allowing you to specify the focal point of the image for different display contexts.

### Report Sections (Second Tier)

Report sections organize collections of reports into cohesive displays on your About page. Each section manages both the content selection and presentation settings for a group of reports. A report section requires:

Required Elements:

- Preview title for CMS identification
- Reports section title for website display
- Background theme selection (White or Secondary)

Optional Elements:

- Reports section subtitle for additional context
- Collection of report references

## Creating Your Reports

### Step 1: Creating Report Items

Begin by creating your individual report items:

1. Navigate to Reports in your Sanity Studio
2. Create a new report:
   - Add the PDF title that will be displayed on the website
   - Upload your PDF file (ensure it's properly optimized)
   - Add a thumbnail image for the report
3. Ensure all required elements are complete
4. Publish your report

### Step 2: Configuring Report Sections

After creating report items, organize them into sections:

1. Navigate to Report Sections in Sanity Studio
2. Create a new report section:
   - Set the preview title for CMS organization
   - Configure the section title and optional subtitle
   - Choose the background theme (White or Secondary)
   - Select and arrange reports
3. Review the section preview
4. Publish your report section

### Step 3: Implementing Reports on the About Page

Finally, integrate your reports section into the About page:

1. Navigate to the About page in Sanity Studio
2. Locate the Reports section in the page structure
3. Configure the section settings
4. Publish your updated page

## Content Organization

The report section uses content groups to organize fields:

### Page Details Group

Fields in this group control the overall section presentation:

- Background theme selection (White or Secondary)

### Reports Group

This group manages the collection of reports and their presentation:

- Section title
- Section subtitle
- Report references

## Content Management Guidelines

### Working with Report Items

Your report items should follow these guidelines:

PDF Management:

- Optimize PDFs for web delivery before upload
- Use clear, descriptive filenames
- Ensure PDFs are accessible and properly formatted

Thumbnail Creation:

- Create clear, visually appealing thumbnails
- Use consistent thumbnail styling across reports
- Optimize thumbnail images for web display
- Keep thumbnail file sizes under 500KB

### Structuring Report Sections

Organize your reports effectively:

Content Organization:

- Group reports by year or theme
- Maintain chronological ordering where appropriate
- Consider user access patterns

Visual Presentation:

- Choose appropriate background themes
- Maintain consistent visual hierarchy
- Ensure thumbnail images align with your brand style

## Best Practices

Create maintainable report structures by:

- Using clear, descriptive titles for both PDFs and sections
- Organizing reports chronologically or by category
- Maintaining consistent thumbnail styling
- Optimizing all PDFs and images for web delivery
- Considering accessibility in PDF formatting

Remember that the two-tier structure allows for organized content management while maintaining consistent presentation. Reports can be easily updated yearly while maintaining the same structural organization on your About page.

## Troubleshooting

### Common Issues and Solutions

When PDFs aren't displaying properly:

- Verify PDF file format and optimization
- Check file upload completion
- Ensure proper metadata configuration

When sections aren't displaying correctly:

- Review background theme settings
- Check title and subtitle configuration
- Verify report references
- Confirm thumbnail configurations

### Technical Considerations

For optimal performance:

- Keep PDF file sizes reasonable
- Optimize thumbnail images before upload
- Monitor section loading performance

These guidelines will help you maintain an effective and professional reports section that makes your organization's yearly reports easily accessible to your stakeholders.
