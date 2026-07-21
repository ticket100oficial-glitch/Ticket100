'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export type EventStatusType = 'active' | 'sold_out' | 'cancelled' | 'postponed' | 'last_tickets';

export interface EventStatusProps {
  status: EventStatusType;
  className?: string;
}

export default function EventStatus({ status, className }: EventStatusProps) {
  const statusConfig = {
    active: { label: 'Vendas Abertas', style: 'bg-emerald-50 text-emerald-700 border-emerald-200/50' },
    sold_out: { label: 'Esgotado', style: 'bg-rose-50 text-rose-700 border-rose-200/50' },
    cancelled: { label: 'Cancelado', style: 'bg-slate-100 text-slate-500 border-slate-200' },
    postponed: { label: 'Adiado', style: 'bg-amber-50 text-amber-700 border-amber-200/50' },
    last_tickets: { label: 'Últimos Ingressos', style: 'bg-red-50 text-red-700 border-red-200/50 animate-pulse' },
  };

  const current = statusConfig[status] || statusConfig.active;

  return (
    <div
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border",
        current.style,
        className
      )}
    >
      {current.label}
    </div>
  );
}
