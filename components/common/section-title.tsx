'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface SectionTitleProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  linkText?: string;
  linkHref?: string;
}

export default function SectionTitle({
  title,
  description,
  linkText,
  linkHref,
  className,
  ...props
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8",
        className
      )}
      {...props}
    >
      <div className="space-y-1">
        <h2 className="font-sans font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
          {title}
        </h2>
        {description && (
          <p className="text-sm text-slate-500 max-w-xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {linkText && linkHref && (
        <a
          href={linkHref}
          className="text-xs font-bold text-emerald-600 hover:text-emerald-500 transition-colors shrink-0 flex items-center gap-1 group"
        >
          {linkText}
          <span className="transform group-hover:translate-x-0.5 transition-transform">→</span>
        </a>
      )}
    </div>
  );
}
