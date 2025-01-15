# Working with the Donate Section

The Donate Section system provides a sophisticated way to manage international donations through multiple payment providers. This document will guide you through understanding, creating, and implementing donation functionality in your content management system. The system has been designed with a multi-tier architecture that handles country-specific payment methods, donation forms, and bank transfer details, providing maximum flexibility while maintaining security and ease of use.

When user enters the Donate page user's country is recognized using user's IP address. This allows us to serve the user different payment methods (Donorbox, Stripe, Vipps), Country specific Donorbox forms (Capacare NL) etc, and different payment options for Stripe (Ideal, Klarna, etc).

The default payment option that is enabled for every country is Donorbox. The donation form for Capacare International is used, unless a country specific Donorbox donation form has been created.

Stripe and Vipps are only made available to the donors if one or both of these payment methods have been made available to their country of origin.

## Understanding the Structure

The Donate Section is specifically designed for use on the donate page and implements a multi-tier architecture that separates different aspects of donation processing. This separation allows for flexible payment method configuration while maintaining consistent user experience across different countries. The structure consists of several interconnected components: the main donate section, country-specific payment methods, country-specific Donorbox forms, and bank transfer details.

### Donate Section

The donate section serves as the primary controller for all donation-related functionality. It organizes content and settings into four logical groups:

General Group:

- Section title and subtitle
- Background theme selection
- Optional accompanying image

Payment Settings Group:

- Country-specific payment method configurations
- References to payment method settings

Donorbox Settings Group:

- Default international Donorbox form
- Country-specific Donorbox form references

Bank Transfer Details Group:

- Bank transfer section title
- Collection of bank account details

### Payment Methods Configuration

The system currently supports three payment methods:

1. Donorbox (Default)

   - Available for all countries by default
   - International Donorbox form is used if no country specific Donorbox form has been created for users country (IP geolocation)
   - If country specific Donorbox form has been created (for the Netherlands etc), that one is used for Dutch users.

2. Stripe

   - Currently configured for Netherlands donations
   - Connected to Capacare Stripe Netherlands account
   - Expandable to other countries with additional Stripe accounts in the future. Read more about this at [Stripe Payment Configuration](../../integrations/5_stripe.md) documentation

3. Vipps
   - Messaging-based payment system
   - Configurable per country with custom instructions

## Setting Up Payment Methods

### Default International Donorbox Form

1. This form is used for every country that has no country specific Donorbox form configured.
2. Configurable in field Default International Donorbox Form
3. To change the default international form same steps can be followed as for configuring country-specific Donorbox forms below.

### Configuring Country-Specific Donorbox forms

Before setting up Donorbox integration, you'll need:

1. An active Donorbox account
2. Created donation forms in Donorbox

To configure a Donorbox form:

1. Create your form in Donorbox
2. Access the embed code for your form
3. Locate the source URL in the embed code that looks like:
   ```html
   src="https://donorbox.org/embed/test_capacare?language=en"
   ```
4. Extract the base URL (with or without language parameter):
   ```
   https://donorbox.org/embed/test_capacare
   ```
5. Use this URL when creating country-specific Donorbox forms in Sanity

### Setting Up Country-Specific Payment Methods (Stripe, Vipps)

For each country where you want to offer specific payment methods:

1. Navigate to Country Payment Methods in Sanity Studio
2. Create a new country payment method:
   - Add a descriptive preview title
   - Select the country using ISO country codes
   - Configure desired payment methods:
     - For Stripe: Add card titles and button text
     - For Vipps: Add payment message and instructions
3. Publish your payment method configuration

### Managing Bank Transfer Details

Bank Transfer Details offer potential donors a direct way to make a deposit to a selected Capacare bank account. To set up bank transfer information:

1. Navigate to Bank Transfer Details in Sanity Studio
2. Create new bank detail entries:
   - Add details title
   - Specify country code
   - Enter account number, IBAN, and BIC/Swift details
3. Add bank transfer details to your donate section

## Implementation Guidelines

### Working with Multiple Payment Methods

Consider these factors when implementing payment methods:

Stripe Implementation:

- Currently optimized for Netherlands donations
- Future expansion possible with international Stripe account [Stripe Payment Configuration](../../integrations/5_stripe.md)
- Requires careful configuration of success/error pages
- After a donation checkout the user gets directed to a stripe donation success page. Contents of this page can be configured in Sanity > pages > Stripe Success page

Vipps Configuration:

- Focus on clear payment instructions
- Include specific Vipps codes in messages
- Maintain up-to-date payment information

Donorbox Management:

- Use as default international payment method
- Create country-specific forms when needed
- Maintain consistent branding across forms
- After a donation checkout user gets redirected to Donorbox thank you page

### Best Practices

Create maintainable donation structures by:

- Using clear, descriptive titles for CMS organization
- Maintaining consistent payment method configurations
- Regular testing of payment flows
- Keeping payment instructions up-to-date
- Planning for international expansion

### Security Considerations

Maintain secure payment processing by:

- Regular verification of payment provider credentials
- Monitoring of transaction flows
- Maintaining compliance with payment provider requirements
- Regular auditing of country-specific configurations

## Troubleshooting

### Common Issues and Solutions

When payment methods aren't appearing:

- Verify country code configuration
- Check payment method references
- Ensure proper URL formatting for Donorbox forms

When payments aren't processing:

- Verify payment provider credentials
- Check country-specific configurations
- Review success/error page settings

### Technical Considerations

For optimal performance:

- Regularly test payment flows
- Monitor payment provider status
- Maintain current documentation of payment configurations

Remember that the donate section is a critical component of your website. Always test thoroughly after making changes and maintain clear documentation of your payment provider configurations.
