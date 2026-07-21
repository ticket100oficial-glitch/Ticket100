'use client';

import React from 'react';
import { Calendar, PlusCircle, CheckCircle, BarChart3, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function OrganizerBanner() {
  const benefits = [
    { icon: CheckCircle, text: 'Taxa fixa super baixa por venda' },
    { icon: BarChart3, text: 'Painel de vendas e acessos em tempo real' },
    { icon: ShieldCheck, text: 'Check-in rápido via aplicativo exclusivo' },
  ];

  return (
    <section id="organizadores" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Card Container */}
        <div className="relative bg-slate-900 rounded-3xl overflow-hidden p-8 sm:p-12 lg:p-16 text-white shadow-xl">
          
          {/* Background Decorative Pattern */}
          <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[linear-gradient(45deg,#34d399_12%,transparent_12%,transparent_88%,#34d399_88%),linear-gradient(135deg,#34d399_12%,transparent_12%,transparent_88%,#34d399_88%)] [background-size:24px_24px] pointer-events-none" />
          <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-emerald-500/20 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Text & CTA */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                <Calendar className="w-3.5 h-3.5" />
                Para Produtores & Organizadores
              </div>

              <h2 className="font-sans font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
                Organize eventos e venda ingressos com facilidade.
              </h2>

              <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed max-w-xl">
                Nossa plataforma oferece toda a estrutura necessária para você cadastrar seus eventos, gerenciar lotes de vendas e acompanhar os relatórios financeiros em tempo recorde.
              </p>

              <div className="pt-4">
                <button
                  id="btn-create-event-banner"
                  type="button"
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-full px-8 py-3.5 flex items-center justify-center gap-2.5 transition-all shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 text-sm"
                >
                  <PlusCircle className="w-4 h-4" />
                  Criar Meu Evento
                </button>
              </div>

            </div>

            {/* Right Column: Visual Benefits Checklist */}
            <div className="lg:col-span-5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6">
              <h3 className="font-sans font-bold text-lg text-white">
                Por que escolher o Ticket100?
              </h3>
              
              <div className="space-y-4">
                {benefits.map((benefit, idx) => {
                  const Icon = benefit.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.1 }}
                      className="flex items-start gap-3.5"
                    >
                      <div className="bg-emerald-500/10 text-emerald-400 p-1.5 rounded-lg shrink-0 border border-emerald-500/10">
                        <Icon className="w-4 h-4 stroke-[2.5]" />
                      </div>
                      <span className="text-slate-200 text-sm font-medium leading-normal">
                        {benefit.text}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Decorative Trust Badge */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-400 font-medium">
                <span>✓ Mais de 500k ingressos emitidos</span>
                <span>✓ Suporte 24h</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
