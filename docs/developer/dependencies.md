# Project Dependencies Documentation

## Project Overview

This is a Next.js project (version 14.2.15) built with TypeScript, utilizing Sanity as a headless CMS, and incorporating various modern web development tools and libraries. The project runs on Node.js version 20.12.0.

## Core Framework and Runtime

- **Next.js** (14.2.15): The core React framework used for building the application, providing server-side rendering, routing, and other production-ready features.
- **React** (^18) and **React DOM** (^18): The fundamental libraries for building user interfaces, using the latest major version with improved concurrent rendering capabilities.

## Content Management System (CMS)

The project uses Sanity as its headless CMS, implemented through several packages:

- **sanity** (^3.36.2): The core Sanity library for content management
- **next-sanity** (^7.1.4): Integration layer between Next.js and Sanity
- **@sanity/image-url** (^1.0.2): URL builder for Sanity image assets
- **@sanity/react-loader** (^1.9.5): Data loading utilities for Sanity content
- **@sanity/vision** (^3.36.2): Development tool for querying Sanity dataset
- **groq** (^3.64.2): Query language for fetching Sanity content
- **@portabletext/react** (^3.1.0): Renderer for Sanity's Portable Text format
- **next-sanity-image** (^6.1.1): Image handling integration between Next.js and Sanity
- **sanity-plugin-media** (^2.2.5): Enhanced media management for Sanity
- **sanity-plugin-seo** (^1.2.5): SEO management plugin for Sanity

## UI and Styling

- **@nextui-org/react** (^2.4.8): Modern UI component library for React
- **framer-motion** (^11.2.10): Animation library for React
- **classnames** (^2.5.1): Utility for conditionally joining class names
- **keen-slider** (^6.8.6): Touch-friendly carousel/slider
- **masonic** (^4.0.1): Fast and responsive masonry layout component
- **react-icons** (^5.2.1): Popular icon library for React
- **sass** (^1.77.8): Advanced CSS preprocessor
- **yet-another-react-lightbox** (^3.21.6): Lightbox component for image galleries

## Payment Processing

- **stripe** (^17.3.1): Server-side Stripe library
- **@stripe/stripe-js** (^4.9.0): Stripe JavaScript library
- **@stripe/react-stripe-js** (^2.8.1): React components for Stripe

## Utility Libraries

- **nodemailer** (^6.9.16): Email sending functionality
- **formidable** (^3.5.2): Form data parsing
- **next-recaptcha-v3** (^1.5.0): Google reCAPTCHA integration
- **pdfjs-dist** (^4.9.155): PDF handling library

## Development Tools

The project uses a comprehensive set of development tools for code quality and testing:

### Testing Framework

- **jest** (^29.7.0): Testing framework
- **@testing-library/react** (^14.3.1): React component testing utilities
- **@testing-library/jest-dom** (^6.4.6): DOM testing utilities
- **@testing-library/user-event** (^14.5.2): User event simulation for testing
- **jest-environment-jsdom** (^29.7.0): DOM environment for Jest

### Code Quality Tools

- **typescript** (^5): Static type checking
- **eslint** (^8): Code linting
- **prettier** (^3.2.5): Code formatting
- **husky** (^9.0.11): Git hooks management
- **lint-staged** (^15.2.2): Run linters on staged files

### Build Tools

- **autoprefixer** (^10.0.1): CSS vendor prefix automation
- **postcss** (^8): CSS transformations
- **tailwindcss** (^3.3.0): Utility-first CSS framework

## Development Scripts

The project includes several useful npm scripts:

- `dev`: Starts development server
- `build`: Creates production build
- `start`: Runs production server
- `lint`: Runs ESLint
- `test`: Runs Jest tests
- `test:watch`: Runs Jest in watch mode
- `format`: Formats code using Prettier

## Type Definitions

The project includes TypeScript type definitions for various libraries:

- @types/formidable (^3.4.5)
- @types/jest (^29.5.12)
- @types/node (^20)
- @types/nodemailer (^6.4.16)
- @types/pdfjs-dist (^2.10.378)
- @types/react (^18)
- @types/react-dom (^18)

## Code Quality Configuration

The project uses lint-staged to ensure code quality before commits:

- Prettier runs on all .js, .jsx, .ts, .tsx, .css, .scss, .json, and .md files
- ESLint runs on all .ts and .tsx files with caching enabled
