# Lead Management System - Travel Package Booking

A comprehensive lead management system designed for travel package booking businesses to efficiently track, filter, and manage customer leads throughout the entire sales lifecycle.

## Features

### Lead Management
- **Create Leads**: Add new leads with comprehensive information including name, email, mobile, and travel preferences
- **Edit Leads**: Update lead information and status anytime
- **Delete Leads**: Remove leads from the system with confirmation
- **Lead Details**: View all lead information including contact details, travel preferences, budget, and notes

### Lead Statuses
Track leads through the complete sales funnel with 8 predefined statuses:
1. **New Lead** - Newly created lead (Blue)
2. **Lead Qualified** - Lead has been qualified (Indigo)
3. **Quote Sent** - Quote has been sent to lead (Purple)
4. **Follow-up Scheduled** - Follow-up appointment scheduled (Amber)
5. **Package Booked** - Package has been booked (Emerald)
6. **Payment Pending** - Awaiting payment (Orange)
7. **Completed** - Transaction completed (Green)
8. **Lost** - Lead lost to competition (Red)

### Filtering & Search
- **Status Sidebar**: Filter leads by status with count of leads in each status
- **Search**: Search by name, email, or mobile number
- **Date Range**: Filter leads by creation date
- **Source Filter**: Filter by lead source (Website, Phone Call, Social Media, Referral, Email, Other)
- **Budget Range**: Filter leads by budget minimum and maximum
- **Destination Filter**: Search for leads by destination

### Follow-up & Booking Management
- **Follow-up Dates**: Set and track follow-up appointment dates
- **Booking Dates**: Track when packages should be booked
- **Reminders**: Enable/disable reminders for follow-ups and bookings
- **Status Tracking**: Track follow-up and booking status (Pending, Completed, Postponed, Cancelled)
- **Activity History**: Complete audit trail of all changes made to leads

### Lead Information
Each lead contains:
- **Basic Info**: Name, Email, Mobile
- **Travel Info**: Destination, Number of Travelers, Budget
- **Lead Info**: Status, Source, Notes
- **Dates**: Created date, Updated date, Follow-up date, Booking date

## Database Schema

### Leads Table
- `id` (UUID): Primary key
- `name` (VARCHAR): Customer name
- `email` (VARCHAR): Customer email with validation
- `mobile` (VARCHAR): Customer phone number
- `status` (VARCHAR): Current lead status (enum)
- `source` (VARCHAR): Lead source (Website, Phone, etc.)
- `budget` (DECIMAL): Package budget
- `destination` (VARCHAR): Travel destination
- `number_of_travelers` (INT): Number of people traveling
- `notes` (TEXT): Internal notes
- `created_at` (TIMESTAMP): Lead creation time
- `updated_at` (TIMESTAMP): Last update time

### Follow-ups Table
- `id` (UUID): Primary key
- `lead_id` (UUID): Foreign key to leads
- `follow_up_date` (DATE): Scheduled follow-up date
- `booking_date` (DATE): Scheduled booking date
- `reminder_enabled` (BOOLEAN): Whether reminders are enabled
- `follow_up_status` (VARCHAR): Pending/Completed/Postponed/Cancelled
- `booking_status` (VARCHAR): Pending/Confirmed/Cancelled
- `notes` (TEXT): Follow-up notes
- `created_at` (TIMESTAMP): Record creation time
- `updated_at` (TIMESTAMP): Last update time

### Activity History Table
- Tracks all changes made to leads
- Records activity type, field name, previous value, new value
- Complete audit trail for compliance and analysis

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Database**: Supabase PostgreSQL
- **UI Components**: Shadcn/UI, Radix UI
- **Styling**: Tailwind CSS
- **State Management**: SWR for data fetching and caching
- **Icons**: Lucide React
- **Forms**: React Hook Form

## Getting Started

### Prerequisites
- Node.js 18+
- Supabase account and database

### Installation
1. Clone the repository
2. Install dependencies: `pnpm install`
3. Set up Supabase credentials in `.env.local`
4. Run database migrations: `scripts/001_create_leads_schema.sql`
5. (Optional) Load sample data: `scripts/002_insert_sample_data.sql`
6. Start dev server: `pnpm dev`

### Environment Variables
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## API Routes

### GET /api/leads
Fetch leads with optional filters
- **Query Parameters**:
  - `status`: Filter by lead status
  - `search`: Search by name/email/mobile
  - `source`: Filter by source
  - `destination`: Filter by destination
  - `budgetMin`: Minimum budget
  - `budgetMax`: Maximum budget
  - `dateFrom`: Start date filter
  - `dateTo`: End date filter

### POST /api/leads
Create a new lead
- **Body**: Lead object with required fields (name, email, mobile, status)

### GET /api/leads/[id]
Fetch a specific lead by ID

### PUT /api/leads/[id]
Update an existing lead
- **Body**: Partial lead object with fields to update

### DELETE /api/leads/[id]
Delete a lead by ID

## Components

### LeadCard
Displays lead information in a card format with:
- Lead name and status badge
- Contact information (email, mobile)
- Travel details (destination, travelers, budget)
- Follow-up and booking dates
- Internal notes
- Edit and delete actions

### LeadForm
Modal form for creating/editing leads with:
- Required fields validation
- Status and source dropdown selectors
- Budget and traveler input fields
- Follow-up and booking date pickers
- Notes textarea

### StatusSidebar
Left sidebar showing:
- All statuses with lead counts
- Color-coded status buttons
- Total lead count
- Single-click status filtering

### FilterBar
Top filter bar with:
- Search input
- Date range filters
- Source selector
- Destination input
- Budget range inputs
- Reset filters button

## Sample Data

The system comes with 10 sample leads demonstrating:
- Various lead statuses
- Different sources and destinations
- Budget variations
- Follow-up and booking date combinations
- Complete lead lifecycle examples

## Usage Examples

### Creating a Lead
1. Click "Add New Lead" button
2. Fill in required fields (Name, Email, Mobile, Status)
3. Add optional information (Source, Budget, Destination, Number of Travelers)
4. Set follow-up and booking dates if needed
5. Add internal notes
6. Click "Add Lead" to save

### Filtering Leads
1. Use Status sidebar to filter by status
2. Use top filter bar for:
   - Text search (name, email, mobile)
   - Date range filtering
   - Source selection
   - Destination search
   - Budget range filtering

### Managing Follow-ups
1. Click edit on a lead
2. Set Follow-up Date and/or Booking Date
3. System automatically creates/updates follow-up record
4. Reminders can be enabled/disabled per follow-up

## Color Coding

| Status | Color | Use Case |
|--------|-------|----------|
| New Lead | Blue | Just created |
| Lead Qualified | Indigo | Meets criteria |
| Quote Sent | Purple | Quote provided |
| Follow-up Scheduled | Amber | Action required |
| Package Booked | Emerald | Confirmed booking |
| Payment Pending | Orange | Waiting for payment |
| Completed | Green | Successful sale |
| Lost | Red | Lost opportunity |

## Performance Optimizations

- **SWR**: Client-side caching and revalidation
- **Database Indexes**: On status, source, dates, budget for fast queries
- **Pagination**: Cards load in responsive grid
- **Query Optimization**: Fetch only necessary fields with joins

## Security

- **Row Level Security (RLS)**: Database-level access control
- **Email Validation**: Pattern validation on email field
- **Input Sanitization**: All user inputs are parameterized
- **Type Safety**: Full TypeScript implementation
- **Authentication Ready**: Built with future auth integration in mind

## Future Enhancements

- [ ] Email notifications for follow-ups
- [ ] SMS reminders integration
- [ ] Bulk operations (edit multiple leads)
- [ ] Lead scoring algorithm
- [ ] Pipeline analytics and reporting
- [ ] Export to CSV/Excel
- [ ] Integration with payment gateways
- [ ] Calendar view for follow-ups
- [ ] Lead assignment to team members
- [ ] Custom fields support

## Troubleshooting

### No leads showing up
- Check Supabase connection in .env.local
- Verify database tables are created
- Check Row Level Security policies

### Form submission fails
- Ensure all required fields are filled
- Check browser console for error messages
- Verify Supabase credentials

### Filters not working
- Clear all filters and try one at a time
- Check that filter values are in correct format
- Try refreshing the page

## Support

For issues or questions, refer to the Supabase and Next.js documentation or create an issue in the project repository.
