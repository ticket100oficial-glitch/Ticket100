'use client';

import React, { useState } from 'react';
import { 
  Search, 
  Download, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  RefreshCcw,
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { mockOrganizerOrders } from '../mocks/organizerMock';
import { OrganizerOrder } from '../types';

export default function OrganizerOrdersList() {
  const [orders, setOrders] = useState<OrganizerOrder[]>(mockOrganizerOrders);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('Todos');

  const getStatusBadge = (status: 'Pago' | 'Pendente' | 'Cancelado' | 'Reembolsado') => {
    switch (status) {
      case 'Pago':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-extrabold uppercase bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full">
            <CheckCircle2 className="w-3 h-3" />
            <span>Pago</span>
          </span>
        );
      case 'Pendente':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-extrabold uppercase bg-amber-50 text-amber-700 border border-amber-100 rounded-full">
            <Clock className="w-3 h-3 animate-spin-slow" />
            <span>Pendente</span>
          </span>
        );
      case 'Cancelado':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-extrabold uppercase bg-rose-50 text-rose-700 border border-rose-100 rounded-full">
            <XCircle className="w-3 h-3" />
            <span>Cancelado</span>
          </span>
        );
      case 'Reembolsado':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-extrabold uppercase bg-blue-50 text-blue-700 border border-blue-100 rounded-full">
            <RefreshCcw className="w-3 h-3" />
            <span>Reembolsado</span>
          </span>
        );
    }
  };

  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          o.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          o.eventTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'Todos' ? true : o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleExportCSV = () => {
    alert('Simulação de Exportação: Relatório consolidado em formato CSV baixado com sucesso!');
  };

  return (
    <div className="space-y-8 max-w-7xl">
      
      {/* Title block */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Pedidos & Vendas</h1>
          <p className="text-sm font-semibold text-slate-500">
            Monitore e realize a conciliação de faturamentos individuais, estornos e transações pendentes.
          </p>
        </div>
        <button
          onClick={handleExportCSV}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-sm shrink-0 self-start md:self-auto cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Exportar CSV</span>
        </button>
      </div>

      {/* Search and Filters Quickbar */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center bg-white border border-slate-150 p-4 rounded-2xl shadow-sm">
        
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Pesquisar por Cliente, ID do Pedido ou Evento..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 rounded-xl text-xs font-semibold placeholder:text-slate-400 transition-all outline-none"
          />
        </div>

        {/* Tab Status Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto self-start lg:self-auto pt-2 lg:pt-0">
          {['Todos', 'Pago', 'Pendente', 'Cancelado', 'Reembolsado'].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all border cursor-pointer ${
                statusFilter === status
                  ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                  : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

      </div>

      {/* Main Table Layout */}
      <div className="bg-white border border-slate-150 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-150 text-slate-500 text-[10px] font-black uppercase tracking-wider">
                <th className="p-4 md:px-6">Número do Pedido</th>
                <th className="p-4 md:px-6">Comprador (Cliente)</th>
                <th className="p-4 md:px-6">Evento</th>
                <th className="p-4 md:px-6">Data da Compra</th>
                <th className="p-4 md:px-6 text-right">Valor Total</th>
                <th className="p-4 md:px-6 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
              <AnimatePresence mode="wait">
                {filteredOrders.map((order, i) => (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="hover:bg-slate-50/40 transition-colors"
                  >
                    <td className="p-4 md:px-6 font-black text-slate-950 uppercase">{order.id}</td>
                    <td className="p-4 md:px-6 space-y-0.5">
                      <p className="text-slate-900 font-bold">{order.customerName}</p>
                      <p className="text-[10px] text-slate-400 font-semibold lowercase">{order.customerEmail}</p>
                    </td>
                    <td className="p-4 md:px-6 font-bold text-slate-800 truncate max-w-[200px]">{order.eventTitle}</td>
                    <td className="p-4 md:px-6 text-slate-500 font-medium">{order.date}</td>
                    <td className="p-4 md:px-6 text-right font-black text-slate-950">
                      R$ {order.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="p-4 md:px-6 text-center whitespace-nowrap">
                      {getStatusBadge(order.status)}
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>

              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-slate-400 font-bold uppercase tracking-wider">
                    Nenhum pedido localizado nesta consulta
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
