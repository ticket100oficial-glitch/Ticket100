'use client';

import React from 'react';
import Image from 'next/image';
import { MapPin, Calendar, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';

interface EventCardProps {
  id: string;
  image: string;
  category: string;
  title: string;
  city: string;
  date: string;
  price: string;
  badge?: string;
  badgeColor?: string;
  variant?: 'standard' | 'minimal';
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
  badgeColor = 'bg-emerald-500 text-white',
  variant = 'standard',
}: EventCardProps) {
  
  if (variant === 'minimal') {
    return (
      <Link href="/checkout" className="block">
        <motion.div
          id={`event-card-minimal-${id}`}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4 }}
          className="group flex flex-col bg-white rounded-xl overflow-hidden cursor-pointer"
        >
          {/* Event Image Cover */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100 shadow-sm border border-slate-100">
            
            {badge && (
              <div className={`absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-md text-[9px] font-extrabold uppercase tracking-wider shadow-sm ${badgeColor}`}>
                {badge}
              </div>
            )}

            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              referrerPolicy="no-referrer"
              className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />

            {/* Overlay glow on hover */}
            <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Content Section (Super clean and streamlined) */}
          <div className="pt-3 pb-2 px-1 flex flex-col text-left">
            
            {/* Category sutil */}
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
              {category}
            </span>

            {/* Title */}
            <h3 className="mt-1 font-sans font-extrabold text-sm text-slate-900 group-hover:text-[#1A73E8] transition-colors line-clamp-2 leading-tight uppercase tracking-tight">
              {title}
            </h3>

            {/* Meta specifications */}
            <div className="mt-2 space-y-1 text-[12px] font-bold text-slate-500 leading-tight">
              {/* Location */}
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                <span className="truncate uppercase">{city}</span>
              </div>

              {/* Date */}
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                <span className="truncate">{date}</span>
              </div>
            </div>
          </div>

        </motion.div>
      </Link>
    );
  }

  // Standard visual layout (Fallback / original card)
  return (
    <motion.div
      id={`event-card-${id}`}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className="group flex flex-col bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl hover:border-slate-200 transition-all duration-300 text-left"
    >
      {/* Event Image & Badge Wrapper */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
        
        {badge && (
          <div className={`absolute top-3.5 left-3.5 z-10 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm ${badgeColor}`}>
            {badge}
          </div>
        )}

        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          referrerPolicy="no-referrer"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Subtle Bottom Image Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content Section */}
      <div className="flex-1 p-5 flex flex-col">
        {/* Category Label */}
        <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest font-mono">
          {category}
        </span>

        {/* Title */}
        <h3 className="mt-2 font-sans font-bold text-base text-slate-900 group-hover:text-emerald-600 transition-colors line-clamp-2 leading-snug">
          {title}
        </h3>

        {/* Details Grid (Date & Location) */}
        <div className="mt-4 space-y-2 border-t border-slate-50 pt-3">
          {/* Date */}
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <Calendar className="w-3.5 h-3.5 shrink-0 text-slate-400" />
            <span>{date}</span>
          </div>

          {/* Location */}
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-slate-400" />
            <span className="truncate">{city}</span>
          </div>
        </div>

        {/* Footer Section (Price & Action) */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">A partir de</p>
            <p className="text-base font-extrabold text-slate-900 mt-0.5">{price}</p>
          </div>

          <Link
            id={`btn-view-event-${id}`}
            href="/checkout"
            className="flex items-center gap-1 bg-slate-50 group-hover:bg-emerald-600 group-hover:text-white text-slate-700 text-xs font-bold px-3.5 py-2 rounded-xl transition-all duration-300 cursor-pointer"
          >
            <span>Ver Evento</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </motion.div>
  );
}
