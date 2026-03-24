# NEURAL-CLAW 2K26 Production Integration Guide

## Overview

This guide covers the complete production stack implementation with Supabase, Stripe, Resend, and PWA capabilities.

## Phase 1: Database Setup (Supabase)

### Schema Created
- **attendees** - Event attendees with ticket tier and status
- **booths** - Exhibition booths with pricing and status
- **sponsors** - Sponsorship packages with tiers
- **transactions** - All revenue transactions for analytics
- **digital_passes** - QR codes for check-in
- **p2p_trades** - Secondary booth marketplace
- **stripe_customers** - Customer mapping for idempotent payments

### Environment Variables Required
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### RLS Policies
All tables have Row Level Security enabled:
- Attendees: Users can only see their own data
- Booths: Public read, owner-only updates
- Transactions: Admin and transaction participants
- P2P Trades: Public read, seller/buyer updates

### Initial Data
Mock booth and sponsor data can be seeded via:
```sql
-- See scripts/02-seed-data.sql
INSERT INTO booths (booth_number, name, price, size, position_x, position_y)
VALUES (1, 'Tech Innovation', 5000, 'large', 10, 10);
```

## Phase 2: API Routes

### Ticket Checkout
- **POST** `/api/checkout/ticket`
- Creates Stripe Checkout session for ticket purchase
- Triggers webhook on payment success

### Booth Checkout
- **POST** `/api/checkout/booth`
- Creates Stripe Checkout session for booth purchase
- Updates booth status to 'sold' on success

### Data Operations
- **GET/POST** `/api/attendees` - Manage attendees
- **GET/POST/PATCH** `/api/booths` - Manage booths
- **GET/POST** `/api/transactions` - Track all revenue

### Webhook Handler
- **POST** `/api/webhooks/stripe`
- Processes checkout.session.completed events
- Creates attendee records and transactions
- Triggers confirmation emails

## Phase 3: Stripe Integration

### Setup Steps
1. Create Stripe account at stripe.com
2. Get API keys (Publishable and Secret)
3. Create Stripe products for ticket tiers:
   - Neural Explorer: $199
   - Core Developer: $599
   - Synapse Executive: $1,499
4. Set up webhook endpoint:
   - URL: `https://yourdomain.com/api/webhooks/stripe`
   - Events: checkout.session.completed, charge.refunded

### Environment Variables
```
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### Payment Flow
1. User selects ticket/booth tier
2. Frontend calls `/api/checkout/[type]` with details
3. Stripe Checkout session created
4. User completes payment in Stripe modal
5. Webhook handler processes success
6. Attendee record created
7. Confirmation email sent

## Phase 4: Email Automation (Resend)

### Setup Steps
1. Sign up for Resend at resend.com
2. Add verified sender domain
3. Get API key

### Email Templates
- **Ticket Confirmation** - QR code, pass details, next steps
- **Booth Confirmation** - Booth details, floor plan link
- **Sponsorship Invoice** - Invoice ID, due date, benefits

### Environment Variable
```
RESEND_API_KEY=re_...
```

### Email Triggers
- Ticket purchase → sendTicketEmail()
- Booth purchase → sendBoothEmail()
- Sponsorship → sendSponsorshipEmail()

All triggered automatically via webhook handler.

## Phase 5: PWA & Geolocation

### Service Worker
- Installed at `/public/sw.js`
- Caches critical assets for offline access
- Network-first strategy for API calls
- Cache-first for static assets

### Manifest
- Located at `/public/manifest.json`
- Enables "Add to Home Screen" on mobile
- Defines app shortcuts and icons
- Supports standalone display mode

### Geolocation
Use `lib/geolocation-utils.ts` for:
- Real-time location tracking
- Distance to booth calculations
- Bearing/direction calculations
- Nearby venue discovery

### Implementation
```tsx
import { getCurrentLocation, findNearestVenues } from '@/lib/geolocation-utils'

const location = await getCurrentLocation()
const nearbyBooths = findNearestVenues(location, booths, 5)
```

## Phase 6: Frontend Integration

### Data Hooks
```tsx
// Real-time attendee data
const { attendees, loading, error } = useAttendees(email)

// Booth inventory
const { booths, loading, error } = useBooths('available')

// Transaction history
const { transactions, loading, error } = useTransactions(attendeeId)
```

### Replace Mock Data
Update components to use real data:
1. `attendee-module.tsx` - Use useAttendees hook
2. `floor-plan-mapper.tsx` - Use useBooths hook
3. `financial-dashboard.tsx` - Use useTransactions hook

### Loading States
Add Skeleton components while fetching:
```tsx
{loading ? <Skeleton /> : <Content data={data} />}
```

### Real-time Updates
Supabase subscriptions automatically trigger refetches on database changes.

## Complete Integration Checklist

### Pre-Deployment
- [ ] Supabase project created
- [ ] Database schema migrated
- [ ] RLS policies configured
- [ ] Stripe account and webhook set up
- [ ] Resend API key obtained
- [ ] PWA manifest and SW configured
- [ ] Environment variables set in Vercel
- [ ] Icons generated for PWA

### Testing
- [ ] Ticket purchase flow (end-to-end)
- [ ] Booth purchase flow
- [ ] Webhook delivery and processing
- [ ] Email delivery
- [ ] Service worker offline mode
- [ ] Geolocation on mobile
- [ ] Real-time data syncing

### Deployment
1. Deploy to Vercel
2. Test production Stripe webhook
3. Verify Supabase RLS policies
4. Monitor error logs
5. Test PWA installation on mobile

## Monitoring & Maintenance

### Key Metrics
- Ticket conversion rate
- Average transaction value
- Email delivery rate
- API response times
- Service worker cache hit rate

### Logs to Monitor
- `/api/` routes - Check for payment errors
- `/api/webhooks/stripe` - Webhook processing
- Service worker console - Offline behavior
- Supabase logs - Database errors

### Backup Strategy
- Nightly Supabase backups enabled
- Transaction logs retained for 90 days
- Email delivery records kept for audit

## Troubleshooting

### Payment Issues
- Check Stripe webhook delivery in dashboard
- Verify webhook secret in env variables
- Check Supabase transaction table for records

### Email Delivery
- Verify Resend sender domain
- Check Resend logs for bounce/failure
- Test with test email addresses first

### Real-time Sync Issues
- Verify Supabase RLS policies
- Check browser console for subscription errors
- Ensure anon key has correct permissions

## Security Considerations

1. **RLS Policies** - Restrict data access by user
2. **Webhook Verification** - Always verify Stripe signature
3. **API Keys** - Use service role key only on backend
4. **CORS** - Configure allowed origins
5. **Rate Limiting** - Implement for API routes
6. **PII Encryption** - Consider for sensitive data

## Future Enhancements

- [ ] Payment invoicing for sponsorships
- [ ] P2P booth trading with smart contracts
- [ ] Real-time location mapping
- [ ] Push notifications for event updates
- [ ] Attendee check-in scanning
- [ ] Financial reporting dashboard
- [ ] Integration with popular event tools
