import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export const LEAD_STATUSES = [
  'New Lead',
  'Lead Qualified',
  'Quote Sent',
  'Follow-up Scheduled',
  'Package Booked',
  'Payment Pending',
  'Completed',
  'Lost',
] as const;

export const LEAD_SOURCES = [
  'Website',
  'Phone Call',
  'Social Media',
  'Referral',
  'Email',
  'Other',
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];
export type LeadSource = (typeof LEAD_SOURCES)[number];

export interface Lead {
  id: string;
  name: string;
  email: string;
  mobile: string;
  status: LeadStatus;
  source?: string;
  budget?: number;
  destination?: string;
  number_of_travelers?: number;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface FollowUp {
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

export interface LeadFilters {
  status?: LeadStatus;
  search?: string;
  source?: string;
  budgetMin?: number;
  budgetMax?: number;
  destination?: string;
  dateFrom?: string;
  dateTo?: string;
  sortBy?: 'created_at' | 'follow_up_date' | 'booking_date';
  sortOrder?: 'asc' | 'desc';
}

export async function getLeads(filters: LeadFilters = {}) {
  let query = supabase.from('leads').select('*');

  if (filters.status) {
    query = query.eq('status', filters.status);
  }

  if (filters.source) {
    query = query.eq('source', filters.source);
  }

  if (filters.destination) {
    query = query.ilike('destination', `%${filters.destination}%`);
  }

  if (filters.budgetMin !== undefined) {
    query = query.gte('budget', filters.budgetMin);
  }

  if (filters.budgetMax !== undefined) {
    query = query.lte('budget', filters.budgetMax);
  }

  if (filters.search) {
    query = query.or(
      `name.ilike.%${filters.search}%,email.ilike.%${filters.search}%,mobile.ilike.%${filters.search}%`
    );
  }

  if (filters.dateFrom) {
    query = query.gte('created_at', filters.dateFrom);
  }

  if (filters.dateTo) {
    query = query.lte('created_at', filters.dateTo);
  }

  const sortColumn = filters.sortBy || 'created_at';
  const sortOrder = filters.sortOrder || 'desc';
  query = query.order(sortColumn, { ascending: sortOrder === 'asc' });

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching leads:', error);
    throw new Error(error.message);
  }

  return data as Lead[];
}

export async function getLeadById(id: string) {
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching lead:', error);
    throw new Error(error.message);
  }

  return data as Lead;
}

export async function createLead(lead: Omit<Lead, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('leads')
    .insert([
      {
        ...lead,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ])
    .select()
    .single();

  if (error) {
    console.error('Error creating lead:', error);
    throw new Error(error.message);
  }

  return data as Lead;
}

export async function updateLead(id: string, updates: Partial<Omit<Lead, 'id' | 'created_at'>>) {
  const { data, error } = await supabase
    .from('leads')
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating lead:', error);
    throw new Error(error.message);
  }

  return data as Lead;
}

export async function deleteLead(id: string) {
  const { error } = await supabase.from('leads').delete().eq('id', id);

  if (error) {
    console.error('Error deleting lead:', error);
    throw new Error(error.message);
  }
}

export async function getFollowUps(leadId: string) {
  const { data, error } = await supabase
    .from('follow_ups')
    .select('*')
    .eq('lead_id', leadId)
    .order('follow_up_date', { ascending: true });

  if (error) {
    console.error('Error fetching follow-ups:', error);
    throw new Error(error.message);
  }

  return data;
}

export async function getActivityHistory(leadId: string) {
  const { data, error } = await supabase
    .from('activity_history')
    .select('*')
    .eq('lead_id', leadId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching activity history:', error);
    throw new Error(error.message);
  }

  return data;
}
