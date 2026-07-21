'use client';

import React from 'react';
import { ExternalLink, Calendar, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import Image from 'next/image';

export default function AdBanner() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-10">
      <motion.div
        id="led-zeppelin-ad-banner"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative rounded-2xl md:rounded-[24px] overflow-hidden bg-slate-950 text-white min-h-[140px] md:min-h-[120px] p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-lg shadow-slate-150/10 border border-slate-900 group"
      >
        {/* Background ambient lighting glow */}
        <div className="absolute left-[-5%] top-[-50%] w-[220px] h-[220px] rounded-full bg-violet-600/20 blur-3xl pointer-events-none group-hover:bg-violet-600/25 transition-all duration-300" />
        <div className="absolute right-[-5%] bottom-[-50%] w-[250px] h-[250px] rounded-full bg-emerald-600/15 blur-3xl pointer-events-none group-hover:bg-emerald-600/20 transition-all duration-300" />
        
        {/* Graphic grid lines overlay */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />

        {/* Info details - Left layout */}
        <div className="relative z-10 flex-1 flex flex-col md:flex-row md:items-center gap-4 sm:gap-6">
          
          {/* Logo/Avatar Badge of public relations */}
          <div className="relative w-16 h-16 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-900 flex items-center justify-center shrink-0 border border-white/10 shadow-lg overflow-hidden group-hover:scale-105 transition-transform duration-300">
            <span className="font-sans font-black text-xl text-yellow-400 select-none">LZ</span>
            <div className="absolute inset-0 bg-black/10 hover:bg-transparent" />
          </div>

          <div className="space-y-1.5 text-left">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-sans font-black text-xl sm:text-2xl tracking-tighter text-white uppercase leading-none group-hover:text-emerald-400 transition-colors">
                LED ZEPPELIN IN CONCERT
              </h3>
              <span className="text-[10px] bg-white/10 border border-white/10 text-slate-300 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Nova Orquestra
              </span>
            </div>
            
            {/* Location & Date horizontal meta labels */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] font-bold text-slate-400">
              <div className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                <span>20 de Agosto de 2026</span>
              </div>
              <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-slate-700" />
              <div className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                <span>Teatro Liberdade • São Paulo - SP</span>
              </div>
            </div>
          </div>

        </div>

        {/* CTA Button and Publicidade tag - Right layout */}
        <div className="relative z-10 flex flex-row md:flex-col items-center md:items-end justify-between w-full md:w-auto shrink-0 border-t border-white/10 pt-4 md:pt-0 md:border-none gap-4">
          
          {/* Small Realism Ad Tag */}
          <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 flex items-center gap-0.5 select-none md:order-2">
            Publicidade <ExternalLink className="w-2.5 h-2.5" />
          </span>

          <button
            id="btn-ad-ledger-zeppelin"
            type="button"
            className="bg-[#24C270] hover:bg-[#1fa961] text-slate-950 font-black text-[13px] tracking-wider rounded-full px-7 py-3 transition-all hover:scale-[1.03] shadow-md hover:shadow-lg hover:shadow-emerald-950/20 md:order-1 cursor-pointer uppercase"
          >
            Confira Agora
          </button>

        </div>

      </motion.div>
    </div>
  );
}
