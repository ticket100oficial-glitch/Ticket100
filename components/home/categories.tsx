'use client';

import React from 'react';
import { Tag, Ticket, Music, Trophy, Palmtree, Flame, Sparkles, Mic, Sun } from 'lucide-react';
import { motion } from 'motion/react';

const collections = [
  { id: 'promocoes', label: 'Promoções', icon: Tag, color: 'text-rose-500' },
  { id: 'teatros', label: 'Teatros e Espetáculos', icon: Ticket, color: 'text-indigo-500' },
  { id: 'festas-shows', label: 'Festas e Shows', icon: Music, color: 'text-emerald-500' },
  { id: 'esportes', label: 'Esportes', icon: Trophy, color: 'text-amber-500' },
  { id: 'ferias', label: 'Férias Escolares', icon: Palmtree, color: 'text-sky-500' },
  { id: 'copa', label: 'Copa no Ticket100', icon: Sparkles, color: 'text-blue-500' },
  { id: 'juninas', label: 'Festas Juninas', icon: Flame, color: 'text-orange-500' },
  { id: 'standup', label: 'Stand Up Comedy', icon: Mic, color: 'text-purple-500' },
  { id: 'passe-dia', label: 'Passe o dia', icon: Sun, color: 'text-yellow-500' },
];

export default function Categories() {
  return (
    <section id="categorias" className="py-12 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-sans font-black text-xl sm:text-2xl text-slate-950 tracking-tight">
              Explore nossas coleções
            </h2>
            <p className="hidden sm:block mt-1 text-slate-500 text-xs font-semibold">
              Curadorias especiais preparadas para todos os seus momentos.
            </p>
          </div>
          <a
            id="see-all-collections-link"
            href="#eventos"
            className="text-xs sm:text-sm font-bold text-[#1A73E8] hover:text-blue-700 transition-colors shrink-0"
          >
            Ver tudo
          </a>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {collections.map((col, index) => {
            const Icon = col.icon;
            return (
              <motion.a
                key={col.id}
                id={`collection-card-${col.id}`}
                href={`#eventos?categoria=${col.id}`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="group flex items-center gap-3.5 p-4 rounded-xl border border-slate-150 bg-white hover:border-slate-300 hover:shadow-md transition-all duration-200 cursor-pointer"
              >
                {/* Icon wrapper */}
                <div className={`p-2.5 rounded-lg bg-slate-50 flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:bg-slate-100 shrink-0 ${col.color}`}>
                  <Icon className="w-5 h-5 stroke-[2]" />
                </div>
                {/* Label */}
                <span className="font-sans font-bold text-sm text-slate-800 group-hover:text-slate-950 transition-colors">
                  {col.label}
                </span>
              </motion.a>
            );
          })}
        </div>

      </div>
    </section>
  );
}
