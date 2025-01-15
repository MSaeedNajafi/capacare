# Capacare Website

## About

The Capacare website serves as the digital platform for our NGO, providing a dynamic and accessible interface to both site visitors and site admins. Site is built with modern web technologies and a focus on maintainability, this project combines the power of Next.js for frontend development with Sanity CMS for flexible content management.

## Site Architecture

The project consists of two main components that work together to deliver a comprehensive web presence for Capacare:

### Public Frontend

The public-facing website provides visitors with a comprehensive view of Capacare's mission and activities. Visitors can among other things:

- Explore detailed information about our organization and its mission
- Learn about our partnerships and collaborative initiatives
- Stay updated with the latest news and developments
- Access contact information and communication channels
- Support our cause through various donation options, with Donorbox serving as our primary payment processing platform

### Content Management System

The integrated Sanity-based CMS empowers site administrators with extensive control over the website's content and presentation. This system enables:

- Dynamic content updates across all pages
- Flexible page layout customization
- Content ordering and restructuring capabilities
- Visual element management and optimization
- Streamlined workflow for content creators and administrators

## Technical Overview

### Core Technologies

- **Frontend Framework**: Next.js, delivering a fast and SEO-friendly user experience
- **Content Management**: Sanity CMS, enabling non-technical team members to manage content efficiently
- **Deployment**: Vercel platform, ensuring reliable and scalable hosting
- **CI/CD**: GitHub Actions, automating our testing and deployment pipeline

### Environment Management

The project maintains separate environments with dedicated Sanity datasets:

- Development environment using a development dataset for testing and feature development
- Production environment with a separate dataset ensuring content stability

### Documentation

For comprehensive technical documentation, implementation details, and development guides, please refer to our [Documentation](./docs) folder.

---

---

## Getting Started

First use the common installation of your clone:

```bash
npm install
```

Make a copy of the .env-example file and rename it .env

```bash
cp .env-example .env
```

Some features might not work until all the environment variables are filled properly

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Open [http://localhost:3000/cms](http://localhost:3000/cms) to access the sanity cms.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn Next.js

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
