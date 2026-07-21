'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';
}

export default function Badge({
  children,
  variant = 'default',
  className,
  ...props
}: BadgeProps) {
  const variantStyles = {
    default: "bg-slate-100 text-slate-800 border-slate-200/50",
    success: "bg-emerald-50 text-emerald-700 border-emerald-100/50",
    warning: "bg-amber-50 text-amber-800 border-amber-100/50",
    danger: "bg-rose-50 text-rose-700 border-rose-100/50",
    info: "bg-blue-50 text-blue-700 border-blue-100/50",
    neutral: "bg-slate-50 text-slate-500 border-slate-100",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
