import { NextRequest, NextResponse } from 'next/server'
import { createBoothCheckoutSession } from '@/lib/stripe-utils'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { booth_id, booth_number, booth_name, price, email, name } = body

    if (!booth_id || booth_number === undefined || !booth_name || !price || !email || !name) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const session = await createBoothCheckoutSession({
      booth_id,
      booth_number: parseInt(booth_number),
      booth_name,
      price: parseFloat(price),
      email,
      name,
    })

    return NextResponse.json({
      sessionId: session.id,
      url: session.url,
    })
  } catch (error) {
    console.error('[v0] Booth checkout error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Checkout failed' },
      { status: 500 }
    )
  }
}
