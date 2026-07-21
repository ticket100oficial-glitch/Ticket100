'use client';

import React from 'react';
import Image from 'next/image';
import { Calendar, Clock, MapPin, Tag } from 'lucide-react';
import { CheckoutEvent } from '../types';

interface CheckoutEventCardProps {
  event: CheckoutEvent;
}

export default function CheckoutEventCard({ event }: CheckoutEventCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden p-5 flex flex-col md:flex-row gap-5">
      {/* 1. Image Container */}
      <div className="relative w-full md:w-44 h-28 shrink-0 rounded-xl overflow-hidden bg-slate-50">
        <Image
          src={event.image}
          alt={event.title}
          fill
          sizes="(max-width: 768px) 100vw, 176px"
          referrerPolicy="no-referrer"
          className="object-cover"
        />
      </div>

      {/* 2. Event details */}
      <div className="flex-1 flex flex-col justify-between py-1 min-w-0">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest font-mono text-emerald-600 bg-emerald-50 border border-emerald-100">
              <Tag className="w-2.5 h-2.5 mr-1" />
              {event.category}
            </span>
          </div>
          <h2 className="font-sans font-extrabold text-lg sm:text-xl text-slate-900 leading-snug tracking-tight truncate md:whitespace-normal md:line-clamp-2">
            {event.title}
          </h2>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 mt-3 pt-3 border-t border-slate-50 text-slate-500 text-xs font-semibold">
          <div className="flex items-center gap-2 min-w-0">
            <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="truncate">{event.date}</span>
          </div>
          <div className="flex items-center gap-2 min-w-0">
            <Clock className="w-4 h-4 text-slate-400 shrink-0" />
            <span>{event.hour}h</span>
          </div>
          <div className="flex items-center gap-2 sm:col-span-2 min-w-0">
            <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="truncate">{event.location} - {event.city}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
