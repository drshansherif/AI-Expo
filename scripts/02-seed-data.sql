-- Seed initial data for NEURAL-CLAW 2K26

-- Insert booth data (9 booths in 3x3 grid)
INSERT INTO booths (booth_number, name, description, price, size, position_x, position_y, status)
VALUES 
  (1, 'Quantum Research Labs', 'Next-generation quantum computing solutions', 5000, 'large', 10, 10, 'available'),
  (2, 'NeuralSync AI', 'Advanced AI training platforms', 4500, 'large', 50, 10, 'available'),
  (3, 'CloudVault Systems', 'Secure cloud infrastructure', 4000, 'large', 90, 10, 'available'),
  (4, 'DataFlow Analytics', 'Real-time analytics engine', 3500, 'medium', 10, 50, 'available'),
  (5, 'CyberShield Pro', 'Enterprise security solutions', 3800, 'medium', 50, 50, 'available'),
  (6, 'EdgeCompute Networks', 'Edge computing infrastructure', 3200, 'medium', 90, 50, 'available'),
  (7, 'DevTools Innovation', 'Developer tooling platform', 2800, 'small', 10, 90, 'available'),
  (8, 'StartupAccel Ventures', 'Venture funding network', 2500, 'small', 50, 90, 'available'),
  (9, 'TechCommunity Hub', 'Open source and community', 2000, 'small', 90, 90, 'available')
ON CONFLICT (booth_number) DO NOTHING;

-- Insert sponsor data
INSERT INTO sponsors (company_name, contact_email, contact_name, tier, amount, status)
VALUES 
  ('TechCorp Global', 'sponsor@techcorp.com', 'Sarah Johnson', 'gold', 50000, 'pending'),
  ('CloudFuture Inc', 'marketing@cloudfuture.com', 'Mike Chen', 'gold', 50000, 'pending'),
  ('DataDrive Systems', 'events@datadrive.com', 'Emily Rodriguez', 'silver', 30000, 'pending'),
  ('SecureNet Solutions', 'partnerships@securenet.com', 'James Wilson', 'silver', 30000, 'pending'),
  ('InnovateLabs', 'hello@innovatelabs.com', 'Priya Patel', 'bronze', 10000, 'pending'),
  ('StartupHub', 'contact@startuphub.io', 'David Kim', 'bronze', 10000, 'pending')
ON CONFLICT (company_name) DO NOTHING;

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_booths_status_price ON booths(status, price);
CREATE INDEX IF NOT EXISTS idx_sponsors_tier_status ON sponsors(tier, status);
CREATE INDEX IF NOT EXISTS idx_attendees_ticket_tier_status ON attendees(ticket_tier, status);
