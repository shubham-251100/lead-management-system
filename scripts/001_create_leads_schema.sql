-- Create leads table
CREATE TABLE IF NOT EXISTS leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  mobile VARCHAR(20) NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'New Lead' CHECK (status IN (
    'New Lead',
    'Lead Qualified',
    'Quote Sent',
    'Follow-up Scheduled',
    'Package Booked',
    'Payment Pending',
    'Completed',
    'Lost'
  )),
  source VARCHAR(100),
  budget DECIMAL(12, 2),
  destination VARCHAR(255),
  number_of_travelers INT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  created_by UUID,
  CONSTRAINT email_valid CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$')
);

-- Create follow_ups table to track follow-up and booking dates
CREATE TABLE IF NOT EXISTS follow_ups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  follow_up_date DATE,
  booking_date DATE,
  reminder_enabled BOOLEAN DEFAULT true,
  follow_up_status VARCHAR(50) DEFAULT 'Pending' CHECK (follow_up_status IN (
    'Pending',
    'Completed',
    'Postponed',
    'Cancelled'
  )),
  booking_status VARCHAR(50) DEFAULT 'Pending' CHECK (booking_status IN (
    'Pending',
    'Confirmed',
    'Cancelled'
  )),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create activity history table for tracking changes
CREATE TABLE IF NOT EXISTS activity_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  activity_type VARCHAR(50) NOT NULL CHECK (activity_type IN (
    'Created',
    'Updated',
    'Status Changed',
    'Follow-up Set',
    'Booking Date Set',
    'Note Added',
    'Reminder Sent'
  )),
  previous_value TEXT,
  new_value TEXT,
  field_name VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  created_by UUID
);

-- Create indexes for better query performance
CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_source ON leads(source);
CREATE INDEX idx_leads_created_at ON leads(created_at);
CREATE INDEX idx_leads_budget ON leads(budget);
CREATE INDEX idx_leads_destination ON leads(destination);
CREATE INDEX idx_follow_ups_lead_id ON follow_ups(lead_id);
CREATE INDEX idx_follow_ups_follow_up_date ON follow_ups(follow_up_date);
CREATE INDEX idx_follow_ups_booking_date ON follow_ups(booking_date);
CREATE INDEX idx_activity_history_lead_id ON activity_history(lead_id);
CREATE INDEX idx_activity_history_created_at ON activity_history(created_at);

-- Create function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for leads table
CREATE TRIGGER update_leads_updated_at BEFORE UPDATE ON leads
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create trigger for follow_ups table
CREATE TRIGGER update_follow_ups_updated_at BEFORE UPDATE ON follow_ups
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable RLS (Row Level Security)
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE follow_ups ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_history ENABLE ROW LEVEL SECURITY;

-- Create RLS policies (for authenticated users)
CREATE POLICY "Enable read access for authenticated users" ON leads
  FOR SELECT
  USING (auth.role() = 'authenticated_user');

CREATE POLICY "Enable insert for authenticated users" ON leads
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated_user');

CREATE POLICY "Enable update for authenticated users" ON leads
  FOR UPDATE
  USING (auth.role() = 'authenticated_user');

CREATE POLICY "Enable delete for authenticated users" ON leads
  FOR DELETE
  USING (auth.role() = 'authenticated_user');

CREATE POLICY "Enable read access for authenticated users" ON follow_ups
  FOR SELECT
  USING (auth.role() = 'authenticated_user');

CREATE POLICY "Enable insert for authenticated users" ON follow_ups
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated_user');

CREATE POLICY "Enable update for authenticated users" ON follow_ups
  FOR UPDATE
  USING (auth.role() = 'authenticated_user');

CREATE POLICY "Enable delete for authenticated users" ON follow_ups
  FOR DELETE
  USING (auth.role() = 'authenticated_user');

CREATE POLICY "Enable read access for authenticated users" ON activity_history
  FOR SELECT
  USING (auth.role() = 'authenticated_user');

CREATE POLICY "Enable insert for authenticated users" ON activity_history
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated_user');
