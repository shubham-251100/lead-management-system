'use client';

import { useEffect, useState, useCallback } from 'react';
import { Lead, LeadStatus, LEAD_STATUSES } from '@/lib/lead-service';
import { StatusSidebar } from '@/components/status-sidebar';
import { FilterBar } from '@/components/filter-bar';
import { LeadCard } from '@/components/lead-card';
import { LeadForm } from '@/components/lead-form';
import { Button } from '@/components/ui/button';
import { Plus, AlertCircle } from 'lucide-react';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function LeadsPage() {
  const [selectedStatus, setSelectedStatus] = useState<LeadStatus | null>(null);
  const [filters, setFilters] = useState<any>({});
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | undefined>();
  const [isLoading, setIsLoading] = useState(false);

  // Build query string
  const queryParams = new URLSearchParams();
  if (selectedStatus) queryParams.append('status', selectedStatus);
  if (filters.search) queryParams.append('search', filters.search);
  if (filters.source) queryParams.append('source', filters.source);
  if (filters.destination) queryParams.append('destination', filters.destination);
  if (filters.budgetMin) queryParams.append('budgetMin', filters.budgetMin);
  if (filters.budgetMax) queryParams.append('budgetMax', filters.budgetMax);
  if (filters.dateFrom) queryParams.append('dateFrom', filters.dateFrom);
  if (filters.dateTo) queryParams.append('dateTo', filters.dateTo);

  const { data: leads = [], mutate } = useSWR(
    `/api/leads?${queryParams.toString()}`,
    fetcher,
    { revalidateOnFocus: false }
  );

  // Get all leads for status counts
  const { data: allLeads = [] } = useSWR('/api/leads', fetcher, { revalidateOnFocus: false });

  const statusCounts = LEAD_STATUSES.reduce(
    (acc, status) => {
      acc[status] = allLeads.filter((lead: Lead) => lead.status === status).length;
      return acc;
    },
    {} as Record<LeadStatus, number>
  );

  const handleAddLead = () => {
    setSelectedLead(undefined);
    setIsFormOpen(true);
  };

  const handleEditLead = (lead: Lead) => {
    setSelectedLead(lead);
    setIsFormOpen(true);
  };

  const handleDeleteLead = async (id: string) => {
    if (!confirm('Are you sure you want to delete this lead?')) return;

    try {
      setIsLoading(true);
      const response = await fetch(`/api/leads/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete lead');
      mutate();
    } catch (error) {
      console.error('Error deleting lead:', error);
      alert('Failed to delete lead');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitForm = async (leadData: Partial<Lead>) => {
    try {
      setIsLoading(true);

      if (selectedLead) {
        // Update existing lead
        const response = await fetch(`/api/leads/${selectedLead.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(leadData),
        });
        if (!response.ok) throw new Error('Failed to update lead');
      } else {
        // Create new lead
        const response = await fetch('/api/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(leadData),
        });
        if (!response.ok) throw new Error('Failed to create lead');
      }

      mutate();
    } catch (error) {
      console.error('Error saving lead:', error);
      alert('Failed to save lead');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetFilters = () => {
    setFilters({});
    setSelectedStatus(null);
  };

  return (
    <div className="flex h-screen bg-slate-100">
      {/* Sidebar */}
      <StatusSidebar
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        statusCounts={statusCounts}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-white border-b border-slate-200 p-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Lead Management</h1>
              <p className="text-slate-600 mt-1">Manage travel package booking leads</p>
            </div>
            <Button
              onClick={handleAddLead}
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add New Lead
            </Button>
          </div>
        </div>

        {/* Filter Bar */}
        <FilterBar
          onFiltersChange={setFilters}
          onReset={handleResetFilters}
        />

        {/* Leads Grid */}
        <div className="flex-1 overflow-auto p-6">
          {leads.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-600">No leads found</h3>
                <p className="text-slate-500 mt-1">
                  {Object.keys(filters).length > 0 || selectedStatus
                    ? 'Try adjusting your filters'
                    : 'Create a new lead to get started'}
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 auto-rows-max">
              {leads.map((lead: Lead) => (
                <LeadCard
                  key={lead.id}
                  lead={lead}
                  onEdit={handleEditLead}
                  onDelete={handleDeleteLead}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Lead Form Modal */}
      <LeadForm
        lead={selectedLead}
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSubmit={handleSubmitForm}
        isLoading={isLoading}
      />
    </div>
  );
}
