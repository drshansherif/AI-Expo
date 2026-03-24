import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/db-setup'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const attendeeId = searchParams.get('attendee_id')
    const type = searchParams.get('type')

    let query = supabaseAdmin.from('transactions').select('*')

    if (attendeeId) {
      query = query.eq('attendee_id', attendeeId)
    }

    if (type) {
      query = query.eq('type', type)
    }

    const { data, error } = await query.order('created_at', { ascending: false })

    if (error) throw error
    return NextResponse.json(data)
  } catch (error) {
    console.error('[v0] Transactions GET error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch transactions' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      type,
      attendee_id,
      sponsor_id,
      amount,
      currency,
      status,
      stripe_payment_intent_id,
      description,
    } = body

    if (!type || !amount) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const { data, error } = await supabaseAdmin
      .from('transactions')
      .insert([
        {
          type,
          attendee_id: attendee_id || null,
          sponsor_id: sponsor_id || null,
          amount: parseFloat(amount),
          currency: currency || 'USD',
          status: status || 'pending',
          stripe_payment_intent_id: stripe_payment_intent_id || null,
          description: description || null,
        },
      ])
      .select()
      .single()

    if (error) throw error
    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    console.error('[v0] Transactions POST error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to create transaction' },
      { status: 500 }
    )
  }
}
