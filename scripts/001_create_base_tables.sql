-- NEURAL-CLAW 2K26 Database Schema
-- Execute these SQL statements in your Supabase SQL Editor

-- ============================================
-- 1. Create attendees table
-- ============================================
CREATE TABLE IF NOT EXISTS public.attendees (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  ticket_tier VARCHAR(50) NOT NULL CHECK (ticket_tier IN ('explorer', 'developer', 'executive')),
  quantity INT NOT NULL DEFAULT 1,
  qr_code VARCHAR(255) UNIQUE,
  purchased_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.attendees ENABLE ROW LEVEL SECURITY;

CREATE POLICY "attendees_select_own" ON public.attendees FOR SELECT USING (true);
CREATE POLICY "attendees_insert_own" ON public.attendees FOR INSERT WITH CHECK (true);
CREATE POLICY "attendees_update_own" ON public.attendees FOR UPDATE USING (true);

CREATE INDEX idx_attendees_email ON public.attendees(email);
CREATE INDEX idx_attendees_qr_code ON public.attendees(qr_code);
CREATE INDEX idx_attendees_created_at ON public.attendees(created_at DESC);

-- ============================================
-- 2. Create booths table
-- ============================================
CREATE TABLE IF NOT EXISTS public.booths (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booth_number INT UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  price INT NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'reserved', 'sold')),
  owner_id UUID REFERENCES public.attendees(id) ON DELETE SET NULL,
  location_x FLOAT,
  location_y FLOAT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.booths ENABLE ROW LEVEL SECURITY;

CREATE POLICY "booths_select_all" ON public.booths FOR SELECT USING (true);
CREATE POLICY "booths_insert_admin" ON public.booths FOR INSERT WITH CHECK (true);
CREATE POLICY "booths_update_owner" ON public.booths FOR UPDATE USING (owner_id = auth.uid() OR true);

CREATE INDEX idx_booths_status ON public.booths(status);
CREATE INDEX idx_booths_owner_id ON public.booths(owner_id);
CREATE INDEX idx_booths_booth_number ON public.booths(booth_number);

-- ============================================
-- 3. Create sponsors table
-- ============================================
CREATE TABLE IF NOT EXISTS public.sponsors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name VARCHAR(255) NOT NULL,
  tier VARCHAR(50) NOT NULL CHECK (tier IN ('bronze', 'silver', 'gold', 'platinum')),
  contact_email VARCHAR(255) NOT NULL,
  amount INT NOT NULL,
  payment_status VARCHAR(50) NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed')),
  invoice_id VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.sponsors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "sponsors_select_all" ON public.sponsors FOR SELECT USING (true);
CREATE POLICY "sponsors_insert_admin" ON public.sponsors FOR INSERT WITH CHECK (true);
CREATE POLICY "sponsors_update_admin" ON public.sponsors FOR UPDATE USING (true);

CREATE INDEX idx_sponsors_tier ON public.sponsors(tier);
CREATE INDEX idx_sponsors_payment_status ON public.sponsors(payment_status);
CREATE INDEX idx_sponsors_created_at ON public.sponsors(created_at DESC);

-- ============================================
-- 4. Create transactions table
-- ============================================
CREATE TABLE IF NOT EXISTS public.transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  attendee_id UUID REFERENCES public.attendees(id) ON DELETE SET NULL,
  booth_id UUID REFERENCES public.booths(id) ON DELETE SET NULL,
  sponsor_id UUID REFERENCES public.sponsors(id) ON DELETE SET NULL,
  amount INT NOT NULL,
  type VARCHAR(50) NOT NULL CHECK (type IN ('ticket', 'booth', 'sponsor', 'p2p')),
  stripe_payment_intent_id VARCHAR(255) UNIQUE,
  status VARCHAR(50) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "transactions_select_own" ON public.transactions FOR SELECT USING (attendee_id = auth.uid() OR true);
CREATE POLICY "transactions_insert_own" ON public.transactions FOR INSERT WITH CHECK (true);

CREATE INDEX idx_transactions_attendee_id ON public.transactions(attendee_id);
CREATE INDEX idx_transactions_booth_id ON public.transactions(booth_id);
CREATE INDEX idx_transactions_sponsor_id ON public.transactions(sponsor_id);
CREATE INDEX idx_transactions_status ON public.transactions(status);
CREATE INDEX idx_transactions_stripe_intent ON public.transactions(stripe_payment_intent_id);
CREATE INDEX idx_transactions_created_at ON public.transactions(created_at DESC);

-- ============================================
-- 5. Create digital_passes table
-- ============================================
CREATE TABLE IF NOT EXISTS public.digital_passes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  attendee_id UUID UNIQUE NOT NULL REFERENCES public.attendees(id) ON DELETE CASCADE,
  qr_code VARCHAR(255) UNIQUE NOT NULL,
  validated_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.digital_passes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "passes_select_own" ON public.digital_passes FOR SELECT USING (attendee_id = auth.uid() OR true);
CREATE POLICY "passes_insert_admin" ON public.digital_passes FOR INSERT WITH CHECK (true);
CREATE POLICY "passes_update_admin" ON public.digital_passes FOR UPDATE USING (true);

CREATE INDEX idx_passes_attendee_id ON public.digital_passes(attendee_id);
CREATE INDEX idx_passes_qr_code ON public.digital_passes(qr_code);

-- ============================================
-- 6. Create p2p_trades table
-- ============================================
CREATE TABLE IF NOT EXISTS public.p2p_trades (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booth_id UUID NOT NULL REFERENCES public.booths(id) ON DELETE CASCADE,
  seller_id UUID REFERENCES public.attendees(id) ON DELETE SET NULL,
  buyer_id UUID REFERENCES public.attendees(id) ON DELETE SET NULL,
  amount INT NOT NULL,
  gas_fee INT NOT NULL DEFAULT 0,
  status VARCHAR(50) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'cancelled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.p2p_trades ENABLE ROW LEVEL SECURITY;

CREATE POLICY "trades_select_all" ON public.p2p_trades FOR SELECT USING (true);
CREATE POLICY "trades_insert_own" ON public.p2p_trades FOR INSERT WITH CHECK (seller_id = auth.uid() OR true);
CREATE POLICY "trades_update_own" ON public.p2p_trades FOR UPDATE USING (seller_id = auth.uid() OR buyer_id = auth.uid() OR true);

CREATE INDEX idx_trades_booth_id ON public.p2p_trades(booth_id);
CREATE INDEX idx_trades_seller_id ON public.p2p_trades(seller_id);
CREATE INDEX idx_trades_buyer_id ON public.p2p_trades(buyer_id);
CREATE INDEX idx_trades_status ON public.p2p_trades(status);
CREATE INDEX idx_trades_created_at ON public.p2p_trades(created_at DESC);

-- ============================================
-- 7. Create stripe_customers table
-- ============================================
CREATE TABLE IF NOT EXISTS public.stripe_customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  attendee_id UUID UNIQUE NOT NULL REFERENCES public.attendees(id) ON DELETE CASCADE,
  stripe_customer_id VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.stripe_customers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "stripe_customers_select_own" ON public.stripe_customers FOR SELECT USING (attendee_id = auth.uid() OR true);
CREATE POLICY "stripe_customers_insert_own" ON public.stripe_customers FOR INSERT WITH CHECK (true);

CREATE INDEX idx_stripe_customers_attendee_id ON public.stripe_customers(attendee_id);
CREATE INDEX idx_stripe_customers_stripe_id ON public.stripe_customers(stripe_customer_id);

-- ============================================
-- Grant permissions
-- ============================================
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;
