'use client';

import { LEAD_STATUSES, LeadStatus } from '@/lib/lead-service';
import { cn } from '@/lib/utils';

interface StatusSidebarProps {
  selectedStatus: LeadStatus | null;
  onStatusChange: (status: LeadStatus | null) => void;
  statusCounts: Record<LeadStatus, number>;
}

const STATUS_COLORS: Record<LeadStatus, string> = {
  'New Lead': 'bg-blue-100 text-blue-700 border-blue-200',
  'Lead Qualified': 'bg-indigo-100 text-indigo-700 border-indigo-200',
  'Quote Sent': 'bg-purple-100 text-purple-700 border-purple-200',
  'Follow-up Scheduled': 'bg-amber-100 text-amber-700 border-amber-200',
  'Package Booked': 'bg-emerald-100 text-emerald-700 border-emerald-200',
  'Payment Pending': 'bg-orange-100 text-orange-700 border-orange-200',
  'Completed': 'bg-green-100 text-green-700 border-green-200',
  'Lost': 'bg-red-100 text-red-700 border-red-200',
};

export function StatusSidebar({ selectedStatus, onStatusChange, statusCounts }: StatusSidebarProps) {
  const totalLeads = Object.values(statusCounts).reduce((a, b) => a + b, 0);

  return (
    <aside className="w-64 bg-gradient-to-b from-slate-50 to-slate-100 border-r border-slate-200 h-screen sticky top-0 overflow-y-auto">
      <div className="p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-6">Lead Status</h2>

        {/* All Leads */}
        <button
          onClick={() => onStatusChange(null)}
          className={cn(
            'w-full text-left px-4 py-3 rounded-lg mb-2 transition-all',
            !selectedStatus
              ? 'bg-white border-2 border-slate-300 font-semibold text-slate-900'
              : 'border border-slate-200 text-slate-700 hover:bg-white'
          )}
        >
          <div className="flex justify-between items-center">
            <span>All Leads</span>
            <span className="text-sm font-medium">{totalLeads}</span>
          </div>
        </button>

        <div className="h-px bg-slate-200 my-4" />

        {/* Status Filters */}
        <div className="space-y-2">
          {LEAD_STATUSES.map((status) => (
            <button
              key={status}
              onClick={() => onStatusChange(status)}
              className={cn(
                'w-full text-left px-4 py-3 rounded-lg transition-all border',
                selectedStatus === status
                  ? `${STATUS_COLORS[status]} border-2 font-semibold`
                  : `${STATUS_COLORS[status]} border-transparent hover:border-opacity-50`
              )}
            >
              <div className="flex justify-between items-center">
                <span>{status}</span>
                <span className="text-sm font-semibold">{statusCounts[status] || 0}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
