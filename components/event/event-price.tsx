'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface EventPriceProps {
  price: string;
  label?: string;
  className?: string;
}

export default function EventPrice({ price, label = 'A partir de', className }: EventPriceProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      {label && <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{label}</p>}
      <p className="text-base font-extrabold text-slate-900 mt-0.5">{price}</p>
    </div>
  );
}
