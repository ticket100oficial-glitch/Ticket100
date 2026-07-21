'use client';

import React from 'react';
import EventCard from './event-card';

interface EventData {
  id: string;
  image: string;
  category: string;
  title: string;
  city: string;
  date: string;
  price: string;
  badge?: string;
  badgeColor?: string;
}

interface EventSectionProps {
  id: string;
  title: string;
  description: string;
  events: EventData[];
  variant?: 'standard' | 'minimal';
}

export default function EventSection({ id, title, description, events, variant = 'standard' }: EventSectionProps) {
  return (
    <section id={id} className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-end justify-between mb-8 gap-4 text-left">
          <div>
            <h2 className="font-sans font-black text-xl sm:text-2xl text-slate-950 tracking-tight">
              {title}
            </h2>
            {description && (
              <p className="hidden md:block mt-1 text-slate-500 text-xs font-semibold leading-relaxed max-w-xl">
                {description}
              </p>
            )}
          </div>
          
          <a
            id={`see-all-link-${id}`}
            href="#eventos"
            className="text-xs sm:text-sm font-bold text-[#1A73E8] hover:text-blue-700 transition-colors shrink-0"
          >
            Ver tudo
          </a>
        </div>

        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
          {events.map((event) => (
            <EventCard
              key={event.id}
              id={event.id}
              image={event.image}
              category={event.category}
              title={event.title}
              city={event.city}
              date={event.date}
              price={event.price}
              badge={event.badge}
              badgeColor={event.badgeColor}
              variant={variant}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
