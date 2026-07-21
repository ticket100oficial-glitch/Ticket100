'use client';

import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export interface EventImageProps {
  src: string;
  alt: string;
  badge?: string;
  badgeColor?: string;
  className?: string;
}

export default function EventImage({
  src,
  alt,
  badge,
  badgeColor = 'bg-emerald-500 text-white',
  className,
}: EventImageProps) {
  return (
    <div className={cn("relative aspect-video w-full overflow-hidden bg-slate-100", className)}>
      {badge && (
        <div className={cn("absolute top-3.5 left-3.5 z-10 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm", badgeColor)}>
          {badge}
        </div>
      )}

      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        referrerPolicy="no-referrer"
        className="object-cover group-hover:scale-105 transition-transform duration-500"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}
