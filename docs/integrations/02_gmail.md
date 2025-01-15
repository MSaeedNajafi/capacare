# Gmail Email Configuration

## Overview

The application uses Gmail to send emails from a designated Gmail account (currently capacaremailer@gmail.com) to a contact email address (currently post@capacare.org).

To enable secure email sending, the application uses a Gmail App password for authentication. You can find the current access credentials in the confidential credentials file.

If you need to change the Gmail account (either due to access issues or for development testing), follow the instructions below to set up a new account.

## Setting up Gmail for Production Environment

1. Create a new Gmail account [here](https://support.google.com/mail/answer/56256?hl=en)
2. Set up an App password for this account [instructions here](https://support.google.com/mail/answer/185833?hl=en)
3. Go to Vercel environment variables: https://vercel.com/capacares-projects/capacare/settings/environment-variables
4. Update these environment variables with your new credentials:
   - GMAIL_USER (your new Gmail address)
   - GMAIL_APP_PASSWORD (your new App password)
   - CONTACT_EMAIL (the email address that will receive the messages)
5. Visit the Vercel dashboard: https://vercel.com/capacares-projects/capacare
6. Deploy the changes:
   - Find "Active Branches"
   - Click the three dots next to "main"
   - Select "Redeploy"
7. Test the setup:
   - Go to any page with a contact form
   - Submit a test message
   - You should see a success message on the website
   - Check the sent folder in your new Gmail account for the test message

## Setting up Gmail for Development Environment

1. Create a new Gmail account [here](https://support.google.com/mail/answer/56256?hl=en)
2. Set up an App password for this account [instructions here](https://support.google.com/mail/answer/185833?hl=en)
3. In your project, locate and open the `.env` file
4. Update these environment variables:
   - GMAIL_USER (your new Gmail address)
   - GMAIL_APP_PASSWORD (your new App password)
   - CONTACT_EMAIL (the email address that will receive the messages)
5. Test the setup:
   - Go to any page with a contact form
   - Submit a test message
   - You should see a success message on the website
   - Check the sent folder in your new Gmail account for the test message

## Important Notes

- Always keep your secret keys confidential
- The site key is public and can be safely used in client-side code
- The secret key is used on the next.js server and is not exposed to the client
- For development, make sure to use localhost in your domain settings
- Different keys should be used for development and production environments
