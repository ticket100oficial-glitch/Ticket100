'use client';

import React from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Award, 
  ArrowUpRight, 
  ArrowDownRight, 
  Download, 
  FileSpreadsheet,
  FileText
} from 'lucide-react';
import { motion } from 'motion/react';
import { mockOrganizerEvents } from '../mocks/organizerMock';

export default function OrganizerReports() {
  const totalRevenue = mockOrganizerEvents.reduce((acc, curr) => acc + curr.revenue, 0);
  const totalTicketsSold = mockOrganizerEvents.reduce((acc, curr) => acc + curr.ticketsSold, 0);
  
  // Calculate average ticket price
  const averageTicketValue = totalTicketsSold > 0 ? (totalRevenue / totalTicketsSold) : 0;

  const handleExportCSV = () => {
    alert('Simulação de Exportação: Base consolidada estruturada baixada com sucesso em arquivo .csv!');
  };

  const handleExportExcel = () => {
    alert('Simulação de Exportação: Relatórios dinâmicos de auditoria gerados com sucesso em planilha Excel (.xlsx)!');
  };

  const reportStats = [
    {
      title: 'Faturamento Líquido',
      value: `R$ ${(totalRevenue / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
      change: '+14.2%',
      trend: 'up',
      detail: 'vs. mês anterior',
      icon: DollarSign,
      color: 'text-indigo-600 bg-indigo-50'
    },
    {
      title: 'Ingressos Emitidos',
      value: totalTicketsSold.toLocaleString('pt-BR'),
      change: '+8.6%',
      trend: 'up',
      detail: 'vs. média do segmento',
      icon: ShoppingBag,
      color: 'text-blue-600 bg-blue-50'
    },
    {
      title: 'Ticket Médio (AOV)',
      value: `R$ ${(averageTicketValue / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
      change: '+5.1%',
      trend: 'up',
      detail: 'Aumento na compra média',
      icon: Award,
      color: 'text-emerald-600 bg-emerald-50'
    },
    {
      title: 'Taxa de Retenção',
      value: '91.4%',
      change: '-0.3%',
      trend: 'down',
      detail: 'Check-in versus compras',
      icon: Users,
      color: 'text-purple-600 bg-purple-50'
    }
  ];

  return (
    <div className="space-y-8 max-w-7xl">
      
      {/* Title section and actions */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Relatórios Analíticos</h1>
          <p className="text-sm font-semibold text-slate-500">
            Acesse demonstrativos de performance financeira, taxa de conversão e velocidade de consumo de lotes de ingressos.
          </p>
        </div>
        
        {/* Export triggers */}
        <div className="flex items-center gap-2.5 shrink-0 self-start md:self-auto">
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-extrabold uppercase rounded-xl transition-all shadow-sm cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV</span>
          </button>
          <button
            onClick={handleExportExcel}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-extrabold uppercase rounded-xl transition-all shadow-sm cursor-pointer"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
            <span>Excel</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {reportStats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="bg-white border border-slate-150 rounded-2xl p-5 shadow-sm space-y-3.5 hover:shadow-md hover:border-slate-300 transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">{stat.title}</span>
                <div className={`p-2 rounded-xl ${stat.color}`}>
                  <Icon className="w-4 h-4 stroke-[2.5px]" />
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-2xl font-black text-slate-950 tracking-tight">{stat.value}</p>
                <div className="flex items-center gap-1.5 text-[10px] font-semibold">
                  <span className={`inline-flex items-center font-bold px-1.5 py-0.5 rounded ${
                    stat.trend === 'up' ? 'text-emerald-700 bg-emerald-50' : 'text-rose-700 bg-rose-50'
                  }`}>
                    {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    <span>{stat.change}</span>
                  </span>
                  <span className="text-slate-400">{stat.detail}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Analytics charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main conversions analytics card */}
        <div className="lg:col-span-2 bg-white border border-slate-150 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          <div className="space-y-1.5">
            <h3 className="font-extrabold text-slate-950 text-sm uppercase tracking-wide">Funil de Conversão (Visitas vs Compras)</h3>
            <p className="text-xs text-slate-400 font-semibold">Taxas de cliques, reserva de ingressos no carrinho e fechamento de vendas.</p>
          </div>

          <div className="space-y-4 pt-2">
            
            {/* Funnel Step 1 */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] font-black uppercase text-slate-500">
                <span>1. Visualizações da Página do Evento</span>
                <span className="text-slate-900">12.450 visualizações (100%)</span>
              </div>
              <div className="w-full bg-slate-100 h-6 rounded-lg overflow-hidden relative">
                <div className="bg-slate-950 h-full w-full" />
                <span className="absolute inset-y-0 left-3 flex items-center text-[10px] font-bold text-white uppercase">Topo do Funil</span>
              </div>
            </div>

            {/* Funnel Step 2 */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] font-black uppercase text-slate-500">
                <span>2. Carrinho / Reserva de Ingressos</span>
                <span className="text-slate-900">4.890 reservas (39.2%)</span>
              </div>
              <div className="w-full bg-slate-100 h-6 rounded-lg overflow-hidden relative">
                <div className="bg-[#1A73E8] h-full w-[39.2%]" />
                <span className="absolute inset-y-0 left-3 flex items-center text-[10px] font-bold text-white uppercase">Interesse</span>
              </div>
            </div>

            {/* Funnel Step 3 */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] font-black uppercase text-slate-500">
                <span>3. Compras Confirmadas (Pago)</span>
                <span className="text-slate-900">2.890 compras (23.2%)</span>
              </div>
              <div className="w-full bg-slate-100 h-6 rounded-lg overflow-hidden relative">
                <div className="bg-emerald-500 h-full w-[23.2%]" />
                <span className="absolute inset-y-0 left-3 flex items-center text-[10px] font-bold text-white uppercase">Conversão Final</span>
              </div>
            </div>

          </div>
        </div>

        {/* Category distribution mock card */}
        <div className="bg-white border border-slate-150 rounded-3xl p-6 shadow-sm flex flex-col justify-between space-y-6">
          <div className="space-y-1">
            <h3 className="font-extrabold text-slate-950 text-sm uppercase tracking-wide">Faturamento por Categoria</h3>
            <p className="text-xs text-slate-400 font-semibold">Concentração de receita gerada.</p>
          </div>

          <div className="space-y-4 pt-1">
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] font-extrabold uppercase text-slate-500">
                <span>Gastronomia</span>
                <span>40%</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-slate-900 h-full w-[40%]" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] font-extrabold uppercase text-slate-500">
                <span>Workshops</span>
                <span>35%</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-blue-600 h-full w-[35%]" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] font-extrabold uppercase text-slate-500">
                <span>Festivais</span>
                <span>20%</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-indigo-600 h-full w-[20%]" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] font-extrabold uppercase text-slate-500">
                <span>Shows</span>
                <span>5%</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-purple-600 h-full w-[5%]" />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t text-[10px] font-bold text-slate-400 leading-normal">
            *Gráficos atualizados de acordo com as vendas consolidadas e faturadas de todos os eventos ativos.
          </div>
        </div>

      </div>

    </div>
  );
}
