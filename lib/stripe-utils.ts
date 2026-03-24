import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2023-10-16',
})

// Supabase admin client for server-side operations
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.SUPABASE_SERVICE_ROLE_KEY || ''
)

export { stripe }

// Types
export interface TicketCheckoutSession {
  tier: 'explorer' | 'developer' | 'executive'
  quantity: number
  email: string
  name: string
}

export interface BoothCheckoutSession {
  booth_id: string
  booth_number: number
  booth_name: string
  price: number
  email: string
  name: string
}

export interface SponsorshipInvoice {
  sponsor_id: string
  company_name: string
  amount: number
  tier: 'gold' | 'silver' | 'bronze'
  email: string
}

// Price tiers for tickets
const TICKET_PRICES: Record<string, { price: number; label: string }> = {
  explorer: { price: 19900, label: 'Neural Explorer' },
  developer: { price: 59900, label: 'Core Developer' },
  executive: { price: 149900, label: 'Synapse Executive' },
}

// Sponsorship tiers
const SPONSORSHIP_TIERS: Record<string, number> = {
  gold: 50000,
  silver: 30000,
  bronze: 10000,
}

/**
 * Create a Stripe Checkout session for ticket purchases
 */
export async function createTicketCheckoutSession(data: TicketCheckoutSession) {
  const { tier, quantity, email, name } = data

  if (!TICKET_PRICES[tier]) {
    throw new Error(`Invalid ticket tier: ${tier}`)
  }

  const priceData = TICKET_PRICES[tier]

  // Get or create Stripe customer
  const customers = await stripe.customers.list({
    email,
    limit: 1,
  })

  let customerId = customers.data[0]?.id

  if (!customerId) {
    const customer = await stripe.customers.create({
      email,
      name,
      metadata: {
        type: 'ticket_buyer',
      },
    })
    customerId = customer.id
  }

  // Create payment intent
  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: priceData.label,
            description: `Event Pass - NEURAL-CLAW 2K26`,
            metadata: {
              tier,
              event: 'neural-claw-2k26',
            },
          },
          unit_amount: priceData.price,
        },
        quantity,
      },
    ],
    mode: 'payment',
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout?success=true&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout?success=false`,
    metadata: {
      type: 'ticket',
      tier,
      quantity: quantity.toString(),
      email,
    },
  })

  return session
}

/**
 * Create a Stripe Checkout session for booth purchases
 */
export async function createBoothCheckoutSession(data: BoothCheckoutSession) {
  const { booth_id, booth_number, booth_name, price, email, name } = data

  // Get or create Stripe customer
  const customers = await stripe.customers.list({
    email,
    limit: 1,
  })

  let customerId = customers.data[0]?.id

  if (!customerId) {
    const customer = await stripe.customers.create({
      email,
      name,
      metadata: {
        type: 'booth_buyer',
      },
    })
    customerId = customer.id
  }

  // Create checkout session
  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: booth_name,
            description: `Booth #${booth_number} - NEURAL-CLAW 2K26`,
            metadata: {
              booth_id,
              booth_number: booth_number.toString(),
            },
          },
          unit_amount: Math.round(price * 100),
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout?success=true&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout?success=false`,
    metadata: {
      type: 'booth',
      booth_id,
      booth_number: booth_number.toString(),
      email,
    },
  })

  return session
}

/**
 * Create a Stripe invoice for sponsorships
 */
export async function createSponsorshipInvoice(data: SponsorshipInvoice) {
  const { sponsor_id, company_name, amount, tier, email } = data

  // Get or create Stripe customer
  const customers = await stripe.customers.list({
    email,
    limit: 1,
  })

  let customerId = customers.data[0]?.id

  if (!customerId) {
    const customer = await stripe.customers.create({
      email,
      name: company_name,
      metadata: {
        type: 'sponsor',
        tier,
      },
    })
    customerId = customer.id
  }

  // Create invoice
  const invoice = await stripe.invoices.create({
    customer: customerId,
    metadata: {
      sponsor_id,
      type: 'sponsorship',
      tier,
    },
    collection_method: 'send_invoice',
    days_due_date: 30,
  })

  // Add line item
  await stripe.invoiceItems.create({
    customer: customerId,
    amount: Math.round(amount * 100),
    currency: 'usd',
    description: `${tier.toUpperCase()} Sponsorship - NEURAL-CLAW 2K26`,
    invoice: invoice.id,
    metadata: {
      sponsorship_tier: tier,
    },
  })

  // Finalize invoice
  const finalizedInvoice = await stripe.invoices.finalizeInvoice(invoice.id)

  return finalizedInvoice
}

/**
 * Retrieve a Stripe checkout session
 */
export async function getCheckoutSession(sessionId: string) {
  const session = await stripe.checkout.sessions.retrieve(sessionId, {
    expand: ['line_items', 'payment_intent'],
  })
  return session
}

/**
 * Retrieve a Stripe payment intent
 */
export async function getPaymentIntent(intentId: string) {
  const intent = await stripe.paymentIntents.retrieve(intentId)
  return intent
}

/**
 * Handle successful ticket purchase
 */
export async function handleTicketPurchase(sessionId: string) {
  const session = await getCheckoutSession(sessionId)

  if (session.payment_status !== 'paid') {
    throw new Error('Payment not completed')
  }

  const metadata = session.metadata
  if (!metadata || metadata.type !== 'ticket') {
    throw new Error('Invalid session metadata')
  }

  const { tier, quantity, email } = metadata
  const quantityNum = parseInt(quantity || '1')

  // Create attendee
  const attendee = await supabaseAdmin
    .from('attendees')
    .insert([
      {
        email,
        name: session.customer_details?.name || 'Guest',
        ticket_tier: tier,
        quantity: quantityNum,
        status: 'purchased',
      },
    ])
    .select()
    .single()

  if (attendee.error) throw attendee.error

  // Create transaction
  await supabaseAdmin.from('transactions').insert([
    {
      type: 'ticket',
      attendee_id: attendee.data.id,
      amount: (session.amount_total || 0) / 100,
      currency: session.currency || 'usd',
      status: 'completed',
      stripe_payment_intent_id: typeof session.payment_intent === 'string' ? session.payment_intent : session.payment_intent?.id,
      description: `Ticket purchase: ${tier} (x${quantityNum})`,
    },
  ])

  return attendee.data
}

/**
 * Handle successful booth purchase
 */
export async function handleBoothPurchase(sessionId: string) {
  const session = await getCheckoutSession(sessionId)

  if (session.payment_status !== 'paid') {
    throw new Error('Payment not completed')
  }

  const metadata = session.metadata
  if (!metadata || metadata.type !== 'booth') {
    throw new Error('Invalid session metadata')
  }

  const { booth_id, email } = metadata

  // Create attendee
  const attendee = await supabaseAdmin
    .from('attendees')
    .insert([
      {
        email,
        name: session.customer_details?.name || 'Guest',
        ticket_tier: 'developer',
        quantity: 1,
        status: 'purchased',
      },
    ])
    .select()
    .single()

  if (attendee.error) throw attendee.error

  // Update booth
  await supabaseAdmin
    .from('booths')
    .update({
      status: 'sold',
      owner_id: attendee.data.id,
    })
    .eq('id', booth_id)

  // Create transaction
  await supabaseAdmin.from('transactions').insert([
    {
      type: 'booth',
      attendee_id: attendee.data.id,
      amount: (session.amount_total || 0) / 100,
      currency: session.currency || 'usd',
      status: 'completed',
      stripe_payment_intent_id: typeof session.payment_intent === 'string' ? session.payment_intent : session.payment_intent?.id,
      description: `Booth purchase: #${booth_id}`,
    },
  ])

  return { attendee: attendee.data, booth_id }
}
