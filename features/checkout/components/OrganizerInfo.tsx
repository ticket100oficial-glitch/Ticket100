'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight, Award, ShieldCheck, Users } from 'lucide-react';

export default function OrganizerInfo() {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
      <div className="flex items-center gap-2 pb-1">
        <div className="bg-emerald-50 text-emerald-600 p-2 rounded-lg">
          <Award className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-sans font-bold text-base text-slate-900">Organizador do Evento</h3>
          <p className="text-xs text-slate-500 font-medium">Saiba mais sobre quem está promovendo esta experiência.</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 pt-1">
        {/* Logo Placeholder */}
        <div className="relative w-16 h-16 rounded-2xl bg-emerald-600 text-white font-black text-2xl flex items-center justify-center shadow-md shadow-emerald-600/15 shrink-0 border border-emerald-500/20">
          XS
        </div>

        {/* Organizer Description */}
        <div className="flex-1 text-center sm:text-left space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <h4 className="font-sans font-extrabold text-base text-slate-900">Xote & Simpatia Produções</h4>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-100 self-center sm:self-auto">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verificado
            </span>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed font-medium">
            Referência em produções culturais e shows musicais no Brasil. Com mais de 10 anos de experiência, promovemos encontros autênticos focados na celebração da música nacional e do entretenimento de alta qualidade.
          </p>

          <div className="flex items-center justify-center sm:justify-start gap-4 pt-1.5 text-[11px] font-bold text-slate-400">
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-slate-400" />
              15k+ Seguidores
            </span>
            <span>•</span>
            <span>42 Eventos Realizados</span>
          </div>
        </div>

        {/* Action Button */}
        <button
          type="button"
          className="inline-flex items-center gap-1 bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-900 text-xs font-bold px-4 py-2.5 rounded-xl border border-slate-100 transition-all cursor-pointer self-center sm:self-start group shrink-0"
        >
          <span>Conhecer Organizador</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 transition-colors" />
        </button>
      </div>
    </div>
  );
}
