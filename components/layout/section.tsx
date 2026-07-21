'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import Container from './container';

export interface SectionProps extends React.HTMLAttributes<HTMLDivElement> {
  background?: 'white' | 'slate' | 'emerald' | 'none';
  noPadding?: boolean;
}

export default function Section({
  children,
  background = 'none',
  noPadding = false,
  className,
  ...props
}: SectionProps) {
  const bgStyles = {
    white: "bg-white",
    slate: "bg-slate-50 border-y border-slate-100",
    emerald: "bg-emerald-950 text-white",
    none: "bg-transparent",
  };

  return (
    <section
      className={cn(
        noPadding ? "" : "py-16 sm:py-20 lg:py-24",
        bgStyles[background],
        className
      )}
      {...props}
    >
      <Container>{children}</Container>
    </section>
  );
}
