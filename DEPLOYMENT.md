# NEURAL-CLAW 2K26 - Production Deployment Guide

## Prerequisites

Before deploying, ensure you have the following:

1. **Node.js** v20 or higher
2. **pnpm** package manager (`npm install -g pnpm`)
3. **Supabase** account and project
4. **Stripe** account (for payment processing)
5. **Resend** account (for email notifications)
6. **Vercel** account (for hosting)

## Environment Variables Setup

Create a `.env.local` file in the root directory with the following variables:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# Stripe Configuration
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
STRIPE_SECRET_KEY=sk_test_your_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here

# Resend Email Configuration
RESEND_API_KEY=re_your_api_key_here

# App Configuration
NEXT_PUBLIC_APP_URL=https://your-domain.com
NODE_ENV=production

# Optional: Analytics and Monitoring
NEXT_PUBLIC_ANALYTICS_ID=your_analytics_id
```

### Getting Your Keys

#### Supabase
1. Go to your Supabase project dashboard
2. Navigate to Settings > API
3. Copy the Project URL and anon/public key
4. Copy the service_role key (keep this secret!)

#### Stripe
1. Go to Stripe Dashboard > Developers > API keys
2. Copy Publishable key and Secret key
3. For webhooks:
   - Create a webhook endpoint: `https://your-domain.com/api/webhooks/stripe`
   - Select events: `checkout.session.completed`, `payment_intent.succeeded`, `charge.refunded`
   - Copy the Signing secret as STRIPE_WEBHOOK_SECRET

#### Resend
1. Go to Resend Dashboard > API Keys
2. Create a new API key
3. Verify your domain for sending emails

## Database Setup

1. Go to your Supabase SQL Editor
2. Run the migration scripts in order:
   ```sql
   -- First, run the base tables script
   -- Copy contents from scripts/001_create_base_tables.sql
   
   -- Then, run the seed data script
   -- Copy contents from scripts/002_seed_data.sql
   ```

3. Enable Row Level Security (RLS) policies as defined in the scripts

4. Create necessary indexes for performance

## Local Development

```bash
# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your credentials

# Run database migrations (optional)
pnpm db:setup

# Start development server
pnpm dev

# Run linting
pnpm lint

# Run type checking
pnpm type-check

# Format code
pnpm format
```

## Building for Production

```bash
# Build the application
pnpm build

# Start production server
pnpm start
```

## Deployment to Vercel

### Option 1: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

### Option 2: GitHub Integration

1. Push your code to GitHub
2. Import your project in Vercel dashboard
3. Configure environment variables in Vercel
4. Vercel will automatically deploy on push to main branch

### Option 3: GitHub Actions (Recommended)

The project includes a CI/CD pipeline that:
- Runs linting and type checking
- Builds the application
- Deploys to Vercel automatically

Required GitHub Secrets:
- `VERCEL_TOKEN` - Your Vercel API token
- `VERCEL_ORG_ID` - Your Vercel organization ID
- `VERCEL_PROJECT_ID` - Your Vercel project ID
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_APP_URL`

## Post-Deployment Checklist

### 1. Verify Environment Variables
- [ ] All environment variables are set in Vercel
- [ ] No sensitive values are exposed in client-side code

### 2. Database Configuration
- [ ] Supabase tables are created
- [ ] RLS policies are enabled
- [ ] Indexes are created for performance

### 3. Payment Processing
- [ ] Stripe webhook is configured and active
- [ ] Test payment flow in staging environment
- [ ] Verify webhook signature validation

### 4. Email Notifications
- [ ] Resend domain is verified
- [ ] Test email delivery
- [ ] Configure SPF/DKIM records for better deliverability

### 5. Security
- [ ] HTTPS is enforced
- [ ] CORS policies are configured
- [ ] Rate limiting is implemented on API routes
- [ ] Input validation is in place

### 6. Monitoring
- [ ] Error tracking is configured (e.g., Sentry)
- [ ] Analytics is set up
- [ ] Logging is configured
- [ ] Uptime monitoring is enabled

### 7. Performance
- [ ] Images are optimized
- [ ] Caching strategies are implemented
- [ ] CDN is configured
- [ ] Bundle size is optimized

## Testing Webhooks Locally

Use Stripe CLI to test webhooks locally:

```bash
# Install Stripe CLI
brew install stripe/stripe-cli/stripe

# Login to Stripe
stripe login

# Forward webhooks to localhost
stripe listen --forward-to localhost:3000/api/webhooks/stripe

# Trigger test events
stripe trigger checkout.session.completed
```

## Troubleshooting

### Common Issues

1. **Build fails with TypeScript errors**
   ```bash
   pnpm type-check
   # Fix any type errors before building
   ```

2. **Environment variables not loading**
   - Ensure `.env.local` is in the root directory
   - Restart the development server after changes
   - Check variable names match exactly

3. **Webhook signature verification fails**
   - Verify STRIPE_WEBHOOK_SECRET is correct
   - Ensure you're using the signing secret, not API key
   - Check webhook endpoint is accessible

4. **Database connection errors**
   - Verify Supabase URL and keys
   - Check network connectivity
   - Ensure RLS policies allow the operations

## Support

For issues and questions:
- Check the documentation files in the root directory
- Review error logs in Vercel dashboard
- Contact the development team

## License

© 2026 NEURAL-CLAW. All rights reserved.
