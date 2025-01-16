# Third-Party Services and Privacy Implications

## Overview

Our website uses third-party services (Google reCAPTCHA and Stripe) to ensure security and enable payments. This document explains how these services affect user privacy and what data they collect.

## Google reCAPTCHA

### Purpose

Google reCAPTCHA v3 protects our forms from spam and automated abuse by running background checks on user interactions.

### Data Collection

reCAPTCHA collects and processes the following data:

- IP address
- Browser cookies
- Mouse movements and clicks
- Time spent on pages
- Browser settings and information
- User interaction patterns

### Privacy Implications

- Data is sent to and processed by Google's servers
- User behavior is analyzed to generate a risk score
- Cookie storage is required for proper functionality
- Users are subject to Google's privacy policy
- No visible CAPTCHA challenges, but background monitoring occurs

## Stripe Payment Processing

### Purpose

Stripe enables secure processing of donations through our website.

### Data Collection

When using Stripe for donations, the following data may be collected:

- Payment information
- Browser information
- IP address
- Device information
- Transaction details
- Location data (country/region)

### Privacy Implications

- Payment data is processed directly by Stripe
- Stripe sets necessary cookies for transaction security
- User payment information is never stored on our servers
- Users are subject to Stripe's privacy policy
- Cookies are only set when actively using payment features

## Vercel Geolocation

### Purpose

We use Vercel's geolocation feature on our donation page to:

- Show relevant payment methods based on your location
- Display content in appropriate currencies
- Provide better user experience for donors

### Data Collection

Vercel's geolocation service provides:

- Country code
- City information
- Region information
- IP address

### Privacy Implications

- Location data is processed through Vercel's Edge Network
- We only use this information to display relevant payment options
- Location data is not stored in our databases
- No persistent tracking of location information
- Data processing happens in real-time only when accessing the donation page
- Users are subject to Vercel's privacy policy

## Cookie Management

### Essential Considerations

- Essential cookies cannot be disabled as they are required for basic website functionality
- reCAPTCHA cookies are loaded on pages with forms
- Stripe cookies are only loaded when accessing donation features
- Users can manage non-essential cookies through the cookie preferences panel
- Cookie preferences are remembered for future visits

## Best Practices for Users

- Review cookie preferences before using forms or making donations
- Understand that essential security features require certain cookies
- Be aware that using forms implies consent for reCAPTCHA processing
- Know that donations require Stripe cookie acceptance
- Regularly review and update cookie preferences as needed

## Documentation Links

- [Google reCAPTCHA Privacy & Terms](https://www.google.com/recaptcha/about/)
- [Stripe Privacy Policy](https://stripe.com/privacy)
- [Cookie Policy](link-to-your-cookie-policy)
- [Privacy Policy](link-to-your-privacy-policy)
