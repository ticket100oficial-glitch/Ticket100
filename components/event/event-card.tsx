'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import EventImage from './event-image';
import EventCategory from './event-category';
import EventDate from './event-date';
import EventLocation from './event-location';
import EventPrice from './event-price';
import EventStatus, { EventStatusType } from './event-status';

export interface EventCardProps {
  id: string;
  image: string;
  category: string;
  title: string;
  city: string;
  date: string;
  price: string;
  badge?: string;
  badgeColor?: string;
  status?: EventStatusType;
  className?: string;
}

export default function EventCard({
  id,
  image,
  category,
  title,
  city,
  date,
  price,
  badge,
  badgeColor,
  status = 'active',
  className,
}: EventCardProps) {
  return (
    <motion.div
      id={`event-card-modular-${id}`}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className={cn(
        "group flex flex-col bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl hover:border-slate-200 transition-all duration-300",
        className
      )}
    >
      {/* 1. Header image */}
      <EventImage src={image} alt={title} badge={badge} badgeColor={badgeColor} />

      {/* 2. Content */}
      <div className="flex-1 p-5 flex flex-col">
        <div className="flex items-center justify-between gap-2">
          {/* Category */}
          <EventCategory category={category} />
          {/* Sales status */}
          <EventStatus status={status} />
        </div>

        {/* Title */}
        <h3 className="mt-2.5 font-sans font-bold text-base text-slate-900 group-hover:text-emerald-600 transition-colors line-clamp-2 leading-snug">
          {title}
        </h3>

        {/* Date and Location details */}
        <div className="mt-4 space-y-2 border-t border-slate-50 pt-3">
          <EventDate date={date} />
          <EventLocation location={city} />
        </div>

        {/* Price and CTA footer */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
          <EventPrice price={price} />

          <button
            id={`btn-view-event-mod-${id}`}
            type="button"
            className="flex items-center gap-1 bg-slate-50 group-hover:bg-emerald-600 group-hover:text-white text-slate-700 text-xs font-bold px-3.5 py-2.5 rounded-xl transition-all duration-300 cursor-pointer"
          >
            <span>Ver Evento</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
