import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error('Missing Supabase environment variables')
}

// Create admin client with service role key
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)

// Create client-side Supabase client
export const supabase = createClient(
  supabaseUrl,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
)

// Database types
export interface Attendee {
  id: string
  email: string
  name: string
  ticket_tier: 'explorer' | 'developer' | 'executive'
  quantity: number
  qr_code?: string
  status: 'purchased' | 'checked_in' | 'refunded'
  created_at: string
  updated_at: string
}

export interface Booth {
  id: string
  booth_number: number
  name: string
  description?: string
  price: number
  size: string
  status: 'available' | 'reserved' | 'sold'
  position_x?: number
  position_y?: number
  owner_id?: string
  created_at: string
  updated_at: string
}

export interface Sponsor {
  id: string
  company_name: string
  contact_email: string
  contact_name: string
  tier: 'gold' | 'silver' | 'bronze'
  amount: number
  logo_url?: string
  website?: string
  status: 'pending' | 'approved' | 'active' | 'completed'
  created_at: string
  updated_at: string
}

export interface Transaction {
  id: string
  type: 'ticket' | 'booth' | 'sponsorship'
  attendee_id?: string
  sponsor_id?: string
  amount: number
  currency: string
  status: 'pending' | 'completed' | 'failed' | 'refunded'
  stripe_payment_intent_id?: string
  description?: string
  created_at: string
  updated_at: string
}

export interface DigitalPass {
  id: string
  attendee_id: string
  qr_id: string
  pass_type: 'explorer' | 'developer' | 'executive'
  valid_until: string
  is_used: boolean
  used_at?: string
  created_at: string
}

export interface P2PTrade {
  id: string
  booth_id: string
  seller_id: string
  buyer_id?: string
  original_price: number
  trade_price: number
  network_fee: number
  status: 'open' | 'accepted' | 'completed' | 'cancelled'
  created_at: string
  completed_at?: string
  updated_at: string
}

export interface StripeCustomer {
  id: string
  attendee_id?: string
  sponsor_id?: string
  stripe_customer_id: string
  created_at: string
}

// Database helper functions
export async function createAttendee(data: Omit<Attendee, 'id' | 'created_at' | 'updated_at'>) {
  const { data: attendee, error } = await supabaseAdmin
    .from('attendees')
    .insert([data])
    .select()
    .single()

  if (error) throw error
  return attendee as Attendee
}

export async function getAttendee(id: string) {
  const { data, error } = await supabase
    .from('attendees')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data as Attendee
}

export async function getBoothsByStatus(status: string) {
  const { data, error } = await supabase
    .from('booths')
    .select('*')
    .eq('status', status)

  if (error) throw error
  return data as Booth[]
}

export async function getSponsorsByTier(tier: string) {
  const { data, error } = await supabase
    .from('sponsors')
    .select('*')
    .eq('tier', tier)

  if (error) throw error
  return data as Sponsor[]
}

export async function createTransaction(data: Omit<Transaction, 'id' | 'created_at' | 'updated_at'>) {
  const { data: transaction, error } = await supabaseAdmin
    .from('transactions')
    .insert([data])
    .select()
    .single()

  if (error) throw error
  return transaction as Transaction
}

export async function getTransactionsByAttendee(attendee_id: string) {
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .eq('attendee_id', attendee_id)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as Transaction[]
}

export async function updateBoothStatus(booth_id: string, status: string, owner_id?: string) {
  const { data, error } = await supabaseAdmin
    .from('booths')
    .update({ status, owner_id: owner_id || null })
    .eq('id', booth_id)
    .select()
    .single()

  if (error) throw error
  return data as Booth
}

export async function createP2PTrade(data: Omit<P2PTrade, 'id' | 'created_at' | 'updated_at'>) {
  const { data: trade, error } = await supabaseAdmin
    .from('p2p_trades')
    .insert([data])
    .select()
    .single()

  if (error) throw error
  return trade as P2PTrade
}

export async function getP2PTradesByBooth(booth_id: string) {
  const { data, error } = await supabase
    .from('p2p_trades')
    .select('*')
    .eq('booth_id', booth_id)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as P2PTrade[]
}

export async function getOrCreateStripeCustomer(attendee_id: string, stripe_customer_id: string) {
  const { data, error } = await supabaseAdmin
    .from('stripe_customers')
    .upsert({
      attendee_id,
      stripe_customer_id,
    }, {
      onConflict: 'attendee_id',
    })
    .select()
    .single()

  if (error) throw error
  return data as StripeCustomer
}
