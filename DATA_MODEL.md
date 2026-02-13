# Lead Management System - Data Model Reference

## Complete Data Model

### Overview
The system uses three main tables to manage leads, their follow-ups, and maintain an activity audit trail.

---

## 🗂️ Table: `leads`

**Purpose**: Core lead information storage

**Fields:**

| Field | Type | Required | Constraints | Description |
|-------|------|----------|-------------|-------------|
| `id` | UUID | ✅ | PK, DEFAULT gen_random_uuid() | Unique identifier |
| `name` | VARCHAR(255) | ✅ | NOT NULL | Customer name |
| `email` | VARCHAR(255) | ✅ | NOT NULL, UNIQUE, EMAIL_VALID | Customer email with validation |
| `mobile` | VARCHAR(20) | ✅ | NOT NULL | Phone number |
| `status` | VARCHAR(50) | ✅ | NOT NULL, ENUM, DEFAULT 'New Lead' | Lead status |
| `source` | VARCHAR(100) | ❌ | | Lead source |
| `budget` | DECIMAL(12,2) | ❌ | | Package budget |
| `destination` | VARCHAR(255) | ❌ | | Travel destination |
| `number_of_travelers` | INT | ❌ | | Number of people |
| `notes` | TEXT | ❌ | | Internal notes |
| `created_at` | TIMESTAMP TZ | ✅ | DEFAULT CURRENT_TIMESTAMP | Creation timestamp |
| `updated_at` | TIMESTAMP TZ | ✅ | DEFAULT CURRENT_TIMESTAMP | Last update timestamp |
| `created_by` | UUID | ❌ | | User who created (future) |

**Status Enum Values:**
```
'New Lead'
'Lead Qualified'
'Quote Sent'
'Follow-up Scheduled'
'Package Booked'
'Payment Pending'
'Completed'
'Lost'
```

**Indexes:**
```sql
CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_source ON leads(source);
CREATE INDEX idx_leads_created_at ON leads(created_at);
CREATE INDEX idx_leads_budget ON leads(budget);
CREATE INDEX idx_leads_destination ON leads(destination);
```

**Example Record:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "John Smith",
  "email": "john.smith@email.com",
  "mobile": "+1 (555) 123-4567",
  "status": "Lead Qualified",
  "source": "Website",
  "budget": 5000.00,
  "destination": "Maldives",
  "number_of_travelers": 2,
  "notes": "Interested in luxury resort packages",
  "created_at": "2024-02-13T10:30:00Z",
  "updated_at": "2024-02-13T14:45:00Z",
  "created_by": null
}
```

---

## 📅 Table: `follow_ups`

**Purpose**: Track follow-up appointments and booking dates for each lead

**Fields:**

| Field | Type | Required | Constraints | Description |
|-------|------|----------|-------------|-------------|
| `id` | UUID | ✅ | PK, DEFAULT gen_random_uuid() | Unique identifier |
| `lead_id` | UUID | ✅ | FK → leads(id), ON DELETE CASCADE | Reference to lead |
| `follow_up_date` | DATE | ❌ | | Next follow-up date |
| `booking_date` | DATE | ❌ | | Package booking date |
| `reminder_enabled` | BOOLEAN | ✅ | DEFAULT true | Reminder active flag |
| `follow_up_status` | VARCHAR(50) | ✅ | DEFAULT 'Pending', ENUM | Follow-up status |
| `booking_status` | VARCHAR(50) | ✅ | DEFAULT 'Pending', ENUM | Booking status |
| `notes` | TEXT | ❌ | | Follow-up notes |
| `created_at` | TIMESTAMP TZ | ✅ | DEFAULT CURRENT_TIMESTAMP | Record creation time |
| `updated_at` | TIMESTAMP TZ | ✅ | DEFAULT CURRENT_TIMESTAMP | Last update time |

**Follow-up Status Enum:**
```
'Pending'
'Completed'
'Postponed'
'Cancelled'
```

**Booking Status Enum:**
```
'Pending'
'Confirmed'
'Cancelled'
```

**Indexes:**
```sql
CREATE INDEX idx_follow_ups_lead_id ON follow_ups(lead_id);
CREATE INDEX idx_follow_ups_follow_up_date ON follow_ups(follow_up_date);
CREATE INDEX idx_follow_ups_booking_date ON follow_ups(booking_date);
```

**Example Record:**
```json
{
  "id": "660e8400-e29b-41d4-a716-446655440001",
  "lead_id": "550e8400-e29b-41d4-a716-446655440000",
  "follow_up_date": "2024-03-16",
  "booking_date": "2024-04-15",
  "reminder_enabled": true,
  "follow_up_status": "Pending",
  "booking_status": "Pending",
  "notes": "Customer interested in package discount",
  "created_at": "2024-02-13T10:30:00Z",
  "updated_at": "2024-02-13T14:45:00Z"
}
```

---

## 📜 Table: `activity_history`

**Purpose**: Complete audit trail of all changes to leads

**Fields:**

| Field | Type | Required | Constraints | Description |
|-------|------|----------|-------------|-------------|
| `id` | UUID | ✅ | PK, DEFAULT gen_random_uuid() | Unique identifier |
| `lead_id` | UUID | ✅ | FK → leads(id), ON DELETE CASCADE | Reference to lead |
| `activity_type` | VARCHAR(50) | ✅ | ENUM | Type of activity |
| `previous_value` | TEXT | ❌ | | Previous field value |
| `new_value` | TEXT | ❌ | | New field value |
| `field_name` | VARCHAR(100) | ❌ | | Changed field name |
| `created_at` | TIMESTAMP TZ | ✅ | DEFAULT CURRENT_TIMESTAMP | Activity timestamp |
| `created_by` | UUID | ❌ | | User who made change (future) |

**Activity Type Enum:**
```
'Created'           // Lead created
'Updated'           // Lead field updated
'Status Changed'    // Status field changed
'Follow-up Set'     // Follow-up date set
'Booking Date Set'  // Booking date set
'Note Added'        // Notes added
'Reminder Sent'     // Reminder notification sent
```

**Indexes:**
```sql
CREATE INDEX idx_activity_history_lead_id ON activity_history(lead_id);
CREATE INDEX idx_activity_history_created_at ON activity_history(created_at);
```

**Example Record:**
```json
{
  "id": "770e8400-e29b-41d4-a716-446655440002",
  "lead_id": "550e8400-e29b-41d4-a716-446655440000",
  "activity_type": "Status Changed",
  "previous_value": "New Lead",
  "new_value": "Lead Qualified",
  "field_name": "status",
  "created_at": "2024-02-13T14:45:00Z",
  "created_by": null
}
```

---

## 🔗 Relationships

```
leads (1) ────────── (Many) follow_ups
  │                        │
  │                        └─ Tracks follow-up and booking dates
  │
  └─ (1) ────────── (Many) activity_history
         │
         └─ Maintains complete audit trail
```

### Cascade Behavior
- When a lead is deleted, all associated follow-ups and activity history records are automatically deleted (ON DELETE CASCADE)

---

## 🔐 Row Level Security (RLS)

All three tables have RLS enabled with policies for authenticated users:

```sql
-- For all tables:
-- SELECT: Authenticated users can read
-- INSERT: Authenticated users can insert
-- UPDATE: Authenticated users can update
-- DELETE: Authenticated users can delete
```

---

## ⚡ Performance Considerations

### Indexes
Total of 11 indexes for optimal query performance:
- **leads**: 5 indexes (status, source, created_at, budget, destination)
- **follow_ups**: 3 indexes (lead_id, follow_up_date, booking_date)
- **activity_history**: 2 indexes (lead_id, created_at)

### Query Examples

**Get all leads with status counts:**
```sql
SELECT status, COUNT(*) as count
FROM leads
GROUP BY status;
```

**Get leads with upcoming follow-ups:**
```sql
SELECT l.*, fu.follow_up_date
FROM leads l
JOIN follow_ups fu ON l.id = fu.lead_id
WHERE fu.follow_up_date >= CURRENT_DATE
ORDER BY fu.follow_up_date ASC;
```

**Get activity history for a lead:**
```sql
SELECT * FROM activity_history
WHERE lead_id = 'some-uuid'
ORDER BY created_at DESC;
```

**Find leads by budget range:**
```sql
SELECT * FROM leads
WHERE budget BETWEEN 5000 AND 15000
ORDER BY budget DESC;
```

---

## 🎯 Common Data Operations

### Create a Lead
```typescript
const { data, error } = await supabase
  .from('leads')
  .insert([{
    name: 'John Doe',
    email: 'john@example.com',
    mobile: '+1-555-0123',
    status: 'New Lead',
    source: 'Website',
    budget: 5000,
    destination: 'Bali',
    number_of_travelers: 2,
    notes: 'Interested in beach packages'
  }])
  .select()
  .single();
```

### Create Follow-up
```typescript
const { data, error } = await supabase
  .from('follow_ups')
  .insert([{
    lead_id: 'lead-uuid',
    follow_up_date: '2024-03-20',
    booking_date: '2024-04-15',
    reminder_enabled: true,
    follow_up_status: 'Pending',
    booking_status: 'Pending'
  }])
  .select()
  .single();
```

### Update Lead Status
```typescript
const { data, error } = await supabase
  .from('leads')
  .update({ status: 'Lead Qualified' })
  .eq('id', 'lead-uuid')
  .select()
  .single();
```

### Get Lead with Follow-ups
```typescript
const { data, error } = await supabase
  .from('leads')
  .select('*, follow_ups(*)')
  .eq('id', 'lead-uuid')
  .single();
```

### Log Activity
```typescript
const { data, error } = await supabase
  .from('activity_history')
  .insert([{
    lead_id: 'lead-uuid',
    activity_type: 'Status Changed',
    previous_value: 'New Lead',
    new_value: 'Lead Qualified',
    field_name: 'status'
  }])
  .select()
  .single();
```

---

## 📊 Data Statistics

### Sample Dataset (Included)
- **Leads**: 10 records
- **Follow-ups**: 10 records (one per lead)
- **Activity**: Generated for each creation/update

### Typical Growth
- Small business: 100-500 leads/month
- Medium business: 1,000-5,000 leads/month
- Large business: 10,000+ leads/month

All indexes are designed to maintain performance at these scales.

---

## ✅ Data Validation

### Lead Email
- Pattern: `^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$`
- Enforced at database level

### Lead Status
- Must be one of the 8 valid enum values
- Enforced at database level with CHECK constraint

### Follow-up Dates
- Both follow_up_date and booking_date are optional
- If set, must be valid DATE format
- No business logic enforces booking_date > follow_up_date (by design)

---

## 🔄 Triggers

### Automatic Timestamp Update
Two triggers automatically update `updated_at` timestamp whenever a row is modified:
```sql
UPDATE_LEADS_UPDATED_AT
UPDATE_FOLLOW_UPS_UPDATED_AT
```

---

## 🚀 Future Enhancements

Suggested fields for future versions:
- `priority` (enum: Low, Medium, High, Urgent)
- `assigned_to` (UUID ref to team members)
- `tags` (array of strings for custom categorization)
- `last_contacted_at` (timestamp)
- `conversion_rate` (percent, calculated field)
- `revenue` (decimal, actual deal value)
- `custom_fields` (JSONB for extensibility)

---

## 📞 API Type Definitions

```typescript
interface Lead {
  id: string;
  name: string;
  email: string;
  mobile: string;
  status: 'New Lead' | 'Lead Qualified' | 'Quote Sent' | 
          'Follow-up Scheduled' | 'Package Booked' | 
          'Payment Pending' | 'Completed' | 'Lost';
  source?: string;
  budget?: number;
  destination?: string;
  number_of_travelers?: number;
  notes?: string;
  created_at: string;
  updated_at: string;
}

interface FollowUp {
  id: string;
  lead_id: string;
  follow_up_date?: string;
  booking_date?: string;
  reminder_enabled: boolean;
  follow_up_status: 'Pending' | 'Completed' | 'Postponed' | 'Cancelled';
  booking_status: 'Pending' | 'Confirmed' | 'Cancelled';
  notes?: string;
  created_at: string;
  updated_at: string;
}

interface ActivityHistory {
  id: string;
  lead_id: string;
  activity_type: string;
  previous_value?: string;
  new_value?: string;
  field_name?: string;
  created_at: string;
}
```

---

This data model supports the complete lead lifecycle while maintaining data integrity, performance, and audit compliance.
