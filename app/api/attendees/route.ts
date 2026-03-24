import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/db-setup'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (id) {
      const { data, error } = await supabaseAdmin
        .from('attendees')
        .select('*')
        .eq('id', id)
        .single()

      if (error) throw error
      return NextResponse.json(data)
    }

    const { data, error } = await supabaseAdmin
      .from('attendees')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return NextResponse.json(data)
  } catch (error) {
    console.error('[v0] Attendees GET error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch attendees' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, name, ticket_tier, quantity } = body

    if (!email || !name || !ticket_tier) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const { data, error } = await supabaseAdmin
      .from('attendees')
      .insert([
        {
          email,
          name,
          ticket_tier,
          quantity: quantity || 1,
          status: 'purchased',
        },
      ])
      .select()
      .single()

    if (error) throw error
    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    console.error('[v0] Attendees POST error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to create attendee' },
      { status: 500 }
    )
  }
}
