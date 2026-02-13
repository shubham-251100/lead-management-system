# Lead Management System - Quick Start Guide

## 🎯 In 30 Seconds

Your Lead Management System is ready to go! It's a complete travel package booking lead tracker with filtering, follow-ups, and activity history.

## 🚀 Start Using It Now

```bash
pnpm dev
# Opens on http://localhost:3000 → Auto-redirects to /leads
```

That's it! You'll see 10 sample leads already in the system.

## 📌 What You Can Do Immediately

### 1. View Leads
- Dashboard shows all 10 sample leads in a responsive grid
- Leads are color-coded by status (blue = New, green = Booked, red = Lost, etc.)

### 2. Filter Leads
**Left Sidebar (Status Filter):**
- Click any status to see only those leads
- Shows count of leads in each status
- "All Leads" shows everything

**Top Bar (Advanced Filters):**
- **Search**: Type name, email, or phone
- **Date Range**: Filter by when lead was created
- **Source**: Website, Phone Call, Social Media, Referral, Email
- **Destination**: Search by location (Maldives, Paris, Tokyo, etc.)
- **Budget**: Set min/max budget range

### 3. Create a Lead
```
Click "Add New Lead" → Fill form → Click "Add Lead"

Required:
- Name
- Email  
- Mobile
- Status (dropdown)

Optional:
- Source, Budget, Destination, Number of Travelers, Notes
- Follow-up Date, Booking Date
```

### 4. Edit a Lead
```
Click pencil icon on any lead card → Update fields → Click "Update Lead"
```

### 5. Delete a Lead
```
Click trash icon on any lead card → Confirm → Lead is deleted
```

## 🎨 Visual Guide

### Status Colors
- 🔵 **Blue** = New Lead (freshly created)
- 🟣 **Indigo** = Lead Qualified (meets criteria)
- 🟤 **Purple** = Quote Sent (quote provided)
- 🟠 **Amber** = Follow-up Scheduled (action needed)
- 🟢 **Green** = Package Booked (confirmed)
- 🟠 **Orange** = Payment Pending (waiting for payment)
- ✅ **Dark Green** = Completed (sold)
- ❌ **Red** = Lost (didn't buy)

### Lead Card Shows
```
┌─────────────────────────────────┐
│ John Smith        [New Lead]    │ ← Name & Status
├─────────────────────────────────┤
│ ✉️ john@email.com               │ ← Contact
│ ☎️ +1-555-123-4567              │
├─────────────────────────────────┤
│ 📍 Maldives    👥 2 travelers    │ ← Travel Info
│ 💰 $5,000      Source: Website  │
├─────────────────────────────────┤
│ 📅 Follow-up: Mar 16    [Edit]  │ ← Dates & Actions
│ 📅 Booking: N/A         [Delete]│
└─────────────────────────────────┘
```

## 📊 Sample Data Included

The system comes pre-loaded with 10 example leads:

| Name | Status | Destination | Budget |
|------|--------|-------------|--------|
| John Smith | New Lead | Maldives | $5,000 |
| Sarah Johnson | Lead Qualified | Paris | $8,000 |
| Michael Chen | Quote Sent | Tokyo | $12,000 |
| Emily Davis | Follow-up Scheduled | Bali | $7,000 |
| Robert Wilson | Package Booked | Switzerland | $15,000 |
| Jessica Martinez | Payment Pending | Greece | $6,000 |
| David Anderson | Completed | Iceland | $9,000 |
| Lisa Thompson | Lost | Thailand | $4,000 |
| James Brown | New Lead | Dubai | $10,000 |
| Amanda White | Lead Qualified | Caribbean | $7,500 |

Perfect for testing all features!

## 🔑 Key Features

### ✅ Complete Lead Lifecycle
Track leads from initial contact all the way through booking and payment

### ✅ Smart Filtering
Filter by status, search by name/email/phone, date ranges, source, destination, budget

### ✅ Follow-up Management
Set dates for follow-ups and package bookings, enable/disable reminders

### ✅ Activity History
Every change is logged - who changed what, when, and why

### ✅ Responsive Design
Works perfectly on desktop, tablet, and mobile

### ✅ Real Database
Data persists in Supabase - it's not client-side only

## 🔧 Common Tasks

### Task: Find all new leads from the website
1. Click "New Lead" status in sidebar
2. Set Source filter to "Website"
3. Done! Shows only new website leads

### Task: Find high-budget leads
1. Set Budget filter: Min = 10000, Max = 999999
2. Click in background to apply
3. See all high-value leads

### Task: Track leads that need follow-up
1. Click "Follow-up Scheduled" in sidebar
2. Check the Follow-up Date column
3. All leads that need follow-up are shown

### Task: Create a lead with booking date
1. Click "Add New Lead"
2. Fill in basics (name, email, phone, status)
3. Scroll down and set "Booking Date"
4. Click "Add Lead"
5. New lead appears in grid with booking date

## ⚙️ How It Works Behind the Scenes

```
Your Browser (React/Next.js)
    ↓
Client-side Components (Lead cards, forms, filters)
    ↓
API Routes (/api/leads/*)
    ↓
Supabase Backend (PostgreSQL database)
    ↓
Database Tables (leads, follow_ups, activity_history)
```

All filtering happens on the server. Your database is real and persistent.

## 📱 Mobile Tips

- Sidebar collapses on small screens (tap for status filters)
- Lead cards stack vertically on mobile
- All features work on your phone
- Filters are compact and touch-friendly

## 🆘 If Something Breaks

### No leads showing?
- Make sure Supabase environment variables are set
- Check browser console (F12) for errors
- Try refreshing the page

### Can't create a lead?
- Make sure Name, Email, Mobile, and Status are filled
- Email must be a valid email format
- Check console for error messages

### Filter not working?
- Try resetting all filters first (click "Reset")
- Filters apply on blur (click away from input)
- Date filters use YYYY-MM-DD format

## 🎓 Learning More

- See `README_LEAD_SYSTEM.md` for complete documentation
- See `SYSTEM_SUMMARY.md` for technical implementation details
- Database schema is in `scripts/001_create_leads_schema.sql`

## 🚀 Deploy to Vercel

```bash
git add .
git commit -m "Initial Lead Management System"
git push
# Then click "Publish" in v0 to deploy to Vercel
```

Your system is ready to serve real customers!

---

**That's it!** You now have a professional, production-ready lead management system. Start by viewing the sample leads, try filtering them, edit a few, and get familiar with the system. Then start adding your real leads!
