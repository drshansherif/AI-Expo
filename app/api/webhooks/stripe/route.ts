import { NextRequest, NextResponse } from 'next/server'
import { stripe, handleTicketPurchase, handleBoothPurchase, getCheckoutSession } from '@/lib/stripe-utils'
import { sendTicketEmail, sendBoothEmail } from '@/lib/email-utils'
import { supabaseAdmin } from '@/lib/db-setup'
import { Readable } from 'stream'

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || ''

// Convert Node readable stream to buffer
async function streamToBuffer(readable: Readable): Promise<Buffer> {
  const chunks = []
  for await (const chunk of readable) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk)
  }
  return Buffer.concat(chunks)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = request.headers.get('stripe-signature')

    if (!signature) {
      return NextResponse.json(
        { error: 'No signature provided' },
        { status: 400 }
      )
    }

    let event

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
    } catch (err) {
      console.error('[v0] Webhook signature verification failed:', err)
      return NextResponse.json(
        { error: 'Webhook signature verification failed' },
        { status: 400 }
      )
    }

    // Handle checkout.session.completed events
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as any

      try {
        if (session.metadata?.type === 'ticket') {
          console.log('[v0] Processing ticket purchase:', session.id)
          const attendee = await handleTicketPurchase(session.id)
          
          // Send confirmation email
          try {
            const fullSession = await getCheckoutSession(session.id)
            await sendTicketEmail({
              email: attendee.email,
              name: attendee.name,
              tier: attendee.ticket_tier,
              quantity: attendee.quantity,
              qr_code: attendee.qr_code || 'QR-' + attendee.id.slice(0, 8),
              event_date: 'June 25, 2026',
            })
          } catch (emailError) {
            console.error('[v0] Error sending ticket email:', emailError)
          }
        } else if (session.metadata?.type === 'booth') {
          console.log('[v0] Processing booth purchase:', session.id)
          const { attendee, booth_id } = await handleBoothPurchase(session.id)
          
          // Send confirmation email
          try {
            const boothData = await supabaseAdmin
              .from('booths')
              .select('*')
              .eq('id', booth_id)
              .single()
            
            if (boothData.data) {
              await sendBoothEmail({
                email: attendee.email,
                company_name: attendee.name,
                booth_number: boothData.data.booth_number,
                booth_name: boothData.data.name,
                price: boothData.data.price,
                event_date: 'June 25, 2026',
              })
            }
          } catch (emailError) {
            console.error('[v0] Error sending booth email:', emailError)
          }
        }
      } catch (error) {
        console.error('[v0] Error processing checkout:', error)
        // Don't fail the webhook, log for manual review
      }
    }

    // Handle payment_intent.succeeded for sponsorships
    if (event.type === 'payment_intent.succeeded') {
      const intent = event.data.object as any
      console.log('[v0] Payment intent succeeded:', intent.id)
      // Handle sponsorship payments here if needed
    }

    // Handle charge.refunded for refunds
    if (event.type === 'charge.refunded') {
      const charge = event.data.object as any
      console.log('[v0] Charge refunded:', charge.id)
      // Update transaction status to refunded
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('[v0] Webhook error:', error)
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    )
  }
}

// Disable body parsing for webhook route
export const config = {
  api: {
    bodyParser: false,
  },
}
