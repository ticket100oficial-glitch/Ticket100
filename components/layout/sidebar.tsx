'use client';

import React from 'react';
import { LayoutDashboard, Calendar, Settings, Ticket, LogOut, HelpCircle, User, BarChart2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SidebarLink {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  active?: boolean;
}

export interface SidebarProps {
  userName?: string;
  userEmail?: string;
  links?: SidebarLink[];
  className?: string;
  onLogout?: () => void;
}

const defaultLinks: SidebarLink[] = [
  { label: 'Dashboard', href: '#dashboard', icon: LayoutDashboard, active: true },
  { label: 'Meus Eventos', href: '#meus-eventos', icon: Calendar },
  { label: 'Vendas', href: '#vendas', icon: BarChart2 },
  { label: 'Ingressos', href: '#ingressos', icon: Ticket },
  { label: 'Perfil', href: '#perfil', icon: User },
  { label: 'Configurações', href: '#config', icon: Settings },
];

export default function Sidebar({
  userName = 'Fábio Sales',
  userEmail = 'fabio@ticket100.com.br',
  links = defaultLinks,
  className,
  onLogout,
}: SidebarProps) {
  return (
    <aside
      className={cn(
        "w-64 bg-white border-r border-slate-100 flex flex-col h-screen sticky top-0 shrink-0",
        className
      )}
    >
      {/* 1. Header/Logo */}
      <div className="h-16 flex items-center px-6 border-b border-slate-100 gap-2 shrink-0">
        <div className="bg-emerald-600 text-white p-1.5 rounded-lg">
          <Ticket className="w-5 h-5" />
        </div>
        <span className="font-sans font-extrabold text-lg text-slate-900">
          Ticket<span className="text-emerald-600">100</span>
        </span>
      </div>

      {/* 2. Navigation */}
      <nav className="flex-1 py-6 px-4 space-y-1.5 overflow-y-auto">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <a
              key={link.label}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200",
                link.active
                  ? "bg-emerald-50 text-emerald-800 border-l-4 border-emerald-600"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              )}
            >
              <Icon className={cn("w-4 h-4 shrink-0", link.active ? "text-emerald-600" : "text-slate-400")} />
              <span>{link.label}</span>
            </a>
          );
        })}
      </nav>

      {/* 3. Help Area */}
      <div className="p-4 mx-4 mb-4 rounded-2xl bg-slate-50 border border-slate-100 shrink-0 text-center space-y-2">
        <HelpCircle className="w-5 h-5 text-slate-400 mx-auto" />
        <h4 className="font-sans font-bold text-xs text-slate-900">Precisa de suporte?</h4>
        <p className="text-[11px] text-slate-500 leading-normal">Estamos sempre prontos para lhe ajudar a organizar eventos.</p>
        <a href="#ajuda" className="inline-block text-xs font-bold text-emerald-600 hover:text-emerald-500 pt-1">
          Acesse o chat
        </a>
      </div>

      {/* 4. Footer profile */}
      <div className="p-4 border-t border-slate-100 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-800 font-bold text-sm shrink-0">
            {userName.charAt(0)}
          </div>
          <div className="min-w-0">
            <h5 className="text-xs font-bold text-slate-900 truncate leading-tight">{userName}</h5>
            <p className="text-[10px] text-slate-400 truncate mt-0.5">{userEmail}</p>
          </div>
        </div>
        
        <button
          onClick={onLogout}
          type="button"
          className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
          title="Sair"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}
