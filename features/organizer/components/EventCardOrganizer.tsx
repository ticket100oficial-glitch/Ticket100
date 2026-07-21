'use client';

import React from 'react';
import { 
  Calendar, 
  MapPin, 
  DollarSign, 
  TrendingUp, 
  Settings2, 
  Edit3, 
  Copy, 
  Trash, 
  Eye 
} from 'lucide-react';
import { OrganizerEvent } from '../types';
import Link from 'next/link';

interface EventCardOrganizerProps {
  event: OrganizerEvent;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function EventCardOrganizer({ event, onDuplicate, onDelete }: EventCardOrganizerProps) {
  const percentSold = Math.round((event.ticketsSold / event.totalTickets) * 100);

  const getStatusBadge = (status: 'published' | 'draft' | 'ended') => {
    switch (status) {
      case 'published':
        return (
          <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-full">
            No Ar (Ativo)
          </span>
        );
      case 'draft':
        return (
          <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 bg-slate-50 border border-slate-200 text-slate-600 rounded-full">
            Rascunho
          </span>
        );
      case 'ended':
        return (
          <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 bg-rose-50 border border-rose-100 text-rose-700 rounded-full">
            Encerrado
          </span>
        );
    }
  };

  return (
    <div className="bg-white border border-slate-150 rounded-2xl overflow-hidden hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between group">
      
      {/* Header Image & Status badge */}
      <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
        <img 
          src={event.image} 
          alt={event.title} 
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" 
        />
        <div className="absolute top-4 left-4">
          {getStatusBadge(event.status)}
        </div>
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-[10px] font-extrabold text-slate-800 px-2.5 py-1 rounded-lg border border-white/50">
          {event.category}
        </div>
      </div>

      {/* Info Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        {/* Event Meta */}
        <div className="space-y-1.5">
          <h3 className="text-sm font-black text-slate-900 group-hover:text-[#1A73E8] transition-colors leading-snug">
            {event.title}
          </h3>
          <div className="flex flex-col gap-0.5 text-[11px] font-semibold text-slate-400">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-slate-300" />
              <span className="truncate">{event.city}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-300" />
              <span>{event.date} às {event.time}</span>
            </div>
          </div>
        </div>

        {/* Dynamic Sales Indicator bar */}
        {event.status !== 'draft' && (
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-[10px] font-extrabold text-slate-500 uppercase">
              <span>Ingressos Vendidos</span>
              <span className="text-slate-900">{event.ticketsSold} / {event.totalTickets} ({percentSold}%)</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-slate-900 h-full rounded-full transition-all" 
                style={{ width: `${percentSold}%` }}
              />
            </div>
          </div>
        )}

        {/* Revenue statistics counter */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <div className="space-y-0.5">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Receita Gerada</p>
            <p className="text-xs font-black text-slate-900 flex items-center gap-0.5">
              <span className="text-[10px] font-extrabold text-slate-400">R$</span>
              <span>{(event.revenue / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            </p>
          </div>
          <span className="text-[10px] font-extrabold px-2.5 py-1 bg-slate-50 text-slate-500 border border-slate-150 rounded-lg">
            Taxa: 10%
          </span>
        </div>

      </div>

      {/* Bottom Actions footer */}
      <div className="px-5 py-4 bg-slate-50/50 border-t border-slate-150 grid grid-cols-2 gap-2">
        <Link
          href={`/dashboard/organizador/eventos/${event.id}/editar`}
          className="flex items-center justify-center gap-1.5 px-3 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-extrabold text-[11px] rounded-xl transition-all shadow-sm"
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>Editar</span>
        </Link>
        <button
          type="button"
          onClick={() => onDuplicate(event.id)}
          className="flex items-center justify-center gap-1.5 px-3 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-extrabold text-[11px] rounded-xl transition-all shadow-sm cursor-pointer"
        >
          <Copy className="w-3.5 h-3.5" />
          <span>Duplicar</span>
        </button>
        <button
          type="button"
          onClick={() => onDelete(event.id)}
          className="col-span-2 flex items-center justify-center gap-1.5 px-3 py-2 bg-rose-50 border border-rose-100 hover:bg-rose-100 text-rose-700 font-extrabold text-[11px] rounded-xl transition-all cursor-pointer"
        >
          <Trash className="w-3.5 h-3.5" />
          <span>Excluir Evento</span>
        </button>
      </div>

    </div>
  );
}
