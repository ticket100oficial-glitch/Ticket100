'use client';

import React from 'react';
import { Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface EventDateProps {
  date: string;
  className?: string;
}

export default function EventDate({ date, className }: EventDateProps) {
  return (
    <div className={cn("flex items-center gap-2 text-xs font-medium text-slate-500", className)}>
      <Calendar className="w-3.5 h-3.5 shrink-0 text-slate-400" />
      <span>{date}</span>
    </div>
  );
}
