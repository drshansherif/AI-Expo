import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error('[v0] Missing Supabase credentials')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

async function setupDatabase() {
  console.log('[v0] Starting database setup...')

  try {
    // Create attendees table
    console.log('[v0] Creating attendees table...')
    const { error: attendeesError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS attendees (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          email VARCHAR(255) UNIQUE NOT NULL,
          name VARCHAR(255) NOT NULL,
          ticket_tier VARCHAR(50) NOT NULL CHECK (ticket_tier IN ('explorer', 'developer', 'executive')),
          quantity INT NOT NULL DEFAULT 1,
          qr_code VARCHAR(255) UNIQUE,
          purchased_at TIMESTAMP DEFAULT NOW(),
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        )
      `,
    })

    if (attendeesError && !attendeesError.message.includes('already exists')) {
      throw attendeesError
    }
    console.log('[v0] Attendees table ready')

    // Create booths table
    console.log('[v0] Creating booths table...')
    const { error: boothsError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS booths (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          booth_number INT UNIQUE NOT NULL,
          name VARCHAR(255) NOT NULL,
          price INT NOT NULL,
          status VARCHAR(50) NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'reserved', 'sold')),
          owner_id UUID,
          location_x FLOAT,
          location_y FLOAT,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        )
      `,
    })

    if (boothsError && !boothsError.message.includes('already exists')) {
      throw boothsError
    }
    console.log('[v0] Booths table ready')

    // Create sponsors table
    console.log('[v0] Creating sponsors table...')
    const { error: sponsorsError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS sponsors (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          company_name VARCHAR(255) NOT NULL,
          tier VARCHAR(50) NOT NULL CHECK (tier IN ('bronze', 'silver', 'gold', 'platinum')),
          contact_email VARCHAR(255) NOT NULL,
          amount INT NOT NULL,
          payment_status VARCHAR(50) NOT NULL DEFAULT 'pending',
          invoice_id VARCHAR(255),
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        )
      `,
    })

    if (sponsorsError && !sponsorsError.message.includes('already exists')) {
      throw sponsorsError
    }
    console.log('[v0] Sponsors table ready')

    // Create transactions table
    console.log('[v0] Creating transactions table...')
    const { error: transactionsError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS transactions (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          attendee_id UUID REFERENCES attendees(id),
          booth_id UUID REFERENCES booths(id),
          sponsor_id UUID REFERENCES sponsors(id),
          amount INT NOT NULL,
          type VARCHAR(50) NOT NULL CHECK (type IN ('ticket', 'booth', 'sponsor')),
          stripe_payment_intent_id VARCHAR(255),
          status VARCHAR(50) NOT NULL DEFAULT 'pending',
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        )
      `,
    })

    if (transactionsError && !transactionsError.message.includes('already exists')) {
      throw transactionsError
    }
    console.log('[v0] Transactions table ready')

    // Create digital_passes table
    console.log('[v0] Creating digital_passes table...')
    const { error: passesError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS digital_passes (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          attendee_id UUID UNIQUE REFERENCES attendees(id),
          qr_code VARCHAR(255) UNIQUE NOT NULL,
          validated_at TIMESTAMP,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        )
      `,
    })

    if (passesError && !passesError.message.includes('already exists')) {
      throw passesError
    }
    console.log('[v0] Digital passes table ready')

    // Create p2p_trades table
    console.log('[v0] Creating p2p_trades table...')
    const { error: tradesError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS p2p_trades (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          booth_id UUID REFERENCES booths(id),
          seller_id UUID REFERENCES attendees(id),
          buyer_id UUID REFERENCES attendees(id),
          amount INT NOT NULL,
          gas_fee INT NOT NULL,
          status VARCHAR(50) NOT NULL DEFAULT 'pending',
          created_at TIMESTAMP DEFAULT NOW(),
          completed_at TIMESTAMP,
          updated_at TIMESTAMP DEFAULT NOW()
        )
      `,
    })

    if (tradesError && !tradesError.message.includes('already exists')) {
      throw tradesError
    }
    console.log('[v0] P2P trades table ready')

    // Create stripe_customers table
    console.log('[v0] Creating stripe_customers table...')
    const { error: stripeError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS stripe_customers (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          attendee_id UUID UNIQUE REFERENCES attendees(id),
          stripe_customer_id VARCHAR(255) UNIQUE NOT NULL,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        )
      `,
    })

    if (stripeError && !stripeError.message.includes('already exists')) {
      throw stripeError
    }
    console.log('[v0] Stripe customers table ready')

    console.log('[v0] Database setup completed successfully!')
  } catch (error) {
    console.error('[v0] Database setup error:', error)
    process.exit(1)
  }
}

setupDatabase()
