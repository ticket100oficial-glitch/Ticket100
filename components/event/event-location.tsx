'use client';

import React from 'react';
import { MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface EventLocationProps {
  location: string;
  className?: string;
}

export default function EventLocation({ location, className }: EventLocationProps) {
  return (
    <div className={cn("flex items-center gap-2 text-xs font-medium text-slate-500", className)}>
      <MapPin className="w-3.5 h-3.5 shrink-0 text-slate-400" />
      <span className="truncate">{location}</span>
    </div>
  );
}
