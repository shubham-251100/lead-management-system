'use client';

import { Lead, LeadStatus } from '@/lib/lead-service';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Mail, Phone, MapPin, Users, DollarSign, Calendar, Trash2, Edit } from 'lucide-react';

interface LeadCardProps {
  lead: Lead;
  onEdit: (lead: Lead) => void;
  onDelete: (id: string) => void;
}

const STATUS_COLORS: Record<LeadStatus, string> = {
  'New Lead': 'bg-blue-100 text-blue-700',
  'Lead Qualified': 'bg-indigo-100 text-indigo-700',
  'Quote Sent': 'bg-purple-100 text-purple-700',
  'Follow-up Scheduled': 'bg-amber-100 text-amber-700',
  'Package Booked': 'bg-emerald-100 text-emerald-700',
  'Payment Pending': 'bg-orange-100 text-orange-700',
  'Completed': 'bg-green-100 text-green-700',
  'Lost': 'bg-red-100 text-red-700',
};

export function LeadCard({ lead, onEdit, onDelete }: LeadCardProps) {
  const formatDate = (dateString?: string) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <Card className="p-4 hover:shadow-md transition-shadow">
      <div className="space-y-4">
        {/* Header with Name and Status */}
        <div className="flex justify-between items-start gap-2">
          <div className="flex-1">
            <h3 className="font-semibold text-slate-900 text-lg">{lead.name}</h3>
            <span className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-medium ${STATUS_COLORS[lead.status]}`}>
              {lead.status}
            </span>
          </div>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(lead)}
              className="text-slate-500 hover:text-slate-700"
            >
              <Edit className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(lead.id)}
              className="text-red-500 hover:text-red-700"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
          <div className="flex items-center gap-2 text-slate-600">
            <Mail className="w-4 h-4 text-slate-400" />
            <span className="truncate">{lead.email}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <Phone className="w-4 h-4 text-slate-400" />
            <span>{lead.mobile}</span>
          </div>
        </div>

        {/* Travel Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
          {lead.destination && (
            <div className="flex items-center gap-2 text-slate-600">
              <MapPin className="w-4 h-4 text-slate-400" />
              <span>{lead.destination}</span>
            </div>
          )}
          {lead.number_of_travelers && (
            <div className="flex items-center gap-2 text-slate-600">
              <Users className="w-4 h-4 text-slate-400" />
              <span>{lead.number_of_travelers} traveler{lead.number_of_travelers > 1 ? 's' : ''}</span>
            </div>
          )}
          {lead.budget && (
            <div className="flex items-center gap-2 text-slate-600">
              <DollarSign className="w-4 h-4 text-slate-400" />
              <span>${lead.budget.toLocaleString()}</span>
            </div>
          )}
          {lead.source && (
            <div className="text-slate-600">
              <span className="text-xs font-medium">Source:</span> {lead.source}
            </div>
          )}
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm bg-slate-50 p-2 rounded">
          {lead.follow_up_date && (
            <div className="flex items-center gap-2 text-slate-600">
              <Calendar className="w-4 h-4 text-blue-500" />
              <div>
                <div className="text-xs text-slate-500">Follow-up</div>
                <div className="font-medium">{formatDate(lead.follow_up_date)}</div>
              </div>
            </div>
          )}
          {lead.booking_date && (
            <div className="flex items-center gap-2 text-slate-600">
              <Calendar className="w-4 h-4 text-green-500" />
              <div>
                <div className="text-xs text-slate-500">Booking</div>
                <div className="font-medium">{formatDate(lead.booking_date)}</div>
              </div>
            </div>
          )}
        </div>

        {/* Notes */}
        {lead.notes && (
          <div className="p-2 bg-amber-50 rounded text-sm text-slate-700 border border-amber-100">
            <div className="text-xs font-medium text-amber-900 mb-1">Notes</div>
            <p className="line-clamp-2">{lead.notes}</p>
          </div>
        )}
      </div>
    </Card>
  );
}
