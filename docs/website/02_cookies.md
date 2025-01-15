# Cookie Consent Management

Cookie consent management ensures website compliance with privacy regulations like GDPR and CCPA while maintaining a transparent relationship with users. This guide explains our cookie consent implementation, detailing how we manage different types of cookies and maintain user privacy.

## Core Cookie Categories

### Essential Cookies

Essential cookies form the foundation of our website's functionality. These cookies cannot be disabled as they are strictly necessary for basic website operations. They enable fundamental features such as:

- Page navigation
- Access to secure areas
- Core website operations
- Session management

While users cannot opt out of essential cookies, we maintain complete transparency about their usage and purpose. These cookies collect no personal information beyond what is necessary for the website to function.

### Functional Cookies

Functional cookies enhance website performance through Vercel's platform integration. These cookies serve a dual purpose:

- Monitor website performance metrics
- Enable enhanced features for better user experience

Users can choose to enable or disable these cookies through the preferences panel. When disabled, users can still access all core website features, though some enhanced functionality may be limited.

### Security Cookies (reCAPTCHA)

Security cookies power our anti-spam protection system through Google's reCAPTCHA service. These third-party cookies serve a specific security purpose:

- Protect contact forms from automated bot submissions
- Verify human user interactions
- Maintain security integrity of user submissions

Users have control over these cookies through the preferences panel. If disabled, users may need to complete alternative verification steps when using contact forms.

### Payment Processing Cookies (Stripe)

Payment processing cookies are implemented through Stripe's secure payment system. These cookies have a unique characteristic in that they are:

- Only activated when using the donation feature
- Essential for secure payment processing when activated
- Automatically removed when payment processing is complete

These cookies represent a context-sensitive implementation where they are only set when specifically needed for payment processing.

## Implementation Guidelines

### Initial Consent Banner

Our consent banner appears on first visit and includes:

- A clear explanation of cookie usage
- Emphasis on which cookies are essential and cannot be disabled
- Simple language explaining each cookie category's purpose
- Easy access to detailed cookie preferences
- Clear accept/reject options for non-essential cookies

### Preferences Management

The cookie preferences interface provides:

- Clear categorization of all cookie types
- Detailed explanations of each category's purpose
- Toggle controls for optional cookies (Functional, Security, and Payment)
- Persistent access to preferences through the website interface
- Real-time updating of cookie settings

### Technical Implementation

#### Cookie Storage and Management

- Essential cookies are set with minimal necessary lifetime
- Functional cookies through Vercel platform are managed with privacy-first approach
- reCAPTCHA cookies are strictly controlled and only activated when needed
- Stripe payment cookies implement just-in-time activation
- All non-essential cookies require explicit consent before activation

#### Consent Management

- User preferences stored securely in localStorage
- Granular control over each non-essential cookie category
- Immediate application of preference changes
- Proper cleanup of removed cookies when consent is revoked
- Audit trail maintenance for compliance purposes

## Best Practices for Usage

### User Experience Considerations

We maintain a balance between compliance and usability by:

- Using clear, non-technical language in cookie descriptions
- Providing immediate feedback when preferences are updated
- Ensuring the consent interface is accessible and mobile-responsive
- Maintaining consistent behavior across all site sections
- Providing context-sensitive cookie activation (e.g., payment cookies)

### Privacy Compliance

Our implementation ensures privacy compliance through:

- Detailed documentation of all cookie purposes
- Clear disclosure of third-party services (reCAPTCHA and Stripe)
- Regular updates to cookie documentation and implementation
- Maintenance of consent records
- Regular compliance audits

### Technical Maintenance

Regular maintenance includes:

- Testing of cookie consent mechanisms
- Updates to cookie documentation as implementations change
- Performance monitoring of consent management system
- Regular security reviews of cookie implementations
- Updates to comply with evolving privacy regulations

## Legal Considerations

### Required Disclosures

We maintain transparency through clear disclosure of:

- Cookie purposes and duration
- Third-party cookie providers (Google reCAPTCHA and Stripe)
- User control options for each cookie category
- Data collection and usage methods
- Integration with privacy policy

### Regulatory Compliance

Our cookie consent system is meant to maintain compliance with:

- GDPR requirements for explicit consent
- CCPA compliance for user privacy rights
- Local privacy laws and regulations
- Industry security standards
- Regular legal review requirements

## Cookie Updates and Changes

We maintain the right to update our cookie implementation, with commitments to:

- Notify users of significant changes
- Maintain detailed changelog of cookie policy updates
- Respect existing user preferences when possible
- Provide clear documentation of changes
- Ensure continued regulatory compliance

## Contact Information

For questions about our cookie implementation or to report issues, please contact our privacy team through the website contact form.
