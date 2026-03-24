-- Neural-Claw 2K26 Event Management Database Schema

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Attendees table
CREATE TABLE IF NOT EXISTS attendees (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) NOT NULL UNIQUE,
  name VARCHAR(255) NOT NULL,
  ticket_tier VARCHAR(50) NOT NULL CHECK (ticket_tier IN ('explorer', 'developer', 'executive')),
  quantity INT NOT NULL DEFAULT 1,
  qr_code VARCHAR(255) UNIQUE,
  status VARCHAR(50) NOT NULL DEFAULT 'purchased' CHECK (status IN ('purchased', 'checked_in', 'refunded')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Booths table
CREATE TABLE IF NOT EXISTS booths (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booth_number INT NOT NULL UNIQUE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  size VARCHAR(50) NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'reserved', 'sold')),
  position_x INT,
  position_y INT,
  owner_id UUID REFERENCES attendees(id) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sponsors table
CREATE TABLE IF NOT EXISTS sponsors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_name VARCHAR(255) NOT NULL UNIQUE,
  contact_email VARCHAR(255) NOT NULL,
  contact_name VARCHAR(255) NOT NULL,
  tier VARCHAR(50) NOT NULL CHECK (tier IN ('gold', 'silver', 'bronze')),
  amount DECIMAL(10, 2) NOT NULL,
  logo_url VARCHAR(500),
  website VARCHAR(500),
  status VARCHAR(50) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'active', 'completed')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type VARCHAR(50) NOT NULL CHECK (type IN ('ticket', 'booth', 'sponsorship')),
  attendee_id UUID REFERENCES attendees(id) ON DELETE CASCADE,
  sponsor_id UUID REFERENCES sponsors(id) ON DELETE CASCADE,
  amount DECIMAL(10, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  status VARCHAR(50) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
  stripe_payment_intent_id VARCHAR(255),
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Digital Passes table (for unique QR codes)
CREATE TABLE IF NOT EXISTS digital_passes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  attendee_id UUID NOT NULL REFERENCES attendees(id) ON DELETE CASCADE,
  qr_id VARCHAR(255) NOT NULL UNIQUE,
  pass_type VARCHAR(50) NOT NULL CHECK (pass_type IN ('explorer', 'developer', 'executive')),
  valid_until TIMESTAMP NOT NULL,
  is_used BOOLEAN DEFAULT FALSE,
  used_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- P2P Trades table (for booth secondary market)
CREATE TABLE IF NOT EXISTS p2p_trades (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booth_id UUID NOT NULL REFERENCES booths(id) ON DELETE CASCADE,
  seller_id UUID NOT NULL REFERENCES attendees(id) ON DELETE CASCADE,
  buyer_id UUID REFERENCES attendees(id) ON DELETE SET NULL,
  original_price DECIMAL(10, 2) NOT NULL,
  trade_price DECIMAL(10, 2) NOT NULL,
  network_fee DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'accepted', 'completed', 'cancelled')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Stripe Customers table (for idempotent payment handling)
CREATE TABLE IF NOT EXISTS stripe_customers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  attendee_id UUID UNIQUE REFERENCES attendees(id) ON DELETE CASCADE,
  sponsor_id UUID UNIQUE REFERENCES sponsors(id) ON DELETE CASCADE,
  stripe_customer_id VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for faster queries
CREATE INDEX idx_attendees_email ON attendees(email);
CREATE INDEX idx_attendees_ticket_tier ON attendees(ticket_tier);
CREATE INDEX idx_booths_status ON booths(status);
CREATE INDEX idx_booths_owner ON booths(owner_id);
CREATE INDEX idx_sponsors_tier ON sponsors(tier);
CREATE INDEX idx_sponsors_status ON sponsors(status);
CREATE INDEX idx_transactions_attendee ON transactions(attendee_id);
CREATE INDEX idx_transactions_sponsor ON transactions(sponsor_id);
CREATE INDEX idx_transactions_stripe_id ON transactions(stripe_payment_intent_id);
CREATE INDEX idx_digital_passes_attendee ON digital_passes(attendee_id);
CREATE INDEX idx_p2p_trades_booth ON p2p_trades(booth_id);
CREATE INDEX idx_p2p_trades_status ON p2p_trades(status);

-- Enable Row Level Security (RLS)
ALTER TABLE attendees ENABLE ROW LEVEL SECURITY;
ALTER TABLE booths ENABLE ROW LEVEL SECURITY;
ALTER TABLE sponsors ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE digital_passes ENABLE ROW LEVEL SECURITY;
ALTER TABLE p2p_trades ENABLE ROW LEVEL SECURITY;
ALTER TABLE stripe_customers ENABLE ROW LEVEL SECURITY;

-- RLS Policies - Attendees: Users can only see their own data
CREATE POLICY "attendees_select_own" ON attendees
  FOR SELECT USING (auth.uid()::text = id::text OR TRUE); -- Public read for now, restrict in production

CREATE POLICY "attendees_update_own" ON attendees
  FOR UPDATE USING (auth.uid()::text = id::text);

-- RLS Policies - Booths: Anyone can read, only owners can update
CREATE POLICY "booths_select_public" ON booths
  FOR SELECT USING (TRUE);

CREATE POLICY "booths_update_owner" ON booths
  FOR UPDATE USING (owner_id = auth.uid()::uuid);

-- RLS Policies - Digital Passes: Users can only see their own
CREATE POLICY "passes_select_own" ON digital_passes
  FOR SELECT USING (attendee_id = auth.uid()::uuid OR auth.role() = 'service_role');

-- RLS Policies - Transactions: Admins and owners can read
CREATE POLICY "transactions_select_own" ON transactions
  FOR SELECT USING (auth.role() = 'service_role' OR attendee_id = auth.uid()::uuid OR sponsor_id = auth.uid()::uuid);

-- RLS Policies - P2P Trades: Public read, seller/buyer can update
CREATE POLICY "trades_select_public" ON p2p_trades
  FOR SELECT USING (TRUE);

CREATE POLICY "trades_update_participants" ON p2p_trades
  FOR UPDATE USING (seller_id = auth.uid()::uuid OR buyer_id = auth.uid()::uuid OR auth.role() = 'service_role');

-- Create a function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply triggers to update updated_at
CREATE TRIGGER update_attendees_updated_at BEFORE UPDATE ON attendees
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_booths_updated_at BEFORE UPDATE ON booths
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_sponsors_updated_at BEFORE UPDATE ON sponsors
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_transactions_updated_at BEFORE UPDATE ON transactions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_p2p_trades_updated_at BEFORE UPDATE ON p2p_trades
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
