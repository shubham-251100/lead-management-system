-- Insert sample leads for testing
INSERT INTO leads (name, email, mobile, status, source, budget, destination, number_of_travelers, notes) VALUES
('John Smith', 'john.smith@email.com', '+1 (555) 123-4567', 'New Lead', 'Website', 5000.00, 'Maldives', 2, 'Interested in luxury resort packages'),
('Sarah Johnson', 'sarah.j@email.com', '+1 (555) 234-5678', 'Lead Qualified', 'Phone Call', 8000.00, 'Paris', 2, 'Looking for romantic honeymoon package'),
('Michael Chen', 'mchen@email.com', '+1 (555) 345-6789', 'Quote Sent', 'Referral', 12000.00, 'Tokyo', 4, 'Family trip with kids'),
('Emily Davis', 'emily.davis@email.com', '+1 (555) 456-7890', 'Follow-up Scheduled', 'Social Media', 7000.00, 'Bali', 3, 'Adventure and beach combination package needed'),
('Robert Wilson', 'rwilson@email.com', '+1 (555) 567-8901', 'Package Booked', 'Email', 15000.00, 'Switzerland', 2, 'Mountain hiking and scenic tours'),
('Jessica Martinez', 'j.martinez@email.com', '+1 (555) 678-9012', 'Payment Pending', 'Website', 6000.00, 'Greece', 5, 'Group trip, waiting for final payment'),
('David Anderson', 'david.a@email.com', '+1 (555) 789-0123', 'Completed', 'Referral', 9000.00, 'Iceland', 2, 'Northern lights tour completed successfully'),
('Lisa Thompson', 'lisa.t@email.com', '+1 (555) 890-1234', 'Lost', 'Phone Call', 4000.00, 'Thailand', 3, 'Budget constraints mentioned, customer moved on'),
('James Brown', 'jbrown@email.com', '+1 (555) 901-2345', 'New Lead', 'Website', 10000.00, 'Dubai', 1, 'Solo luxury travel experience'),
('Amanda White', 'awhite@email.com', '+1 (555) 012-3456', 'Lead Qualified', 'Social Media', 7500.00, 'Caribbean', 4, 'All-inclusive resort package');

-- Insert follow-up dates for some leads
INSERT INTO follow_ups (lead_id, follow_up_date, booking_date, reminder_enabled, follow_up_status) 
SELECT id, CURRENT_DATE + INTERVAL '3 days', NULL, true, 'Pending' FROM leads WHERE name = 'John Smith';

INSERT INTO follow_ups (lead_id, follow_up_date, booking_date, reminder_enabled, follow_up_status) 
SELECT id, CURRENT_DATE + INTERVAL '5 days', CURRENT_DATE + INTERVAL '30 days', true, 'Pending' FROM leads WHERE name = 'Sarah Johnson';

INSERT INTO follow_ups (lead_id, follow_up_date, booking_date, reminder_enabled, follow_up_status) 
SELECT id, CURRENT_DATE + INTERVAL '2 days', CURRENT_DATE + INTERVAL '45 days', true, 'Pending' FROM leads WHERE name = 'Michael Chen';

INSERT INTO follow_ups (lead_id, follow_up_date, booking_date, reminder_enabled, follow_up_status) 
SELECT id, CURRENT_DATE + INTERVAL '1 day', NULL, true, 'Pending' FROM leads WHERE name = 'Emily Davis';

INSERT INTO follow_ups (lead_id, follow_up_date, booking_date, reminder_enabled, follow_up_status) 
SELECT id, CURRENT_DATE + INTERVAL '10 days', CURRENT_DATE + INTERVAL '20 days', true, 'Pending' FROM leads WHERE name = 'Robert Wilson';

INSERT INTO follow_ups (lead_id, follow_up_date, booking_date, reminder_enabled, follow_up_status) 
SELECT id, CURRENT_DATE + INTERVAL '7 days', CURRENT_DATE + INTERVAL '25 days', true, 'Pending' FROM leads WHERE name = 'Jessica Martinez';

INSERT INTO follow_ups (lead_id, follow_up_date, booking_date, reminder_enabled, follow_up_status) 
SELECT id, CURRENT_DATE - INTERVAL '5 days', CURRENT_DATE - INTERVAL '10 days', false, 'Completed' FROM leads WHERE name = 'David Anderson';

INSERT INTO follow_ups (lead_id, follow_up_date, booking_date, reminder_enabled, follow_up_status) 
SELECT id, CURRENT_DATE - INTERVAL '15 days', NULL, false, 'Cancelled' FROM leads WHERE name = 'Lisa Thompson';

INSERT INTO follow_ups (lead_id, follow_up_date, booking_date, reminder_enabled, follow_up_status) 
SELECT id, CURRENT_DATE + INTERVAL '4 days', NULL, true, 'Pending' FROM leads WHERE name = 'James Brown';

INSERT INTO follow_ups (lead_id, follow_up_date, booking_date, reminder_enabled, follow_up_status) 
SELECT id, CURRENT_DATE + INTERVAL '6 days', CURRENT_DATE + INTERVAL '35 days', true, 'Pending' FROM leads WHERE name = 'Amanda White';
