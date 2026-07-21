'use client';

import React from 'react';
import { HelpCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export default function EmptyState({
  icon = <HelpCircle className="w-8 h-8 text-slate-400" />,
  title,
  description,
  action,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center p-12 border border-dashed border-slate-200 rounded-2xl bg-slate-50/50 max-w-lg mx-auto my-8",
        className
      )}
      {...props}
    >
      <div className="bg-white text-slate-500 p-4 rounded-2xl border border-slate-100 shadow-sm mb-5">
        {icon}
      </div>

      <h3 className="font-sans font-bold text-lg text-slate-900">
        {title}
      </h3>
      
      <p className="mt-2.5 text-sm text-slate-500 max-w-sm leading-relaxed">
        {description}
      </p>

      {action && (
        <div className="mt-6">
          {action}
        </div>
      )}
    </div>
  );
}
