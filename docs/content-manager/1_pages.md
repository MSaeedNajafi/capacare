# Capacare Website Content Management System

## Overview

The Capacare website uses Sanity CMS for content management, allowing authorized users to update website content through a user-friendly dashboard interface. The CMS provides a flexible page builder system that enables dynamic content creation and modification across all pages of the website.

## Accessing the CMS

### Production Environment

The content management dashboard can be accessed through either:

- https://capacare.vercel.app/cms
- https://capacare.org/cms

You'll need appropriate login credentials to access the dashboard. Access credentials can be found in a separate confidential credentials file.

When you first enter the CMS dashboard, you will see a content tab on the left side of the page. Through this interface, we have the power to customize most of the content available on the site.

## Content Structure

The first option under Content is pages. Opening pages reveals a new tab with the following customization options:

### Navigation

The Navigation section controls the website's main navigation bar. Within this section, you can:

- Modify navigation item names displayed in the navbar
- Control visibility of pages using the 'Show in navigation' toggle
- Reorder navigation items through drag-and-drop functionality
- Customize the navigation structure for optimal user experience
- Creation of adding new pages to the navigation is not currently supported.

### Footer Configuration

The Footer section allows you to manage the content displayed at the bottom of every page. You can update:

- Contact information
- Social media links
- Legal information
- Any other footer elements as configured in the system

### Page Management (Home, About etc)

Each page in the website (Home, About, Donate, etc.) follows a consistent structure for content management:

#### 1. Preview Title

- Used for internal recognition within the CMS
- Helps administrators identify pages in the backend
- Does not affect the public-facing website

#### 2. Page Builder

For detailed information about combining different sections into a page, please refer to our [Content Sections Guides](sections). The page builder is a flexible system that allows you to:

- Create custom page layouts
- Mix and match different content sections
- Build alternate versions of pages
- Add various content blocks such as:
  - Hero sections
  - Information blocks
  - Tab layouts
  - Image galleries
  - News sections

3. SEO (Search Engine Optimization). These settings are optional. The site uses sensible defaults out of the box. You can read more about how to customize SEO settings at [SEO Guide](./4_seo.md).

## Content Editing Workflow

1. Navigate to https://capacare.vercel.app/cms/structure/pages
2. Select the page you wish to edit
3. Use the page builder interface to add, remove, or modify content blocks
4. Preview changes before publishing
5. Publish updates to make them live on the website

## Best Practices

- Always preview changes before publishing
- Use meaningful preview titles that clearly identify the page's purpose
- Use the page builder's components as shown in the initial example page builders to maintain site consistency

## Important Notes

- Changes in the production CMS environment directly affect the live website
- The page builder system is designed to be flexible while maintaining the website's visual consistency
- Navigation changes affect the site's overall structure - consider user experience when making modifications
- All content should align with Capacare's brand guidelines and mission
- Regular backups of content are maintained through Sanity's versioning system
