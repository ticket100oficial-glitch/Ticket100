'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Search, 
  MapPin, 
  Calendar, 
  Clock, 
  Tag, 
  QrCode, 
  Download, 
  Eye, 
  X, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  Sparkles,
  Ticket
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { mockTickets } from '../mocks/dashboardMock';
import { DashboardTicket } from '../types';

export default function TicketsList() {
  const [filter, setFilter] = useState<'all' | 'active' | 'used' | 'cancelled'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTicket, setSelectedTicket] = useState<DashboardTicket | null>(null);

  // Filters and queries
  const filteredTickets = useMemo(() => {
    return mockTickets.filter((ticket) => {
      const matchesFilter = filter === 'all' || ticket.status === filter;
      const matchesSearch = 
        ticket.eventTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.city.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [filter, searchQuery]);

  const handleDownloadPDF = (ticket: DashboardTicket) => {
    alert(`Iniciando download do PDF do ingresso para o evento "${ticket.eventTitle}"...\nSeu arquivo fictício T100-PDF-${ticket.id}.pdf foi salvo.`);
  };

  return (
    <div className="space-y-8">
      
      {/* Page Title & Context */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Meus Ingressos</h1>
          <p className="text-sm font-semibold text-slate-500">
            Gerencie suas entradas, consulte os códigos QR para entrada e faça download dos PDFs dos ingressos.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar controls */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white p-4 border border-slate-100 rounded-2xl shadow-sm">
        {/* Filters Tabs (Stripe/Linear styled buttons) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {(['all', 'active', 'used', 'cancelled'] as const).map((tab) => {
            const labels = {
              all: 'Todos',
              active: 'Ativos',
              used: 'Utilizados',
              cancelled: 'Cancelados'
            };
            const isActive = filter === tab;
            return (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer select-none ${
                  isActive 
                    ? 'bg-slate-900 text-white shadow-sm' 
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`}
              >
                {labels[tab]}
              </button>
            );
          })}
        </div>

        {/* Search input field */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Pesquisar por evento ou cidade..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-slate-400 focus:bg-white transition-all text-slate-800 placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Empty States / Tickets Grid */}
      <AnimatePresence mode="popLayout">
        {filteredTickets.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="bg-white border border-slate-100 rounded-3xl p-12 text-center max-w-md mx-auto space-y-4 shadow-sm"
          >
            <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto">
              <Ticket className="w-8 h-8" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-extrabold text-slate-900 uppercase text-sm">Nenhum ingresso encontrado</h3>
              <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                Não localizamos ingressos com o filtro selecionado ou termo pesquisado. Experimente ajustar os filtros ou compre novos ingressos!
              </p>
            </div>
            <div className="pt-2">
              <Link 
                href="/" 
                className="inline-block bg-[#1A73E8] text-white font-bold text-xs px-6 py-2.5 rounded-xl hover:bg-blue-600 transition-colors shadow-md shadow-blue-100"
              >
                Explorar Eventos
              </Link>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {filteredTickets.map((ticket) => {
              const statusStyles = {
                active: 'bg-blue-50 text-[#1A73E8] border-blue-100',
                used: 'bg-emerald-50 text-emerald-600 border-emerald-100',
                cancelled: 'bg-rose-50 text-rose-600 border-rose-100'
              };

              const statusLabels = {
                active: 'Ativo',
                used: 'Utilizado',
                cancelled: 'Cancelado'
              };

              return (
                <motion.div
                  layout
                  key={ticket.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white border border-slate-150 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="p-5 flex gap-4">
                    {/* Event image */}
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-100">
                      <Image 
                        src={ticket.image} 
                        alt={ticket.eventTitle} 
                        fill 
                        sizes="112px"
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Ticket core detail */}
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${statusStyles[ticket.status]}`}>
                          {statusLabels[ticket.status]}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400 font-mono">#{ticket.id.toUpperCase()}</span>
                      </div>
                      
                      <h3 className="font-extrabold text-slate-900 text-sm leading-snug truncate uppercase">{ticket.eventTitle}</h3>
                      
                      <div className="space-y-1 text-slate-500 text-xs font-semibold">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">{ticket.city}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{ticket.date} • {ticket.time}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Tag className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="text-slate-700 truncate font-bold">{ticket.batch}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* QR code thumbnail preview and footer actions */}
                  <div className="px-5 py-4 bg-slate-50/70 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    
                    {/* Visual QR Mini */}
                    <div 
                      onClick={() => setSelectedTicket(ticket)}
                      className="flex items-center gap-2.5 bg-white border border-slate-150 p-2 rounded-xl cursor-pointer hover:border-slate-300 transition-colors"
                    >
                      <div className="bg-slate-900 text-white p-1 rounded-lg">
                        <QrCode className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[9px] font-bold text-slate-400 uppercase leading-none">Código de Entrada</p>
                        <p className="text-xs font-extrabold text-slate-800 font-mono mt-0.5">{ticket.qrValue}</p>
                      </div>
                    </div>

                    {/* Ticket action buttons */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedTicket(ticket)}
                        className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Visualizar</span>
                      </button>
                      <button
                        onClick={() => handleDownloadPDF(ticket)}
                        className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Baixar PDF</span>
                      </button>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ticket Details & QR Code Drawer/Modal */}
      <AnimatePresence>
        {selectedTicket && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Overlay backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTicket(null)}
              className="absolute inset-0 bg-black"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl relative z-10 border border-slate-100 flex flex-col"
            >
              {/* Header block with ticket cover */}
              <div className="relative h-28 bg-slate-900 flex items-end p-5">
                <Image 
                  src={selectedTicket.image} 
                  alt={selectedTicket.eventTitle} 
                  fill 
                  className="object-cover opacity-45"
                  referrerPolicy="no-referrer"
                />
                <button 
                  onClick={() => setSelectedTicket(null)}
                  className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 text-white p-1.5 rounded-full transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="relative z-10 text-white">
                  <span className="text-[9px] font-extrabold uppercase tracking-widest bg-blue-600 px-2 py-0.5 rounded-full font-mono">Admissão</span>
                  <h3 className="text-sm font-black mt-1 leading-tight uppercase line-clamp-1">{selectedTicket.eventTitle}</h3>
                </div>
              </div>

              {/* QR Code and check instructions */}
              <div className="p-6 flex flex-col items-center text-center space-y-6">
                
                {/* Physical Ticket Simulation Card */}
                <div className="border-2 border-dashed border-slate-200 bg-slate-50/50 p-6 rounded-2xl w-full flex flex-col items-center space-y-4">
                  {/* Generated simulated QR design */}
                  <div className="bg-white p-4 rounded-xl shadow-md border border-slate-100 relative group">
                    <div className="w-36 h-36 relative flex items-center justify-center bg-slate-50 rounded-lg">
                      {/* Virtual high-fidelity simulated QR lines */}
                      <div className="grid grid-cols-5 gap-1.5 w-28 h-28 opacity-90">
                        {Array.from({ length: 25 }).map((_, i) => (
                          <div 
                            key={i} 
                            className={`rounded-[2px] ${
                              (i % 3 === 0 || i % 7 === 0 || i < 5 || i > 20 || i % 5 === 0) && i !== 12
                                ? 'bg-slate-900' 
                                : 'bg-transparent'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-white p-1.5 rounded-lg shadow border border-slate-100">
                          <Ticket className="w-5 h-5 text-blue-600" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest font-mono">Código de Validação</p>
                    <p className="text-sm font-black text-slate-800 font-mono tracking-wider">{selectedTicket.qrValue}</p>
                  </div>
                </div>

                {/* Entry instructions */}
                <div className="space-y-2">
                  <p className="text-xs font-black text-slate-800 uppercase tracking-tight">Instruções para a entrada</p>
                  <p className="text-[11px] font-semibold text-slate-500 leading-normal max-w-xs">
                    Apresente este QR Code na tela do seu celular na portaria do evento. Não compartilhe esta imagem com terceiros para sua própria segurança.
                  </p>
                </div>

                {/* Info summary strip */}
                <div className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 grid grid-cols-2 gap-2 text-left text-[11px] font-semibold text-slate-600">
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase block font-mono">Comprador</span>
                    <span className="text-slate-800 truncate block uppercase font-extrabold">Seu Perfil Ticket100</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase block font-mono">Ingresso</span>
                    <span className="text-slate-800 truncate block font-bold">{selectedTicket.batch}</span>
                  </div>
                </div>

                {/* Secondary buttons */}
                <button
                  onClick={() => handleDownloadPDF(selectedTicket)}
                  className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-xl font-bold text-xs transition-colors shadow-md cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Baixar Ingresso em PDF</span>
                </button>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
