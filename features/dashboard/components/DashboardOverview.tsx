'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Ticket, 
  Calendar, 
  Award, 
  User, 
  ArrowRight, 
  Sparkles,
  Percent,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import EventCard from '../../../components/home/event-card';
import { destaqueEvents } from '../../../components/home/mock-data';
import { useAuth } from '../../auth/hooks/useAuth';

export default function DashboardOverview() {
  const { user } = useAuth();

  // Custom high-fidelity mock events representing user's registered next active ticket event
  const userUpcomingEvent = {
    id: 'd1',
    image: 'https://picsum.photos/seed/santo_xote/600/400',
    category: 'Shows & Festas',
    title: 'Festival Santo Xote 2026 - Falamansa & Mariana Aydar',
    city: 'Belo Horizonte, MG • Arena Hall',
    date: 'Sexta, 11 de Setembro • 19:00',
    price: 'R$ 150,00',
    badge: 'Seu Ingresso Ativo',
    badgeColor: 'bg-[#1A73E8] text-white',
  };

  // Profile completion calculations
  const calculateCompletion = () => {
    let score = 30; // base score (name, email)
    if (user?.phone) score += 25;
    if (user?.cpf) score += 25;
    // simulated address
    score += 20;
    return score;
  };

  const completionPercent = calculateCompletion();

  return (
    <div className="space-y-10">
      
      {/* Welcome Hero Banner */}
      <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/40 rounded-full blur-3xl -z-10" />
        <div className="space-y-2">
          <div className="flex items-center gap-2 bg-blue-50 text-blue-600 text-xs font-bold px-2.5 py-1 rounded-full w-fit">
            <Sparkles className="w-3.5 h-3.5 fill-blue-600" />
            <span>Bem-vindo ao seu painel!</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight leading-tight uppercase">
            Olá, {user?.fullName ? user.fullName.split(' ')[0] : 'Usuário'}!
          </h1>
          <p className="text-sm font-semibold text-slate-500 max-w-xl">
            Acompanhe seus ingressos comprados, histórico de pagamentos e configure suas preferências do Ticket100 com segurança.
          </p>
        </div>
        
        {/* Profile Completion Widget */}
        <div className="bg-slate-50/80 border border-slate-100 rounded-2xl p-4 w-full md:w-80 space-y-3.5 shrink-0">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">Cadastro Completo</span>
            <span className="text-sm font-black text-[#1A73E8]">{completionPercent}%</span>
          </div>
          
          {/* Progress bar */}
          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${completionPercent}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 h-full rounded-full"
            />
          </div>

          <div className="flex items-start gap-2">
            {completionPercent < 100 ? (
              <>
                <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-[11px] font-semibold text-slate-500 leading-normal">
                  Complete seus dados em <Link href="/dashboard/perfil" className="text-[#1A73E8] font-bold underline hover:text-blue-700">Editar Perfil</Link> para compras mais rápidas.
                </p>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <p className="text-[11px] font-semibold text-slate-500 leading-normal">
                  Perfil excelente! Todos os seus dados obrigatórios estão seguros e prontos.
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Grid of Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Card 1: Active Tickets */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 hover:shadow-md transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#1A73E8]">
              <Ticket className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-extrabold bg-blue-50 text-[#1A73E8] px-2 py-0.5 rounded-full">Atualizado</span>
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">Ingressos Ativos</p>
          <p className="text-3xl font-black text-slate-900 mt-1">2</p>
          <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-[#1A73E8]">
            <Link href="/dashboard/ingressos" className="hover:underline flex items-center gap-1">
              <span>Ver ingressos</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Card 2: Upcoming events */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 hover:shadow-md transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <Calendar className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-extrabold bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full">Próximo mês</span>
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">Próximos Eventos</p>
          <p className="text-3xl font-black text-slate-900 mt-1">1</p>
          <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <span>Festival Santo Xote</span>
          </div>
        </div>

        {/* Card 3: Completed events */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 hover:shadow-md transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
              <Award className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-extrabold bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full">Histórico</span>
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">Eventos Participados</p>
          <p className="text-3xl font-black text-slate-900 mt-1">3</p>
          <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-purple-600">
            <Link href="/dashboard/historico" className="hover:underline flex items-center gap-1">
              <span>Ver histórico</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Card 4: Account Tier / Status */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 hover:shadow-md transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <User className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-extrabold bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full">Seguro</span>
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">Status da Conta</p>
          <p className="text-3xl font-black text-slate-900 mt-1 uppercase">Ativo</p>
          <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-emerald-600">
            <Link href="/dashboard/perfil" className="hover:underline flex items-center gap-1">
              <span>Editar perfil</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>

      {/* User's Next Active Ticket Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <h2 className="text-lg font-black text-slate-950 uppercase tracking-tight">Próximos Eventos que vou participar</h2>
            <p className="text-xs font-semibold text-slate-400">Aqui está o seu próximo compromisso garantido com o Ticket100</p>
          </div>
          <Link href="/dashboard/ingressos" className="text-xs font-bold text-[#1A73E8] hover:underline flex items-center gap-1">
            <span>Ver todos os ingressos</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <EventCard {...userUpcomingEvent} />
          </div>
          <div className="md:col-span-2 bg-white border border-slate-100 rounded-3xl p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-3.5">
              <span className="bg-blue-50 text-blue-700 text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider font-mono">Admissão Digital Quick-View</span>
              <h3 className="text-lg font-extrabold text-slate-950 leading-snug">{userUpcomingEvent.title}</h3>
              
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Local do Evento</p>
                  <p className="text-xs font-bold text-slate-700 mt-0.5">{userUpcomingEvent.city}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Lote / Setor</p>
                  <p className="text-xs font-bold text-slate-700 mt-0.5">2º Lote - VIP Premium</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-slate-50">
              <Link 
                href="/dashboard/ingressos" 
                className="flex-1 bg-slate-900 text-white text-center py-2.5 rounded-xl font-bold text-xs hover:bg-slate-800 transition-colors shadow-sm"
              >
                Exibir QR Code de Entrada
              </Link>
              <button 
                onClick={() => alert('Download do PDF mockado iniciado! Seu ingresso está salvo na sua pasta local.')}
                className="flex-1 border border-slate-200 text-slate-700 text-center py-2.5 rounded-xl font-bold text-xs hover:bg-slate-50 transition-colors"
              >
                Download PDF
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Events section */}
      <div className="space-y-4 pt-2">
        <div className="space-y-0.5">
          <h2 className="text-lg font-black text-slate-950 uppercase tracking-tight">Eventos Recomendados para Você</h2>
          <p className="text-xs font-semibold text-slate-400">Selecionados com base nas suas preferências e categorias favoritas</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destaqueEvents.slice(1, 5).map((event) => (
            <EventCard key={event.id} {...event} />
          ))}
        </div>
      </div>

    </div>
  );
}
