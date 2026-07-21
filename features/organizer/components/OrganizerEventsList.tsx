'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Search, 
  Plus, 
  Calendar, 
  Sparkles, 
  CheckCircle, 
  AlertCircle 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { mockOrganizerEvents } from '../mocks/organizerMock';
import EventCardOrganizer from './EventCardOrganizer';
import { OrganizerEvent } from '../types';

// Pure ID Generator helper defined outside of the React Component
function generateEventCopyId() {
  return `evt-${Date.now()}`;
}

export default function OrganizerEventsList() {
  const [events, setEvents] = useState<OrganizerEvent[]>(mockOrganizerEvents);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft' | 'ended'>('all');
  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  const handleDuplicate = (id: string) => {
    const target = events.find(e => e.id === id);
    if (!target) return;

    const copy: OrganizerEvent = {
      ...target,
      id: generateEventCopyId(),
      title: `${target.title} (Cópia)`,
      status: 'draft',
      ticketsSold: 0,
      revenue: 0,
    };

    setEvents([copy, ...events]);
    triggerAlert('Evento duplicado com sucesso! Salvo como Rascunho.');
  };

  const handleDelete = (id: string) => {
    const target = events.find(e => e.id === id);
    if (!target) return;

    const confirmDelete = confirm(`ATENÇÃO: Tem certeza que deseja remover permanentemente o evento "${target.title}"?\nEsta ação é irreversível.`);
    if (confirmDelete) {
      setEvents(events.filter(e => e.id !== id));
      triggerAlert('Evento removido com sucesso!');
    }
  };

  const triggerAlert = (msg: string) => {
    setAlertMessage(msg);
    setTimeout(() => setAlertMessage(null), 3000);
  };

  const filteredEvents = events.filter(e => {
    const matchesSearch = e.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          e.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' ? true : e.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8 max-w-7xl">
      
      {/* Visual notification banner */}
      <AnimatePresence>
        {alertMessage && (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 bg-slate-900 text-white border border-slate-800 rounded-xl px-5 py-3.5 shadow-2xl flex items-center gap-2.5 z-50 text-xs font-bold uppercase tracking-wider"
          >
            <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>{alertMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Meus Eventos</h1>
          <p className="text-sm font-semibold text-slate-500">
            Crie novos shows e conferências, configure múltiplos lotes de vendas e audite as métricas em tempo real.
          </p>
        </div>
        <Link
          href="/dashboard/organizador/eventos/novo"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-slate-100 shrink-0 self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Criar Evento</span>
        </Link>
      </div>

      {/* Search and Quick filter bars */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center bg-white border border-slate-150 p-4 rounded-2xl shadow-sm">
        
        {/* Search input field */}
        <div className="relative flex-1 max-w-md">
          <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Pesquisar por nome ou cidade..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 rounded-xl text-xs font-semibold placeholder:text-slate-400 transition-all outline-none"
          />
        </div>

        {/* Tab Status Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto self-start md:self-auto pt-2 md:pt-0">
          {(['all', 'published', 'draft', 'ended'] as const).map((filter) => {
            const labelMap = {
              all: 'Todos',
              published: 'No Ar',
              draft: 'Rascunhos',
              ended: 'Encerrados'
            };
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setStatusFilter(filter)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all border cursor-pointer ${
                  statusFilter === filter
                    ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                }`}
              >
                {labelMap[filter]}
              </button>
            );
          })}
        </div>

      </div>

      {/* Events visual layout grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredEvents.map((event) => (
            <motion.div
              key={event.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <EventCardOrganizer 
                event={event} 
                onDuplicate={handleDuplicate} 
                onDelete={handleDelete} 
              />
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredEvents.length === 0 && (
          <div className="col-span-full bg-slate-50 border border-slate-150 rounded-2xl p-12 text-center max-w-md mx-auto space-y-4">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto">
              <Calendar className="w-5 h-5 text-slate-400" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-black text-slate-900 uppercase">Nenhum evento localizado</p>
              <p className="text-[11px] text-slate-400 font-semibold leading-normal">
                Tente alterar os termos de pesquisa ou ajustar o filtro de status selecionado.
              </p>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
