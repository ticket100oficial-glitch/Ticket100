'use client';

import React from 'react';
import { MapPin, Calendar, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface FilterOption {
  label: string;
  value: string;
}

export interface SearchFiltersProps {
  locationValue: string;
  onLocationChange: (val: string) => void;
  dateValue: string;
  onDateChange: (val: string) => void;
  locations?: FilterOption[];
  dates?: FilterOption[];
  className?: string;
}

const defaultLocations: FilterOption[] = [
  { label: 'Qualquer lugar', value: '' },
  { label: 'Belo Horizonte, MG', value: 'bh' },
  { label: 'São Paulo, SP', value: 'sp' },
  { label: 'Rio de Janeiro, RJ', value: 'rj' },
  { label: 'Salvador, BA', value: 'ssa' },
  { label: 'Porto Alegre, RS', value: 'poa' },
];

const defaultDates: FilterOption[] = [
  { label: 'Qualquer data', value: '' },
  { label: 'Hoje', value: 'today' },
  { label: 'Este fim de semana', value: 'weekend' },
  { label: 'Este mês', value: 'month' },
  { label: 'Próximo mês', value: 'next-month' },
];

export default function SearchFilters({
  locationValue,
  onLocationChange,
  dateValue,
  onDateChange,
  locations = defaultLocations,
  dates = defaultDates,
  className,
}: SearchFiltersProps) {
  return (
    <div className={cn("flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4", className)}>
      
      {/* Location Selector */}
      <div className="flex-1 relative flex items-center min-w-[160px]">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
          <MapPin className="h-5 w-5 shrink-0" />
        </div>
        <select
          value={locationValue}
          onChange={(e) => onLocationChange(e.target.value)}
          className="block w-full pl-11 pr-10 py-3 border border-slate-200 rounded-xl bg-slate-50 text-slate-900 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 appearance-none cursor-pointer transition-all duration-200"
        >
          {locations.map((loc) => (
            <option key={loc.value} value={loc.value}>
              {loc.label}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
          <ChevronDown className="h-4 w-4" />
        </div>
      </div>

      {/* Date Selector */}
      <div className="flex-1 relative flex items-center min-w-[160px]">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
          <Calendar className="h-5 w-5 shrink-0" />
        </div>
        <select
          value={dateValue}
          onChange={(e) => onDateChange(e.target.value)}
          className="block w-full pl-11 pr-10 py-3 border border-slate-200 rounded-xl bg-slate-50 text-slate-900 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 appearance-none cursor-pointer transition-all duration-200"
        >
          {dates.map((dt) => (
            <option key={dt.value} value={dt.value}>
              {dt.label}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
          <ChevronDown className="h-4 w-4" />
        </div>
      </div>

    </div>
  );
}
