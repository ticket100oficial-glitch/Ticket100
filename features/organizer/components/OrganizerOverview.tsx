'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Calendar, 
  Ticket, 
  TrendingUp, 
  DollarSign, 
  Users, 
  CheckCircle, 
  ArrowUpRight, 
  Plus, 
  ArrowRight,
  MapPin,
  Clock
} from 'lucide-react';
import { motion } from 'motion/react';
import { mockOrganizerEvents } from '../mocks/organizerMock';

export default function OrganizerOverview() {
  const activeEvents = mockOrganizerEvents.filter(e => e.status === 'published');
  const endedEvents = mockOrganizerEvents.filter(e => e.status === 'ended');
  
  const totalTicketsSold = mockOrganizerEvents.reduce((acc, curr) => acc + curr.ticketsSold, 0);
  const totalRevenue = mockOrganizerEvents.reduce((acc, curr) => acc + curr.revenue, 0);
  const availableBalance = 328400; // Simulated available for withdrawal
  const totalAttendees = totalTicketsSold; // Simplification for dashboard

  const stats = [
    {
      id: 'stat-active-events',
      title: 'Eventos Ativos',
      value: activeEvents.length,
      detail: 'No ar vendendo ingressos',
      icon: Calendar,
      color: 'text-blue-600 bg-blue-50 border-blue-100',
    },
    {
      id: 'stat-tickets-sold',
      title: 'Ingressos Vendidos',
      value: totalTicketsSold.toLocaleString('pt-BR'),
      detail: 'Crescimento de +18% este mês',
      icon: Ticket,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    },
    {
      id: 'stat-revenue',
      title: 'Receita Total',
      value: `R$ ${(totalRevenue / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      detail: 'Faturamento bruto acumulado',
      icon: DollarSign,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-100',
    },
    {
      id: 'stat-available',
      title: 'Saldo Disponível',
      value: `R$ ${(availableBalance / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      detail: 'Liberado para saque imediato',
      icon: TrendingUp,
      color: 'text-amber-600 bg-amber-50 border-amber-100',
    },
    {
      id: 'stat-attendees',
      title: 'Participantes',
      value: totalAttendees.toLocaleString('pt-BR'),
      detail: 'Pessoas com cadastro ativo',
      icon: Users,
      color: 'text-purple-600 bg-purple-50 border-purple-100',
    },
    {
      id: 'stat-ended-events',
      title: 'Eventos Encerrados',
      value: endedEvents.length,
      detail: 'Finalizados no histórico',
      icon: CheckCircle,
      color: 'text-slate-600 bg-slate-50 border-slate-100',
    },
  ];

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header and Call to Action */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Painel do Produtor</h1>
          <p className="text-sm font-semibold text-slate-500">
            Acompanhe o faturamento, controle as vendas em lote e gerencie seus eventos do Ticket100 de forma consolidada.
          </p>
        </div>
        <Link
          href="/dashboard/organizador/eventos/novo"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-slate-100 shrink-0 self-start md:self-auto"
          id="btn-create-event-top"
        >
          <Plus className="w-4 h-4" />
          <span>Criar Novo Evento</span>
        </Link>
      </div>

      {/* Bento Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, i) => {
          const IconComponent = stat.icon;
          return (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white border border-slate-150 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-slate-300 transition-all group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.title}</span>
                <div className={`p-2.5 rounded-xl border ${stat.color} transition-colors`}>
                  <IconComponent className="w-4 h-4 stroke-[2.5px]" />
                </div>
              </div>
              <div className="mt-4 space-y-1">
                <p className="text-2xl font-black text-slate-950 tracking-tight">{stat.value}</p>
                <p className="text-[11px] font-semibold text-slate-400">{stat.detail}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Central Section: Analytics Graph & Upcoming Events */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Analytics line placeholder chart */}
        <div className="lg:col-span-2 bg-white border border-slate-150 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between pb-6 border-b border-slate-100">
            <div className="space-y-1">
              <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wide">Faturamento & Conversão</h3>
              <p className="text-[11px] font-semibold text-slate-400">Fluxo semanal acumulado de receita líquida (em Reais)</p>
            </div>
            <span className="text-xs font-bold px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full flex items-center gap-1.5">
              <TrendingUp className="w-3 h-3" />
              <span>Alta de +12.4%</span>
            </span>
          </div>

          {/* SVG Animated Chart */}
          <div className="relative h-64 w-full flex items-end pt-8">
            <svg viewBox="0 0 500 200" className="w-full h-full text-slate-100">
              {/* Grid Lines */}
              <line x1="0" y1="40" x2="500" y2="40" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4" />
              <line x1="0" y1="100" x2="500" y2="100" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4" />
              <line x1="0" y1="160" x2="500" y2="160" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4" />

              {/* Gradient Area under line */}
              <defs>
                <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1A73E8" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#1A73E8" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <path
                d="M 0 180 Q 80 140 120 120 T 240 80 T 360 110 T 500 40 L 500 200 L 0 200 Z"
                fill="url(#chart-grad)"
              />

              {/* Main Line */}
              <path
                d="M 0 180 Q 80 140 120 120 T 240 80 T 360 110 T 500 40"
                fill="none"
                stroke="#1A73E8"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Tooltip & Pointer circles */}
              <circle cx="240" cy="80" r="5" fill="#1A73E8" stroke="#ffffff" strokeWidth="2.5" />
              <circle cx="500" cy="40" r="5" fill="#1A73E8" stroke="#ffffff" strokeWidth="2.5" />
            </svg>

            {/* Float values on chart */}
            <div className="absolute top-12 left-[44%] bg-slate-950 text-white rounded-lg px-2 py-1 text-[10px] font-bold shadow-lg">
              R$ 42.400
            </div>
          </div>

          <div className="flex justify-between text-[10px] text-slate-400 font-extrabold uppercase tracking-wider pt-6 border-t border-slate-100">
            <span>Seg</span>
            <span>Ter</span>
            <span>Qua</span>
            <span>Qui</span>
            <span>Sex</span>
            <span>Sáb</span>
            <span>Dom</span>
          </div>
        </div>

        {/* Upcoming Events Column */}
        <div className="bg-white border border-slate-150 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wide">Próximos Eventos</h3>
              <Link href="/dashboard/organizador/eventos" className="text-xs font-bold text-[#1A73E8] hover:underline flex items-center gap-1">
                <span>Ver todos</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-4">
              {mockOrganizerEvents.slice(0, 3).map((event) => (
                <div key={event.id} className="group flex items-start gap-3.5 p-1 rounded-xl transition-all">
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-slate-100">
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/5" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <h4 className="text-xs font-extrabold text-slate-900 truncate leading-tight group-hover:text-[#1A73E8] transition-colors">{event.title}</h4>
                    <div className="flex flex-col gap-0.5">
                      <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold">
                        <MapPin className="w-3 h-3 text-slate-300" />
                        <span>{event.city}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold">
                        <Clock className="w-3 h-3 text-slate-300" />
                        <span>{event.date} às {event.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <div className="bg-slate-50 rounded-xl p-3.5 flex items-center justify-between text-xs font-bold text-slate-700">
              <span>Sua conta está 100% pronta</span>
              <span className="text-[#1A73E8] text-[10px] bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-md">Ativa</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
