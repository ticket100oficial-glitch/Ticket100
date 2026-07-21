'use client';

import React, { ReactNode } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Ticket, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
}

export default function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  const { isUsingMock } = useAuth();

  return (
    <div className="min-h-screen bg-[#FCFCFD] flex flex-col md:flex-row relative selection:bg-blue-500/10 selection:text-blue-900">
      
      {/* Fallback Mock Mode Subtle Ribbon */}
      {isUsingMock && (
        <div className="absolute top-0 left-0 right-0 z-50 bg-[#F2F4F7] border-b border-slate-200 text-slate-700 text-[11px] font-extrabold px-4 py-1.5 text-center flex items-center justify-center gap-1.5 select-none shadow-sm font-mono uppercase tracking-wider">
          <span className="inline-block w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <span>Ambiente de Testes do Ticket100 (Supabase Mock Ativo)</span>
        </div>
      )}

      {/* Left Column: Atmospheric Display Panel (Linear / Stripe style) */}
      <div className="hidden md:flex md:w-[42%] bg-slate-950 text-white relative flex-col justify-between p-12 overflow-hidden border-r border-slate-900 select-none">
        
        {/* Neon Light Atmospheric Glows */}
        <div className="absolute top-[-20%] left-[-20%] w-[350px] h-[350px] rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-[#1A73E8]/10 blur-3xl pointer-events-none" />
        
        {/* Dot pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

        {/* Brand Header */}
        <div className="relative z-10 flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#1A73E8] to-emerald-500 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
              <Ticket className="w-5 h-5 text-white" />
            </div>
            <span className="font-sans font-black text-xl tracking-tight uppercase text-white">
              Ticket<span className="text-emerald-400">100</span>
            </span>
          </Link>
        </div>

        {/* Center Display Feature Card */}
        <div className="relative z-10 my-auto space-y-6 max-w-sm">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[11px] font-bold text-emerald-400 uppercase tracking-widest leading-none">
              <Sparkles className="w-3.5 h-3.5" /> Sprint 6 • Autenticação
            </div>

            <h1 className="font-sans font-black text-3xl lg:text-4.5xl leading-tight tracking-tighter uppercase">
              SUA ENTRADA PARA O EXTRAORDINÁRIO.
            </h1>

            <p className="text-slate-400 text-sm font-semibold leading-relaxed">
              Crie sua conta única para comprar ingressos com total agilidade, gerenciar seus eventos ou começar a vender de forma profissional em instantes.
            </p>
          </motion.div>

          {/* Social Proof badge */}
          <div className="border-t border-white/10 pt-6 flex items-center gap-4">
            <div className="flex -space-x-2">
              <div className="w-7 h-7 rounded-full bg-slate-800 border border-slate-900 overflow-hidden flex items-center justify-center text-[10px] font-bold text-slate-300">A</div>
              <div className="w-7 h-7 rounded-full bg-slate-800 border border-slate-900 overflow-hidden flex items-center justify-center text-[10px] font-bold text-slate-300">B</div>
              <div className="w-7 h-7 rounded-full bg-slate-800 border border-slate-900 overflow-hidden flex items-center justify-center text-[10px] font-bold text-slate-300">C</div>
            </div>
            <span className="text-xs text-slate-400 font-bold tracking-tight">
              Mais de +50k ingressos gerados hoje
            </span>
          </div>
        </div>

        {/* Footer info */}
        <div className="relative z-10 text-[11px] font-bold tracking-wide text-slate-500 flex items-center justify-between uppercase">
          <span>© 2026 Ticket100</span>
          <span>Tecnologia Supabase Auth</span>
        </div>

      </div>

      {/* Right Column: Form Container */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-12 md:px-16 lg:px-24 py-16 bg-white relative z-10 min-h-screen">
        
        {/* Mobile Brand Header */}
        <div className="md:hidden flex justify-center mb-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#1A73E8] to-emerald-500 flex items-center justify-center shadow-lg">
              <Ticket className="w-5 h-5 text-white" />
            </div>
            <span className="font-sans font-black text-xl tracking-tight uppercase text-slate-950">
              Ticket<span className="text-emerald-600">100</span>
            </span>
          </Link>
        </div>

        <div className="w-full max-w-[420px] mx-auto space-y-7">
          
          {/* Header Typography */}
          <div className="space-y-1.5 text-center md:text-left">
            <h2 className="font-sans font-black text-2.5xl sm:text-3xl text-slate-950 tracking-tight leading-none uppercase">
              {title}
            </h2>
            <p className="text-slate-500 text-sm font-semibold">
              {subtitle}
            </p>
          </div>

          {/* Children Forms */}
          <div className="bg-white">
            {children}
          </div>

        </div>

      </div>
    </div>
  );
}
