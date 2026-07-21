'use client';

import React, { useState } from 'react';
import { 
  Search, 
  Check, 
  Clock, 
  Users, 
  QrCode, 
  Download,
  AlertCircle,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { mockOrganizerAttendees } from '../mocks/organizerMock';
import { OrganizerAttendee } from '../types';

export default function OrganizerAttendeesList() {
  const [attendees, setAttendees] = useState<OrganizerAttendee[]>(mockOrganizerAttendees);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Todos' | 'Pendente' | 'Check-in Realizado'>('Todos');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleCheckIn = (id: string) => {
    const now = new Date();
    const formattedTime = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    setAttendees(prev => prev.map(a => {
      if (a.id === id) {
        return {
          ...a,
          status: 'Check-in Realizado',
          checkInTime: formattedTime
        };
      }
      return a;
    }));

    const attendee = attendees.find(a => a.id === id);
    if (attendee) {
      triggerToast(`Check-in de ${attendee.name} confirmado com sucesso!`);
    }
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const filteredAttendees = attendees.filter(a => {
    const matchesSearch = a.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          a.email.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          a.cpf.includes(searchTerm);
    const matchesStatus = statusFilter === 'Todos' ? true : a.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleExportCSV = () => {
    alert('Simulação de Exportação: Base nominal de credenciados baixada em formato CSV!');
  };

  return (
    <div className="space-y-8 max-w-7xl">
      
      {/* High-fidelity toast notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 bg-slate-900 text-white border border-slate-800 rounded-xl px-5 py-3.5 shadow-2xl flex items-center gap-2.5 z-50 text-xs font-bold uppercase tracking-wider"
          >
            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 animate-pulse" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Lista de Participantes</h1>
          <p className="text-sm font-semibold text-slate-500">
            Gerencie os credenciamentos nominais, faça buscas rápidas por CPF e realize a confirmação manual de entrada (Check-in).
          </p>
        </div>
        <button
          onClick={handleExportCSV}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-sm shrink-0 self-start md:self-auto cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Exportar Credenciados</span>
        </button>
      </div>

      {/* Search and Quick filters bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center bg-white border border-slate-150 p-4 rounded-2xl shadow-sm">
        
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Buscar participante por nome, e-mail ou CPF..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 rounded-xl text-xs font-semibold placeholder:text-slate-400 transition-all outline-none"
          />
        </div>

        {/* Tab Status Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto self-start md:self-auto pt-2 md:pt-0">
          {(['Todos', 'Pendente', 'Check-in Realizado'] as const).map((filter) => (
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
              {filter === 'Check-in Realizado' ? 'Confirmados' : filter}
            </button>
          ))}
        </div>

      </div>

      {/* Main Table Block */}
      <div className="bg-white border border-slate-150 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-150 text-slate-500 text-[10px] font-black uppercase tracking-wider">
                <th className="p-4 md:px-6">Participante</th>
                <th className="p-4 md:px-6">CPF</th>
                <th className="p-4 md:px-6">Lote de Compra</th>
                <th className="p-4 md:px-6 text-center">Status / Entrada</th>
                <th className="p-4 md:px-6 text-right">Ação Credenciamento</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
              <AnimatePresence mode="wait">
                {filteredAttendees.map((attendee, i) => (
                  <motion.tr
                    key={attendee.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="hover:bg-slate-50/40 transition-colors"
                  >
                    <td className="p-4 md:px-6 space-y-0.5">
                      <p className="text-slate-900 font-bold">{attendee.name}</p>
                      <p className="text-[10px] text-slate-400 font-semibold lowercase">{attendee.email}</p>
                    </td>
                    <td className="p-4 md:px-6 text-slate-500 font-medium">{attendee.cpf}</td>
                    <td className="p-4 md:px-6 font-bold text-slate-800">{attendee.batchName}</td>
                    <td className="p-4 md:px-6 text-center whitespace-nowrap">
                      {attendee.status === 'Check-in Realizado' ? (
                        <div className="space-y-0.5">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-extrabold uppercase bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full">
                            <Check className="w-3 h-3 stroke-[3px]" />
                            <span>Confirmado</span>
                          </span>
                          <p className="text-[9px] text-slate-400 font-semibold">Entrada: {attendee.checkInTime}</p>
                        </div>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-extrabold uppercase bg-amber-50 text-amber-700 border border-amber-100 rounded-full">
                          <Clock className="w-3 h-3" />
                          <span>Pendente</span>
                        </span>
                      )}
                    </td>
                    <td className="p-4 md:px-6 text-right">
                      {attendee.status === 'Pendente' ? (
                        <button
                          type="button"
                          onClick={() => handleCheckIn(attendee.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-extrabold uppercase tracking-wider rounded-lg transition-all cursor-pointer"
                        >
                          <QrCode className="w-3.5 h-3.5" />
                          <span>Check-in</span>
                        </button>
                      ) : (
                        <span className="text-[10px] font-bold text-emerald-600 uppercase flex items-center justify-end gap-1 select-none">
                          <Check className="w-3.5 h-3.5 stroke-[3px]" />
                          <span>Liberado</span>
                        </span>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>

              {filteredAttendees.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-slate-400 font-bold uppercase tracking-wider">
                    Nenhum participante encontrado nesta busca
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
