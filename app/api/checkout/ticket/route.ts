import { NextRequest, NextResponse } from 'next/server'
import { createTicketCheckoutSession } from '@/lib/stripe-utils'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { tier, quantity, email, name } = body

    if (!tier || !quantity || !email || !name) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const session = await createTicketCheckoutSession({
      tier,
      quantity: parseInt(quantity),
      email,
      name,
    })

    return NextResponse.json({
      sessionId: session.id,
      url: session.url,
    })
  } catch (error) {
    console.error('[v0] Ticket checkout error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Checkout failed' },
      { status: 500 }
    )
  }
}
