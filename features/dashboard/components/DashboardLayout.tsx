'use client';

import React, { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  Ticket, 
  History, 
  User, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  ChevronRight, 
  Calendar, 
  PlusCircle, 
  Bell, 
  Sparkles,
  ArrowRight,
  ShieldAlert,
  ShoppingBag,
  Users,
  TrendingUp,
  DollarSign,
  Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../../auth/hooks/useAuth';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, isAuthenticated } = useAuth();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Auto-detect view mode based on pathname
  const isProducerMode = pathname.includes('/organizador');

  const handleLogoutClick = async () => {
    try {
      await logout();
      router.push('/login');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  // Participant Menu Items
  const participantMenuItems = [
    { name: 'Início (Painel)', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Meus Ingressos', href: '/dashboard/ingressos', icon: Ticket },
    { name: 'Histórico', href: '/dashboard/historico', icon: History },
    { name: 'Meu Perfil', href: '/dashboard/perfil', icon: User },
    { name: 'Configurações', href: '/dashboard/configuracoes', icon: Settings },
  ];

  // Organizer/Producer Menu Items (Sprint 8)
  const producerMenuItems = [
    { name: 'Painel Geral', href: '/dashboard/organizador', icon: LayoutDashboard },
    { name: 'Meus Eventos', href: '/dashboard/organizador/eventos', icon: Calendar },
    { name: 'Pedidos & Vendas', href: '/dashboard/organizador/pedidos', icon: ShoppingBag },
    { name: 'Participantes', href: '/dashboard/organizador/participantes', icon: Users },
    { name: 'Relatórios', href: '/dashboard/organizador/relatorios', icon: TrendingUp },
    { name: 'Financeiro', href: '/dashboard/organizador/financeiro', icon: DollarSign },
    { name: 'Perfil do Produtor', href: '/dashboard/organizador/configuracoes', icon: Briefcase },
  ];

  const currentMenuItems = isProducerMode ? producerMenuItems : participantMenuItems;

  // Helper to resolve breadcrumb labels
  const getBreadcrumbs = () => {
    const parts = pathname.split('/').filter(Boolean);
    const breadcrumbs = [{ name: 'Início', href: '/' }];
    
    let currentPath = '';
    parts.forEach((part, index) => {
      currentPath += `/${part}`;
      let name = part.charAt(0).toUpperCase() + part.slice(1);
      if (part === 'dashboard') name = 'Painel';
      if (part === 'organizador') name = 'Produtor';
      if (part === 'eventos') name = 'Eventos';
      if (part === 'novo') name = 'Novo Evento';
      if (part === 'editar') name = 'Editar';
      if (part === 'pedidos') name = 'Pedidos';
      if (part === 'participantes') name = 'Participantes';
      if (part === 'relatorios') name = 'Relatórios';
      if (part === 'financeiro') name = 'Financeiro';
      if (part === 'configuracoes') name = 'Configurações';
      if (part === 'ingressos') name = 'Meus Ingressos';
      if (part === 'historico') name = 'Histórico';
      if (part === 'perfil') name = 'Perfil';
      
      breadcrumbs.push({ name, href: currentPath });
    });
    
    return breadcrumbs;
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 flex flex-col font-sans">
      {/* Simulation Banner - Minimalist & Interactive */}
      <div className="bg-slate-900 text-slate-100 text-xs py-2 px-4 flex items-center justify-between gap-4 border-b border-slate-800 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-semibold text-slate-300">Sprint 8: Painel do Organizador (Protótipo Ativo)</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1 text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded border border-slate-700">
            Mock Mode
          </div>
        </div>
      </div>

      {/* Main Body */}
      <div className="flex flex-1 relative overflow-hidden">
        
        {/* Desktop Sidebar (Sidebar fixa esquerda) */}
        <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-100 p-6 shrink-0 z-20">
          {/* Logo Brand area */}
          <div className="mb-6 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-200 transition-transform group-hover:scale-105 duration-200">
                <Ticket className="w-4 h-4 transform -rotate-12" />
              </div>
              <span className="font-extrabold text-lg tracking-tight text-slate-900">
                Ticket<span className="text-[#1A73E8]">100</span>
              </span>
            </Link>
          </div>

          {/* Context Switcher Buttons */}
          <div className="mb-6 bg-slate-100 p-1 rounded-xl flex items-center justify-between gap-1">
            <Link
              href="/dashboard"
              className={`flex-1 text-center py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${
                !isProducerMode 
                  ? 'bg-white text-slate-900 shadow-sm' 
                  : 'text-slate-400 hover:text-slate-700'
              }`}
            >
              Comprador
            </Link>
            <Link
              href="/dashboard/organizador"
              className={`flex-1 text-center py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${
                isProducerMode 
                  ? 'bg-slate-900 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-slate-700'
              }`}
            >
              Produtor
            </Link>
          </div>

          {/* Nav Items */}
          <nav className="flex-1 space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 mb-2 font-mono">
              {isProducerMode ? 'Gestão do Evento' : 'Minha Conta'}
            </p>
            {currentMenuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive 
                      ? 'bg-slate-900 text-white shadow-sm shadow-slate-100' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* User profile bottom item */}
          <div className="border-t border-slate-100 pt-4 mt-auto">
            <div className="flex items-center gap-3 mb-3 px-2">
              <div className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold uppercase shadow-sm">
                {user?.fullName ? user.fullName.slice(0, 2) : 'U'}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-slate-900 truncate uppercase">{user?.fullName || 'Usuário Ticket100'}</p>
                <p className="text-[10px] font-semibold text-slate-400 truncate">{user?.email || 'user@ticket100.com.br'}</p>
              </div>
            </div>
            <button
              id="btn-logout"
              onClick={handleLogoutClick}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer text-left"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sair do painel</span>
            </button>
          </div>
        </aside>

        {/* Mobile Sliding Sidebar Backdrop */}
        <AnimatePresence>
          {isMobileSidebarOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileSidebarOpen(false)}
              className="md:hidden fixed inset-0 bg-black z-30"
            />
          )}
        </AnimatePresence>

        {/* Mobile Sliding Sidebar (Drawer) */}
        <AnimatePresence>
          {isMobileSidebarOpen && (
            <motion.aside 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="md:hidden fixed top-0 bottom-0 left-0 w-72 bg-white border-r border-slate-100 p-6 z-40 flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <Link href="/" className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-200">
                    <Ticket className="w-4 h-4 transform -rotate-12" />
                  </div>
                  <span className="font-extrabold text-lg tracking-tight text-slate-900">
                    Ticket<span className="text-[#1A73E8]">100</span>
                  </span>
                </Link>
                <button 
                  onClick={() => setIsMobileSidebarOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Context Switcher */}
              <div className="mb-6 bg-slate-100 p-1 rounded-xl flex items-center justify-between gap-1">
                <Link
                  href="/dashboard"
                  onClick={() => setIsMobileSidebarOpen(false)}
                  className={`flex-1 text-center py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${
                    !isProducerMode 
                      ? 'bg-white text-slate-900 shadow-sm' 
                      : 'text-slate-400 hover:text-slate-700'
                  }`}
                >
                  Comprador
                </Link>
                <Link
                  href="/dashboard/organizador"
                  onClick={() => setIsMobileSidebarOpen(false)}
                  className={`flex-1 text-center py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${
                    isProducerMode 
                      ? 'bg-slate-900 text-white shadow-sm' 
                      : 'text-slate-400 hover:text-slate-700'
                  }`}
                >
                  Produtor
                </Link>
              </div>

              {/* Sidebar items */}
              <nav className="flex-1 space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 mb-2 font-mono">
                  {isProducerMode ? 'Gestão do Evento' : 'Minha Conta'}
                </p>
                {currentMenuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileSidebarOpen(false)}
                      className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                        isActive 
                          ? 'bg-slate-900 text-white' 
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>

              {/* User profile bottom area */}
              <div className="border-t border-slate-100 pt-4 mt-auto">
                <div className="flex items-center gap-3 mb-3 px-2">
                  <div className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold uppercase shadow-sm">
                    {user?.fullName ? user.fullName.slice(0, 2) : 'U'}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-slate-900 truncate uppercase">{user?.fullName || 'Usuário Ticket100'}</p>
                    <p className="text-[10px] font-semibold text-slate-400 truncate">{user?.email || 'user@ticket100.com.br'}</p>
                  </div>
                </div>
                <button
                  id="btn-logout-mobile"
                  onClick={handleLogoutClick}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer text-left"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sair do painel</span>
                </button>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Content Wrapper */}
        <div className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto">
          
          {/* Dashboard Header Bar */}
          <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-100 h-16 shrink-0 flex items-center justify-between px-6 md:px-8 z-10">
            {/* Left Header - Mobile sidebar toggle and Breadcrumbs */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsMobileSidebarOpen(true)}
                className="md:hidden p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-50 cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>

              {/* Breadcrumb List */}
              <nav className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                {breadcrumbs.map((crumb, index) => {
                  const isLast = index === breadcrumbs.length - 1;
                  return (
                    <React.Fragment key={crumb.href}>
                      {index > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-300" />}
                      {isLast ? (
                        <span className="text-slate-800 font-extrabold max-w-[120px] md:max-w-[180px] truncate">{crumb.name}</span>
                      ) : (
                        <Link href={crumb.href} className="hover:text-slate-600 transition-colors">
                          {crumb.name}
                        </Link>
                      )}
                    </React.Fragment>
                  );
                })}
              </nav>
            </div>

            {/* Right Header - User quick controls */}
            <div className="flex items-center gap-4">
              {/* Quick view switch indicator to help the user understand role easily */}
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-lg border bg-slate-50 text-slate-600">
                {isProducerMode ? 'Modo Organizador' : 'Modo Comprador'}
              </span>

              <button className="relative p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors">
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-blue-600 ring-2 ring-white animate-pulse" />
                <Bell className="w-4 h-4" />
              </button>

              <div className="h-5 w-[1px] bg-slate-100 hidden sm:block" />

              <div className="flex items-center gap-2">
                <span className="hidden lg:inline text-xs font-bold text-slate-500">
                  Olá, <span className="text-slate-800 uppercase font-extrabold">{user?.fullName ? user.fullName.split(' ')[0] : 'Usuário'}</span>
                </span>
                <Link href="/dashboard/perfil" className="w-8 h-8 rounded-full bg-slate-100 hover:ring-2 hover:ring-slate-200 transition-all flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-slate-900 text-white flex items-center justify-center text-xs font-black uppercase">
                    {user?.fullName ? user.fullName.slice(0, 2) : 'U'}
                  </div>
                </Link>
              </div>
            </div>
          </header>

          {/* Main Dashboard Space */}
          <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
