# CI/CD Pipeline Documentation

## Infrastructure Overview

Our application is deployed through Vercel's platform. You can access the Vercel dashboard at [https://vercel.com/capacares-projects](https://vercel.com/capacares-projects). For login credentials, please refer to the Project Login's page in our internal documentation.

## Initial Setup

Since our GitHub repository exists within an organization rather than a personal repository, we cannot directly integrate Vercel without a Pro plan. To address this limitation, we've implemented two separate pipelines. Before utilizing these pipelines, you'll need to configure your local environment.

### Local Environment Configuration

First, you'll need to connect your local project to Vercel:

1. Install the Vercel CLI if you haven't already
2. Run `vercel login` in your terminal
3. Choose the email login option and use the credentials from the Project Login's page
4. After successful authentication, run `vercel link` to generate necessary project linkage

## Pipeline Architecture

We maintain two distinct pipelines in our codebase:

### Production Pipeline (`production.yaml`)

The production pipeline handles our main deployment process. Here are its key characteristics:

- **Trigger**: Automatically activates on pushes to the `main` branch
- **Environment**: Deploys to the production environment using the Capacare domain
- **Dataset**: Utilizes the production dataset from Sanity (configured in `.env.production`)
- **Current Status**: Implements basic build and deploy functionality
- **Future Improvements**: Plans include adding linting and testing scripts

### Preview Pipeline (`preview.yaml`)

The preview pipeline enables testing features in an environment that mirrors production:

- **Trigger**: Activates on pushes to any non-main branch
- **Environment**: Creates dedicated preview environments for each branch
- **Purpose**: Enables simultaneous testing of multiple features
- **Dataset**: Currently configured to use the production Sanity dataset (controlled via Vercel environment variables)

## Environment Configuration

### Sanity Dataset Management

Our environment setup uses different Sanity datasets based on the deployment context:

#### Local Development

- Always uses the development dataset
- Configured through local `.env` file
- Allows content experimentation without affecting production

#### Production Environment

- Uses the production dataset
- Configuration located in `.env.production`
- Changes affect live site content

#### Preview Environment

- Currently uses production dataset
- Configurable through Vercel environment variables
- Dataset changes require new GitHub deployments

### Sanity Domain Configuration

All domains used by our pipelines must be whitelisted in the Sanity project dashboard. This includes:

- Production domain
- Auto-assigned preview domains
- All necessary configurations have been completed

## Important Considerations

### Environment Variable Updates

When modifying environment variables for preview deployments:

1. Changes made in Vercel's project settings won't apply to existing deployments
2. A new deployment triggered from GitHub is required to apply changes
3. Simply redeploying from Vercel won't incorporate environment variable updates

### Dataset Visibility

To ensure you're working with the correct dataset:

1. Check the dataset indicator in the top left corner of the CMS
2. Verify environment variables match intended dataset
3. For preview environments, confirm Vercel environment variable settings

### Deployment Process

For preview environments:

1. Each branch gets its unique preview URL
2. Multiple previews can run simultaneously
3. Preview environments can serve as acceptance testing environments for release branches

## Best Practices

1. Always verify the active dataset before making content changes
2. Use development dataset for local experimentation
3. Test significant changes in preview environment before production deployment
4. Double-check environment variables when setting up new deployments
5. Maintain clear separation between development and production content

## Troubleshooting

If environment variables aren't taking effect:

1. Verify changes in Vercel project settings
2. Trigger a new deployment from GitHub
3. Confirm dataset indicator shows correct environment
4. Check local `.env` configuration if working in development
