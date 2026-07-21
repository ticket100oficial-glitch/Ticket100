'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import SearchInput from './search-input';
import SearchFilters from './search-filters';
import SearchButton from './search-button';

export interface SearchBarProps {
  onSearch: (data: { query: string; location: string; date: string }) => void;
  className?: string;
  initialQuery?: string;
  initialLocation?: string;
  initialDate?: string;
}

export default function SearchBar({
  onSearch,
  className,
  initialQuery = '',
  initialLocation = '',
  initialDate = '',
}: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);
  const [location, setLocation] = useState(initialLocation);
  const [date, setDate] = useState(initialDate);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ query, location, date });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "bg-white p-3.5 sm:p-4 rounded-2xl sm:rounded-full border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-2",
        className
      )}
    >
      {/* 1. Main Text Search Input */}
      <div className="flex-[2] min-w-0">
        <SearchInput
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onClear={() => setQuery('')}
          placeholder="Qual evento você busca hoje?"
          className="bg-transparent border-0 pl-0 focus:ring-0"
        />
      </div>

      {/* Vertical separation divider on desktop */}
      <div className="hidden sm:block w-px h-8 bg-slate-200" />

      {/* 2. Compact Select Filters */}
      <div className="flex-[3]">
        <SearchFilters
          locationValue={location}
          onLocationChange={setLocation}
          dateValue={date}
          onDateChange={setDate}
        />
      </div>

      {/* 3. Action Submit Button */}
      <SearchButton type="submit" />
    </form>
  );
}
