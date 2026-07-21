'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface LoadingProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

export default function Loading({
  size = 'md',
  label = 'Carregando...',
  className,
  ...props
}: LoadingProps) {
  const spinnerSizes = {
    sm: "h-5 w-5 stroke-[2.5]",
    md: "h-8 w-8 stroke-[2]",
    lg: "h-12 w-12 stroke-[1.5]",
  };

  const textSizes = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base font-medium",
  };

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-12 px-4 gap-3 text-slate-500",
        className
      )}
      {...props}
    >
      <svg
        className={cn("animate-spin text-emerald-600", spinnerSizes[size])}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <circle className="opacity-10" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path
          className="opacity-90"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
      {label && <p className={cn("font-sans", textSizes[size])}>{label}</p>}
    </div>
  );
}
