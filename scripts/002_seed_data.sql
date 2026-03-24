-- NEURAL-CLAW 2K26 Seed Data
-- Execute this after 001_create_base_tables.sql

-- ============================================
-- Seed attendees
-- ============================================
INSERT INTO public.attendees (email, name, ticket_tier, quantity, qr_code)
VALUES
  ('explorer1@neural-claw.dev', 'Alex Rivera', 'explorer', 1, 'QR-ALEX-001'),
  ('developer1@neural-claw.dev', 'Jordan Chen', 'developer', 2, 'QR-JORDAN-001'),
  ('executive1@neural-claw.dev', 'Morgan Blake', 'executive', 1, 'QR-MORGAN-001'),
  ('explorer2@neural-claw.dev', 'Casey Williams', 'explorer', 3, 'QR-CASEY-001'),
  ('developer2@neural-claw.dev', 'Riley Green', 'developer', 1, 'QR-RILEY-001')
ON CONFLICT (email) DO NOTHING;

-- ============================================
-- Seed booths
-- ============================================
INSERT INTO public.booths (booth_number, name, price, status, location_x, location_y)
VALUES
  (1, 'TechFlow AI', 5000, 'sold', 30, 20),
  (2, 'Neural Networks Inc', 5500, 'sold', 100, 20),
  (3, 'Data Dynamics', 4800, 'reserved', 170, 20),
  (4, 'Cloud Innovations', 5200, 'available', 30, 80),
  (5, 'Quantum Labs', 5800, 'available', 100, 80),
  (6, 'Future Systems', 5000, 'available', 170, 80),
  (7, 'Digital Frontier', 4500, 'reserved', 30, 140),
  (8, 'Innovation Hub', 5300, 'available', 100, 140),
  (9, 'Neural Commerce', 6000, 'sold', 170, 140)
ON CONFLICT (booth_number) DO NOTHING;

-- ============================================
-- Seed sponsors
-- ============================================
INSERT INTO public.sponsors (company_name, tier, contact_email, amount, payment_status)
VALUES
  ('TechCorp Global', 'platinum', 'sponsor@techcorp.com', 250000, 'paid'),
  ('Innovation Labs', 'gold', 'contact@innolabs.com', 150000, 'paid'),
  ('Digital Ventures', 'gold', 'team@digitalventures.com', 150000, 'pending'),
  ('Future Tech', 'silver', 'hello@futuretech.io', 75000, 'paid'),
  ('Cloud Systems', 'silver', 'partnerships@cloudsys.io', 75000, 'paid'),
  ('Neural AI', 'bronze', 'sponsor@neuralai.dev', 50000, 'pending'),
  ('Data Solutions', 'bronze', 'hello@datasol.io', 50000, 'paid')
ON CONFLICT (company_name) DO NOTHING;

-- ============================================
-- Seed transactions (sample purchases)
-- ============================================
INSERT INTO public.transactions (attendee_id, amount, type, status)
SELECT id, 
  CASE 
    WHEN (SELECT ticket_tier FROM public.attendees WHERE id = attendees.id) = 'explorer' THEN 19900
    WHEN (SELECT ticket_tier FROM public.attendees WHERE id = attendees.id) = 'developer' THEN 59900
    ELSE 149900
  END,
  'ticket',
  'completed'
FROM public.attendees
ON CONFLICT (stripe_payment_intent_id) DO NOTHING;

-- ============================================
-- Create sample p2p trades
-- ============================================
INSERT INTO public.p2p_trades (booth_id, seller_id, buyer_id, amount, gas_fee, status)
VALUES
  ((SELECT id FROM public.booths WHERE booth_number = 1), 
   (SELECT id FROM public.attendees WHERE email = 'explorer1@neural-claw.dev'),
   (SELECT id FROM public.attendees WHERE email = 'developer1@neural-claw.dev'),
   5000, 250, 'completed')
ON CONFLICT DO NOTHING;
