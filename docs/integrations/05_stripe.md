# Stripe Payment Configuration

## Overview

Stripe is available as a country-specific donation option on the application's Donate page.

## Important Notes

- Currently, Stripe is only enabled for donations in the Netherlands
- While Stripe can be enabled for other countries, all donations are at the time of writing processed through the Capacare Netherlands Stripe account
- The Stripe account can be changed (e.g., to Capacare International) by updating the production environment variables

## Setting up Stripe for Production Environment

1. Prepare Stripe Account:

- Create a new account or use existing one at https://dashboard.stripe.com/
- Complete all required account details
- Go to https://dashboard.stripe.com/dashboard
- Locate your API keys in the "Developers" section:
  - Publishable key
  - Secret key

2. Update Vercel Environment:

- Go to https://vercel.com/capacares-projects/capacare/settings/environment-variables
- Update these variables with your new keys:
  - STRIPE_SECRET_KEY
  - NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY

3. Deploy the Changes:

- Visit https://vercel.com/capacares-projects/capacare
- Under "Active Branches", click the three dots next to "main"
- Select "Redeploy"

4. Test the Setup:

- Navigate to the donation page
- Select a country where Stripe is enabled (configured in Sanity CMS)
- Make a test donation with a small amount
- Successful test indicators:
  - Redirect to success page after payment
  - Donation appears in Stripe dashboard

## Setting up Stripe for Development Environment

1. Prepare Stripe Account:

- Create a new account or use existing one at https://dashboard.stripe.com/
- Complete all required account details
- Go to https://dashboard.stripe.com/dashboard
- Enable TEST MODE using the toggle in the top right corner
- Locate your TEST API keys in the "Developers" section:
  - Publishable key
  - Secret key

2. Update Local Environment:

- Open your project's `.env` file
- Update these environment variables:
  - STRIPE_SECRET_KEY
  - NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY

3. Test the Setup:

- Navigate to the donation page
- Select a country where Stripe is enabled (configured in Sanity CMS)
- Make a test donation with an amount of your choice. Test mode means that no actual money is used.
- Successful test indicators:
  - Redirect to success page after payment
  - Donation appears in Stripe test dashboard

## Best Practices

- Always use test mode for development
- Keep secret keys confidential
- Test with small amounts when verifying setup
- Verify both the payment flow and Stripe dashboard entries
- Ensure proper country configuration in Sanity CMS before testing
