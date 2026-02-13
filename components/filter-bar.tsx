'use client';

import { useState } from 'react';
import { LEAD_SOURCES } from '@/lib/lead-service';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

interface FilterBarProps {
  onFiltersChange: (filters: any) => void;
  onReset: () => void;
}

export function FilterBar({ onFiltersChange, onReset }: FilterBarProps) {
  const [search, setSearch] = useState('');
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [budgetMin, setBudgetMin] = useState('');
  const [budgetMax, setBudgetMax] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const handleFilterChange = () => {
    onFiltersChange({
      search: search || undefined,
      source: source || undefined,
      destination: destination || undefined,
      budgetMin: budgetMin ? parseInt(budgetMin) : undefined,
      budgetMax: budgetMax ? parseInt(budgetMax) : undefined,
      dateFrom: dateFrom || undefined,
      dateTo: dateTo || undefined,
    });
  };

  const handleReset = () => {
    setSearch('');
    setSource('');
    setDestination('');
    setBudgetMin('');
    setBudgetMax('');
    setDateFrom('');
    setDateTo('');
    onReset();
  };

  const hasActiveFilters =
    search || source || destination || budgetMin || budgetMax || dateFrom || dateTo;

  return (
    <div className="bg-white border-b border-slate-200 p-4 space-y-4">
      {/* Search and Date Range Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-600">Search</label>
          <Input
            placeholder="Name, email, or mobile..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
            onBlur={handleFilterChange}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-600">Date From</label>
          <Input
            type="date"
            value={dateFrom}
            onChange={(e) => {
              setDateFrom(e.target.value);
            }}
            onBlur={handleFilterChange}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-600">Date To</label>
          <Input
            type="date"
            value={dateTo}
            onChange={(e) => {
              setDateTo(e.target.value);
            }}
            onBlur={handleFilterChange}
          />
        </div>

        <div className="flex items-end gap-2">
          {hasActiveFilters && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleReset}
              className="flex-1"
            >
              <X className="w-4 h-4 mr-1" />
              Reset
            </Button>
          )}
        </div>
      </div>

      {/* Source, Destination, Budget Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-600">Source</label>
          <Select value={source} onValueChange={(value) => {
            setSource(value);
          }}>
            <SelectTrigger>
              <SelectValue placeholder="All sources" />
            </SelectTrigger>
            <SelectContent>
              {LEAD_SOURCES.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-600">Destination</label>
          <Input
            placeholder="e.g., Maldives, Paris"
            value={destination}
            onChange={(e) => {
              setDestination(e.target.value);
            }}
            onBlur={handleFilterChange}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-600">Budget Min</label>
          <Input
            type="number"
            placeholder="Min amount"
            value={budgetMin}
            onChange={(e) => {
              setBudgetMin(e.target.value);
            }}
            onBlur={handleFilterChange}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-600">Budget Max</label>
          <Input
            type="number"
            placeholder="Max amount"
            value={budgetMax}
            onChange={(e) => {
              setBudgetMax(e.target.value);
            }}
            onBlur={handleFilterChange}
          />
        </div>
      </div>
    </div>
  );
}
