'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface EventCategoryProps {
  category: string;
  className?: string;
}

export default function EventCategory({ category, className }: EventCategoryProps) {
  return (
    <span
      className={cn(
        "text-[10px] font-extrabold text-emerald-600 uppercase tracking-widest font-mono",
        className
      )}
    >
      {category}
    </span>
  );
}
