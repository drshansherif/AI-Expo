import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/db-setup'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')

    let query = supabaseAdmin.from('booths').select('*')

    if (status) {
      query = query.eq('status', status)
    }

    const { data, error } = await query.order('booth_number', { ascending: true })

    if (error) throw error
    return NextResponse.json(data)
  } catch (error) {
    console.error('[v0] Booths GET error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to fetch booths' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { booth_number, name, description, price, size, position_x, position_y } = body

    if (!booth_number || !name || price === undefined || !size) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const { data, error } = await supabaseAdmin
      .from('booths')
      .insert([
        {
          booth_number,
          name,
          description,
          price: parseFloat(price),
          size,
          position_x: position_x || null,
          position_y: position_y || null,
          status: 'available',
        },
      ])
      .select()
      .single()

    if (error) throw error
    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    console.error('[v0] Booths POST error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to create booth' },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, status, owner_id } = body

    if (!id) {
      return NextResponse.json(
        { error: 'Booth ID is required' },
        { status: 400 }
      )
    }

    const updateData: any = {}
    if (status) updateData.status = status
    if (owner_id) updateData.owner_id = owner_id

    const { data, error } = await supabaseAdmin
      .from('booths')
      .update(updateData)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return NextResponse.json(data)
  } catch (error) {
    console.error('[v0] Booths PATCH error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to update booth' },
      { status: 500 }
    )
  }
}
